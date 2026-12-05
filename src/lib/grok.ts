import type { Lesson, LessonRequest } from "../types";
import { GROK_CHAT_URL, buildChatBody } from "./prompt";

export class GrokError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "GrokError";
    this.status = status;
  }
}

function redact(text: string, key: string): string {
  if (!key) return text;
  return text.split(key).join("••••");
}

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function asStringList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.map(asString).filter(Boolean).slice(0, 4);
}

function asPrinciples(value: unknown): Lesson["principles"] {
  if (!Array.isArray(value)) return [];
  const principles = value.slice(0, 4).map((item) => {
    if (typeof item === "string") return { title: item.trim(), detail: "" };
    if (!item || typeof item !== "object") return { title: "", detail: "" };
    const record = item as Record<string, unknown>;
    return {
      title: asString(record.title),
      detail: asString(record.detail || record.explanation),
    };
  });
  return principles.filter((item) => item.title || item.detail);
}

function asScripture(value: unknown): Lesson["scripture"] {
  if (!value || typeof value !== "object") return null;
  const record = value as Record<string, unknown>;
  const reference = asString(record.reference);
  if (!reference) return null;
  return { reference, note: asString(record.note || record.why) };
}

function asSong(value: unknown): Lesson["song"] {
  if (!value || typeof value !== "object") return null;
  const record = value as Record<string, unknown>;
  const title = asString(record.title);
  if (!title) return null;
  return {
    title,
    source: asString(record.source),
    note: asString(record.note || record.why),
  };
}

export function parseLesson(raw: unknown, faith: boolean): Lesson {
  const record = typeof raw === "string" ? parseJsonObject(raw) : raw;
  if (!record || typeof record !== "object") {
    throw new GrokError("Grok replied, but the lesson wasn't in a shape Fireside could read. Try again.");
  }
  const data = record as Record<string, unknown>;
  const title = asString(data.title);
  const hook = asString(data.hook);
  const principles = asPrinciples(data.principles);
  if (!title || !hook || principles.length < 2) {
    throw new GrokError("Grok replied, but the lesson was missing a story or principles. Try again.");
  }

  const questionsRaw =
    data.questions && typeof data.questions === "object"
      ? (data.questions as Record<string, unknown>)
      : {};
  const activityRaw =
    data.activity && typeof data.activity === "object"
      ? (data.activity as Record<string, unknown>)
      : {};

  const lesson: Lesson = {
    title,
    hook,
    principles,
    questions: {
      youngKids: asStringList(questionsRaw.youngKids || questionsRaw.young_kids),
      teens: asStringList(questionsRaw.teens),
      adults: asStringList(questionsRaw.adults),
    },
    activity: {
      title: asString(activityRaw.title) || "Try this together",
      materials: asString(activityRaw.materials) || "None",
      steps: asStringList(activityRaw.steps),
    },
    commitment: asString(data.commitment),
    scripture: asScripture(data.scripture),
    song: asSong(data.song),
    testimonyPrompt: asString(data.testimonyPrompt || data.testimony_prompt) || null,
  };

  if (!faith) {
    lesson.scripture = null;
    lesson.song = null;
    lesson.testimonyPrompt = null;
  }

  if (lesson.activity.steps.length === 0) {
    lesson.activity.steps = ["Read the story once more and let each person say one thing they want to try this week."];
  }
  if (!lesson.commitment) {
    lesson.commitment = "Before next week, each person names one moment they practiced this lesson.";
  }
  return lesson;
}

function parseJsonObject(text: string): unknown {
  const trimmed = text.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  try {
    return JSON.parse(trimmed);
  } catch {
    const start = trimmed.indexOf("{");
    const end = trimmed.lastIndexOf("}");
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(trimmed.slice(start, end + 1));
      } catch {
        return null;
      }
    }
    return null;
  }
}

function messageFromStatus(status: number, body: string): string {
  if (status === 401 || status === 403) {
    return "xAI didn't accept that API key. Check the key, then try again.";
  }
  if (status === 429) return "xAI is rate-limiting this key. Wait a moment and try again.";
  const snippet = body.replace(/\s+/g, " ").trim().slice(0, 180);
  if (status === 400 && snippet) return `xAI couldn't run that request. ${snippet}`;
  return `The lesson request failed (${status}). Try again.`;
}

type ChatResponse = {
  choices?: { message?: { content?: unknown } }[];
};

function contentText(payload: ChatResponse): string {
  const content = payload.choices?.[0]?.message?.content;
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content
      .map((part) => {
        if (typeof part === "string") return part;
        if (part && typeof part === "object" && "text" in part) {
          const text = (part as { text?: unknown }).text;
          return typeof text === "string" ? text : "";
        }
        return "";
      })
      .join("");
  }
  return "";
}

async function postLesson(apiKey: string, request: LessonRequest, jsonMode: boolean, signal: AbortSignal): Promise<Response> {
  return fetch(GROK_CHAT_URL, {
    method: "POST",
    signal,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(buildChatBody(request, jsonMode)),
  });
}

export async function generateLesson(apiKey: string, request: LessonRequest, signal?: AbortSignal): Promise<Lesson> {
  const key = apiKey.trim();
  if (!key) throw new GrokError("Add an xAI API key to write a lesson.");

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 120_000);
  const onAbort = () => controller.abort();
  signal?.addEventListener("abort", onAbort);

  try {
    let response: Response;
    try {
      response = await postLesson(key, request, true, controller.signal);
      if (response.status === 400) {
        response = await postLesson(key, request, false, controller.signal);
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        throw new GrokError("Couldn't reach api.x.ai in time. Check your connection and try again.");
      }
      throw new GrokError("Couldn't reach api.x.ai. Check your connection and try again.");
    }

    const text = await response.text();
    if (!response.ok) throw new GrokError(redact(messageFromStatus(response.status, text), key), response.status);

    let payload: ChatResponse;
    try {
      payload = JSON.parse(text) as ChatResponse;
    } catch {
      throw new GrokError("xAI replied, but Fireside couldn't read the response. Try again.");
    }
    const content = contentText(payload);
    if (!content) throw new GrokError("Grok returned an empty lesson. Try again.");
    return parseLesson(content, request.faith);
  } finally {
    clearTimeout(timeout);
    signal?.removeEventListener("abort", onAbort);
  }
}
