export type Tone = "simple" | "deeper";
export type LessonLength = 15 | 30 | 45;

export type Principle = {
  title: string;
  detail: string;
};

export type Lesson = {
  title: string;
  hook: string;
  principles: Principle[];
  questions: {
    youngKids: string[];
    teens: string[];
    adults: string[];
  };
  activity: {
    title: string;
    materials: string;
    steps: string[];
  };
  commitment: string;
  scripture: { reference: string; note: string } | null;
  song: { title: string; source: string; note: string } | null;
  testimonyPrompt: string | null;
};

export type LessonMeta = {
  categoryId: string;
  categoryName: string;
  topicLabel: string;
  length: LessonLength;
  tone: Tone;
  ages: number[];
  faith: boolean;
  weekId?: string;
  weekLabel?: string;
  scriptureBlock?: string;
  manualUrl?: string;
};

export type SavedLesson = {
  id: string;
  createdAt: string;
  source: "grok" | "sample";
  meta: LessonMeta;
  lesson: Lesson;
};

export type LessonRequest = {
  categoryName: string;
  faith: boolean;
  topic: string;
  note: string;
  ages: number[];
  length: LessonLength;
  tone: Tone;
  week?: {
    label: string;
    title: string;
    scripture: string;
    manualUrl: string;
  };
};
