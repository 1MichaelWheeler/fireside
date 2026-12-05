import { useState } from "react";
import { agesLabel, hookParagraphs, lessonToText, toneLabel } from "../lib/format";
import type { SavedLesson } from "../types";

type LessonViewProps = {
  saved: SavedLesson;
};

export function LessonView({ saved }: LessonViewProps) {
  const { lesson, meta, source } = saved;
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  async function copy() {
    const text = lessonToText(lesson, meta);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setCopyFailed(false);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopyFailed(true);
    }
  }

  return (
    <article className="lesson" id="lesson" data-testid="lesson">
      <p className="print-only print-brand">Fireside · an unofficial family lesson</p>
      <div className="lesson-toolbar no-print">
        <p className={source === "sample" ? "banner sample" : "banner live"}>
          {source === "sample"
            ? "Sample lesson, saved in the app so you can look without an API key. Nothing was sent to Grok."
            : "Written with Grok just now. Only your lesson request was sent to api.x.ai."}
        </p>
        <div className="toolbar-actions">
          <button type="button" className="btn btn-small" onClick={() => window.print()}>
            Print
          </button>
          <button type="button" className="btn btn-small" onClick={() => void copy()}>
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>
      {copyFailed && (
        <p className="form-error no-print" role="alert">
          Couldn’t copy automatically. Select the lesson and copy it by hand.
        </p>
      )}

      <p className="kicker">
        {meta.categoryName}
        <span aria-hidden="true"> · </span>
        {meta.length} min
      </p>
      <h2>{lesson.title}</h2>
      <p className="lesson-meta">
        {meta.topicLabel}
        <span aria-hidden="true"> · </span>
        {toneLabel(meta.tone)}
        <span aria-hidden="true"> · </span>
        {agesLabel(meta.ages)}
      </p>
      {meta.weekLabel && (
        <p className="week-line">
          {meta.weekLabel}
          {meta.scriptureBlock ? ` · ${meta.scriptureBlock}` : ""}
          {meta.manualUrl && (
            <>
              {" "}
              <a href={meta.manualUrl} target="_blank" rel="noreferrer">
                Official lesson
              </a>
            </>
          )}
        </p>
      )}

      <section>
        <h3>A story to start</h3>
        {hookParagraphs(lesson.hook).map((paragraph) => (
          <p key={paragraph.slice(0, 48)}>{paragraph}</p>
        ))}
      </section>

      <section>
        <h3>What we’re learning</h3>
        <ol className="principles">
          {lesson.principles.map((principle) => (
            <li key={principle.title}>
              <strong>{principle.title}</strong>
              {principle.detail && <p>{principle.detail}</p>}
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h3>Talk about it</h3>
        <div className="questions">
          <QuestionGroup label="Young kids" questions={lesson.questions.youngKids} />
          <QuestionGroup label="Teens" questions={lesson.questions.teens} />
          <QuestionGroup label="Adults" questions={lesson.questions.adults} />
        </div>
      </section>

      <section>
        <h3>Try this</h3>
        <div className="activity">
          <h4>{lesson.activity.title}</h4>
          <p className="materials">
            <span>Materials. </span>
            {lesson.activity.materials}
          </p>
          <ol>
            {lesson.activity.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="commitment">
        <h3>This week</h3>
        <p>{lesson.commitment}</p>
      </section>

      {meta.faith && (lesson.scripture || lesson.song || lesson.testimonyPrompt) && (
        <section className="faith-close">
          {lesson.scripture && (
            <div>
              <h3>Scripture</h3>
              <p className="reference">{lesson.scripture.reference}</p>
              {lesson.scripture.note && <p>{lesson.scripture.note}</p>}
            </div>
          )}
          {lesson.song && (
            <div>
              <h3>A song</h3>
              <p className="reference">
                {lesson.song.title}
                {lesson.song.source ? <span> · {lesson.song.source}</span> : null}
              </p>
              {lesson.song.note && <p>{lesson.song.note}</p>}
            </div>
          )}
          {lesson.testimonyPrompt && (
            <div>
              <h3>To close</h3>
              <p>{lesson.testimonyPrompt}</p>
            </div>
          )}
        </section>
      )}
    </article>
  );
}

function QuestionGroup({ label, questions }: { label: string; questions: string[] }) {
  if (questions.length === 0) return null;
  return (
    <div className="q-card">
      <h4>{label}</h4>
      <ul>
        {questions.map((question) => (
          <li key={question}>{question}</li>
        ))}
      </ul>
    </div>
  );
}
