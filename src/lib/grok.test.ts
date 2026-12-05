import { afterEach, describe, expect, it, vi } from "vitest";
import { generateLesson, parseLesson } from "./grok";
import { GROK_CHAT_URL, GROK_MODEL, buildChatBody, buildUserPrompt } from "./prompt";
import type { LessonRequest } from "../types";
import { readHistory, rememberLesson, writeApiKey, API_KEY_STORAGE } from "./storage";
import { moneySample } from "../data/samples";

const moneyRequest: LessonRequest = {
  categoryName: "Money & Finances",
  faith: false,
  topic: "Needs and wants",
  note: "A first conversation, without shame.",
  ages: [6, 10],
  length: 30,
  tone: "deeper",
};

const faithRequest: LessonRequest = {
  categoryName: "Faith & Come, Follow Me",
  faith: true,
  topic: "“The Lord Was with Joseph”",
  note: "A story from the reading.",
  ages: [8, 14],
  length: 30,
  tone: "simple",
  week: {
    label: "March 9 – March 15, 2026",
    title: "“The Lord Was with Joseph”",
    scripture: "Genesis 37–41",
    manualUrl: "https://www.churchofjesuschrist.org/study/manual/come-follow-me-for-home-and-church-old-testament-2026/11?lang=eng",
  },
};

const validBody = {
  title: "Wait for it",
  hook: "A story.\n\nAnother paragraph.",
  principles: [
    { title: "One", detail: "First idea." },
    { title: "Two", detail: "Second idea." },
  ],
  questions: {
    youngKids: ["What would you buy?"],
    teens: ["What faded?"],
    adults: ["What do we model?"],
  },
  activity: { title: "Sort it", materials: "Paper", steps: ["Write", "Sort", "Choose"] },
  commitment: "Name one want before buying it.",
  scripture: { reference: "Malachi 3:10", note: "should be stripped" },
  song: { title: "Because I Have Been Given Much", source: "Hymns", note: "no" },
  testimonyPrompt: "Share a testimony.",
};

function memory() {
  const map = new Map<string, string>();
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
    removeItem: (key: string) => {
      map.delete(key);
    },
  };
}

describe("Grok request", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("asks api.x.ai for grok-4.7 and keeps the key out of the body", () => {
    const body = buildChatBody(moneyRequest, true);
    expect(body.model).toBe(GROK_MODEL);
    expect(JSON.stringify(body)).not.toContain("secret-key");
    const prompt = buildUserPrompt(moneyRequest);
    expect(prompt).toContain("Faith lesson: no");
    expect(prompt).not.toContain("Genesis");

    const faithPrompt = buildUserPrompt(faithRequest);
    expect(faithPrompt).toContain("Faith lesson: yes");
    expect(faithPrompt).toContain("Genesis 37–41");
  });

  it("posts only to the chat completions endpoint", async () => {
    const calls: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string, init: RequestInit) => {
        calls.push({ url, init });
        return new Response(
          JSON.stringify({ choices: [{ message: { content: JSON.stringify(validBody) } }] }),
          { status: 200 },
        );
      }),
    );

    const lesson = await generateLesson("secret-key-value", moneyRequest);
    expect(calls).toHaveLength(1);
    expect(calls[0].url).toBe(GROK_CHAT_URL);
    expect(new Headers(calls[0].init.headers).get("Authorization")).toBe("Bearer secret-key-value");
    expect(String(calls[0].init.body)).not.toContain("secret-key-value");
    expect(String(calls[0].init.body)).toContain(GROK_MODEL);
    expect(lesson.scripture).toBeNull();
    expect(lesson.song).toBeNull();
    expect(lesson.testimonyPrompt).toBeNull();
    expect(lesson.principles).toHaveLength(2);
  });

  it("strips a markdown fence and keeps scripture only for faith lessons", () => {
    const fenced = "```json\n" + JSON.stringify(validBody) + "\n```";
    const secular = parseLesson(fenced, false);
    expect(secular.title).toBe("Wait for it");
    expect(secular.scripture).toBeNull();

    const sacred = parseLesson(fenced, true);
    expect(sacred.scripture?.reference).toBe("Malachi 3:10");
    expect(sacred.song?.title).toContain("Given Much");
    expect(sacred.testimonyPrompt).toContain("testimony");
  });
});

describe("local storage", () => {
  it("stores the key separately from lesson history", () => {
    const store = memory();
    writeApiKey("xai-live-key", store);
    rememberLesson(moneySample, store);
    expect(store.getItem(API_KEY_STORAGE)).toBe("xai-live-key");
    const history = readHistory(store);
    expect(history).toHaveLength(1);
    expect(JSON.stringify(history)).not.toContain("xai-live-key");
    expect(history[0].lesson.title).toContain("first ten dollars");
  });
});
