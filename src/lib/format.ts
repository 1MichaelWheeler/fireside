import type { Lesson, LessonMeta } from "../types";

function paragraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);
}

export function hookParagraphs(hook: string): string[] {
  const parts = paragraphs(hook);
  return parts.length > 0 ? parts : [hook.trim()];
}

export function toneLabel(tone: LessonMeta["tone"]): string {
  return tone === "simple" ? "Simple, for little kids" : "Deeper discussion";
}

export function agesLabel(ages: number[]): string {
  if (ages.length === 0) return "Ages not specified";
  return `Ages ${ages.join(", ")}`;
}

export function lessonToText(lesson: Lesson, meta: LessonMeta): string {
  const lines: string[] = [];
  lines.push(lesson.title);
  lines.push(`${meta.categoryName} · ${meta.topicLabel}`);
  lines.push(`${meta.length} minutes · ${toneLabel(meta.tone)} · ${agesLabel(meta.ages)}`);
  if (meta.weekLabel) lines.push(meta.weekLabel);
  if (meta.scriptureBlock) lines.push(meta.scriptureBlock);
  lines.push("");
  lines.push("A story to start");
  lines.push(lesson.hook.trim());
  lines.push("");
  lines.push("What we're learning");
  lesson.principles.forEach((principle, index) => {
    lines.push(`${index + 1}. ${principle.title}`);
    if (principle.detail) lines.push(principle.detail);
  });
  lines.push("");
  lines.push("Talk about it");
  const groups: [string, string[]][] = [
    ["Young kids", lesson.questions.youngKids],
    ["Teens", lesson.questions.teens],
    ["Adults", lesson.questions.adults],
  ];
  for (const [label, questions] of groups) {
    if (questions.length === 0) continue;
    lines.push(label);
    questions.forEach((question) => lines.push(`- ${question}`));
  }
  lines.push("");
  lines.push(`Try this: ${lesson.activity.title}`);
  lines.push(`Materials: ${lesson.activity.materials}`);
  lesson.activity.steps.forEach((step, index) => lines.push(`${index + 1}. ${step}`));
  lines.push("");
  lines.push("This week");
  lines.push(lesson.commitment);
  if (lesson.scripture) {
    lines.push("");
    lines.push(`Scripture: ${lesson.scripture.reference}`);
    if (lesson.scripture.note) lines.push(lesson.scripture.note);
  }
  if (lesson.song) {
    lines.push("");
    lines.push(`Song: ${lesson.song.title}${lesson.song.source ? ` (${lesson.song.source})` : ""}`);
    if (lesson.song.note) lines.push(lesson.song.note);
  }
  if (lesson.testimonyPrompt) {
    lines.push("");
    lines.push("To close");
    lines.push(lesson.testimonyPrompt);
  }
  lines.push("");
  lines.push("Created with Fireside, an unofficial family-study helper. Not affiliated with The Church of Jesus Christ of Latter-day Saints.");
  return lines.join("\n");
}
