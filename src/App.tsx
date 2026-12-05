import { useEffect, useMemo, useState } from "react";
import { categories, categoryById, topicById } from "./data/categories";
import { comeFollowMe2026, COME_FOLLOW_ME_SOURCE } from "./data/comeFollowMe2026";
import { faithSample, JOSEPH_WEEK_ID, moneySample } from "./data/samples";
import { LessonView } from "./components/LessonView";
import { CategoryIcon, Flame } from "./components/Icons";
import { generateLesson } from "./lib/grok";
import { defaultWeek, formatRange, shiftWeek, weeksByMonth } from "./lib/schedule";
import { forgetLesson, readApiKey, readHistory, readPrefs, rememberLesson, writeApiKey, writePrefs } from "./lib/storage";
import type { LessonLength, LessonRequest, SavedLesson, Tone } from "./types";

const placed = defaultWeek();

export function App() {
  const prefs = useMemo(() => readPrefs(), []);
  const [categoryId, setCategoryId] = useState<string | null>(null);
  const [topicId, setTopicId] = useState<string | null>(null);
  const [customTopic, setCustomTopic] = useState("");
  const [weekId, setWeekId] = useState(placed.week.id);
  const [ages, setAges] = useState<number[]>(prefs.ages);
  const [ageDraft, setAgeDraft] = useState("");
  const [length, setLength] = useState<LessonLength>(prefs.length);
  const [tone, setTone] = useState<Tone>(prefs.tone);
  const [apiKey, setApiKey] = useState(() => readApiKey());
  const [keyOpen, setKeyOpen] = useState(false);
  const [history, setHistory] = useState<SavedLesson[]>(() => readHistory());
  const [active, setActive] = useState<SavedLesson | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const category = categoryById(categoryId);
  const topic = category ? topicById(category, topicId) : undefined;
  const week = comeFollowMe2026.find((item) => item.id === weekId) ?? placed.week;
  const monthGroups = useMemo(() => weeksByMonth(), []);
  const isCfm = category?.faith === true && topic?.id === "come-follow-me";
  const customMissing = topic?.id === "custom" && customTopic.trim().length === 0;
  const ready = Boolean(category && topic && !customMissing);

  useEffect(() => {
    writePrefs({ ages, length, tone });
  }, [ages, length, tone]);

  function chooseCategory(id: string) {
    setCategoryId(id);
    const next = categoryById(id);
    setTopicId(next?.topics[0]?.id ?? null);
    setError(null);
  }

  function addAge() {
    const value = Number(ageDraft);
    if (!Number.isInteger(value) || value < 1 || value > 99) return;
    setAges((current) => [...current, value].slice(0, 12));
    setAgeDraft("");
  }

  function openSaved(item: SavedLesson) {
    const stamped = { ...item, createdAt: new Date().toISOString() };
    setActive(stamped);
    setHistory(rememberLesson(stamped));
    setError(null);
    requestAnimationFrame(() => {
      document.getElementById("lesson")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function requestForForm(): LessonRequest | null {
    if (!category || !topic) return null;
    const topicLabel = topic.id === "custom" ? customTopic.trim() : isCfm ? week.title : topic.title;
    const request: LessonRequest = {
      categoryName: category.name,
      faith: category.faith,
      topic: topicLabel,
      note: topic.id === "custom" ? "Teach exactly the topic the parent typed." : topic.hint,
      ages,
      length,
      tone,
    };
    if (isCfm) {
      request.week = {
        label: formatRange(week.start, week.end),
        title: week.title,
        scripture: week.scripture,
        manualUrl: week.manualUrl,
      };
      request.topic = week.title;
    }
    return request;
  }

  function metaForForm(): SavedLesson["meta"] | null {
    if (!category || !topic) return null;
    const topicLabel = isCfm ? week.title : topic.id === "custom" ? customTopic.trim() : topic.title;
    return {
      categoryId: category.id,
      categoryName: category.name,
      topicLabel,
      length,
      tone,
      ages,
      faith: category.faith,
      weekId: isCfm ? week.id : undefined,
      weekLabel: isCfm ? formatRange(week.start, week.end) : undefined,
      scriptureBlock: isCfm ? week.scripture : undefined,
      manualUrl: isCfm ? week.manualUrl : undefined,
    };
  }

  async function writeLesson() {
    const request = requestForForm();
    const meta = metaForForm();
    if (!request || !meta) return;
    if (!apiKey.trim()) {
      openSaved(category?.faith ? faithSample : moneySample);
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const lesson = await generateLesson(apiKey, request);
      const saved: SavedLesson = {
        id: `grok-${Date.now()}`,
        createdAt: new Date().toISOString(),
        source: "grok",
        meta,
        lesson,
      };
      setActive(saved);
      setHistory(rememberLesson(saved));
      requestAnimationFrame(() => {
        document.getElementById("lesson")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The lesson didn’t come through. Try again.");
    } finally {
      setBusy(false);
    }
  }

  function onKeyChange(value: string) {
    setApiKey(value);
    writeApiKey(value);
  }

  const keyStatus = apiKey.trim()
    ? `Key saved in this browser${apiKey.trim().length >= 8 ? ` · ends in ${apiKey.trim().slice(-4)}` : ""}`
    : "No key yet — sample lessons still work";

  return (
    <div className="shell">
      <a className="skip no-print" href="#planner">
        Skip to the lesson planner
      </a>
      <header className="top no-print">
        <div className="top-inner">
          <a className="brand" href="#top">
            <Flame />
            <span>
              <strong>Fireside</strong>
              <em>Gather, learn, and grow together</em>
            </span>
          </a>
          <div className="header-actions">
            <span className="grok-pill">Built with Grok</span>
            <button type="button" className="btn btn-ghost" aria-expanded={keyOpen} onClick={() => setKeyOpen((open) => !open)}>
              API key
            </button>
          </div>
        </div>
      </header>

      {keyOpen && (
        <section className="key-panel no-print" id="api-key">
          <div className="key-panel-inner">
            <div>
              <label htmlFor="api-key-input">xAI API key</label>
              <input
                id="api-key-input"
                type="password"
                autoComplete="off"
                spellCheck={false}
                placeholder="Paste your key"
                value={apiKey}
                onChange={(event) => onKeyChange(event.target.value)}
              />
              <p className="key-status">{keyStatus}</p>
            </div>
            <div className="key-copy">
              <p>
                The key stays in this browser’s localStorage. Fireside sends it only to{" "}
                <code>api.x.ai</code> when you write a lesson, as a bearer token. There is no app server, and the key is never saved with a lesson.
              </p>
              <p>
                Create one in the{" "}
                <a href="https://console.x.ai/" target="_blank" rel="noreferrer">
                  xAI console
                </a>
                . Lessons use <code>grok-4.7</code>.
              </p>
              {apiKey && (
                <button type="button" className="btn btn-small" onClick={() => onKeyChange("")}>
                  Remove key from this browser
                </button>
              )}
            </div>
          </div>
        </section>
      )}

      <div className="page">
      <main id="top">
        <section className="hero no-print">
          <p className="eyebrow">Small and simple things</p>
          <h1>Little lessons that bring great things to pass</h1>
          <p className="citation">Alma 37:6</p>
          <p className="lede">
            Pick a category — money, character, friendship, work, or this week’s Come, Follow Me. Grok drafts a short fireside: a story, a few principles, questions for each age, and one thing to practice before next week.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn btn-primary" data-testid="open-money-sample" onClick={() => openSaved(moneySample)}>
              View a sample lesson
            </button>
            <button type="button" className="btn btn-quiet" data-testid="open-faith-sample" onClick={() => openSaved(faithSample)}>
              Come, Follow Me sample
            </button>
          </div>
        </section>

        <section className="block no-print" aria-labelledby="category-heading">
          <div className="block-head">
            <p className="step">01</p>
            <h2 id="category-heading">Choose a category</h2>
          </div>
          <div className="categories" data-testid="category-grid">
            {categories.map((item, index) => {
              const selected = item.id === categoryId;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={selected ? "category selected" : "category"}
                  data-cat={item.id}
                  aria-pressed={selected}
                  onClick={() => chooseCategory(item.id)}
                >
                  <span className="cat-top">
                    <span className="cat-icon">
                      <CategoryIcon id={item.id} />
                    </span>
                    <span className="cat-index">{String(index + 1).padStart(2, "0")}</span>
                  </span>
                  <span className="cat-name">{item.name}</span>
                  <span className="cat-blurb">{item.blurb}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="block planner no-print" id="planner" aria-labelledby="plan-heading">
          <div className="block-head">
            <p className="step">02</p>
            <h2 id="plan-heading">Shape the lesson</h2>
          </div>

          {!category && <p className="empty-plan">Choose a category to pick a topic and set who’s at the table.</p>}

          {category && topic && (
            <div className="plan-card">
              <fieldset>
                <legend>Topic</legend>
                <div className="topics" role="list">
                  {category.topics.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="listitem"
                      className={item.id === topic.id ? "chip selected" : "chip"}
                      aria-pressed={item.id === topic.id}
                      onClick={() => setTopicId(item.id)}
                    >
                      {item.title}
                    </button>
                  ))}
                </div>
                {topic.id === "custom" && (
                  <label className="stack">
                    What do you want to teach?
                    <input
                      value={customTopic}
                      maxLength={180}
                      placeholder="For example, how to return a borrowed thing"
                      onChange={(event) => setCustomTopic(event.target.value)}
                    />
                  </label>
                )}
              </fieldset>

              {isCfm && (
                <div className="week-box">
                  <div className="week-controls">
                    <label className="stack grow" htmlFor="week">
                      Come, Follow Me week
                      <select id="week" value={week.id} onChange={(event) => setWeekId(event.target.value)}>
                        {monthGroups.map((group) => (
                          <optgroup key={group.label} label={group.label}>
                            {group.weeks.map((item) => (
                              <option key={item.id} value={item.id}>
                                {formatRange(item.start, item.end, "short")} — {item.title}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </label>
                    <div className="week-nav">
                      <button type="button" className="btn btn-small" onClick={() => setWeekId(shiftWeek(week.id, -1).id)} disabled={week.number === 1}>
                        Previous
                      </button>
                      <button
                        type="button"
                        className="btn btn-small"
                        onClick={() => setWeekId(shiftWeek(week.id, 1).id)}
                        disabled={week.number === comeFollowMe2026.length}
                      >
                        Next
                      </button>
                    </div>
                  </div>
                  <div className="week-summary">
                    <p className="kicker">
                      {week.id === placed.week.id && placed.placement === "current" ? "This week" : "Selected week"}
                      {week.verified ? " · Checked against the 2026 manual" : " · Not fully verified"}
                    </p>
                    <h3>{week.title}</h3>
                    <p>
                      {formatRange(week.start, week.end)}
                      <span aria-hidden="true"> · </span>
                      {week.scripture}
                    </p>
                    {placed.placement === "before" && (
                      <p className="note">The 2026 manual starts December 29, 2025. The first week is selected until then.</p>
                    )}
                    {placed.placement === "after" && (
                      <p className="note">The 2026 manual ends December 27, 2026. The last week is selected after that.</p>
                    )}
                    {!week.verified && week.unverifiedReason && <p className="note warn">{week.unverifiedReason}</p>}
                    <p>
                      <a href={week.manualUrl} target="_blank" rel="noreferrer">
                        Open this lesson in the official manual
                      </a>
                    </p>
                    {week.id === JOSEPH_WEEK_ID && (
                      <p className="note">A sample fireside is saved for this week if you don’t have an API key.</p>
                    )}
                  </div>
                  <details className="source-note">
                    <summary>Where this schedule comes from</summary>
                    <p>
                      Dates, titles, and scripture blocks are from {COME_FOLLOW_ME_SOURCE.manual}. They were checked against the{" "}
                      <a href={COME_FOLLOW_ME_SOURCE.contentsUrl} target="_blank" rel="noreferrer">
                        official contents page
                      </a>{" "}
                      and the{" "}
                      <a href={COME_FOLLOW_ME_SOURCE.pdfUrl} target="_blank" rel="noreferrer">
                        manual PDF
                      </a>
                      . A week that couldn’t be confirmed would be marked here. Fireside is not published by the Church.
                    </p>
                  </details>
                </div>
              )}

              <div className="options">
                <fieldset>
                  <legend>Who’s at the table?</legend>
                  <div className="age-row">
                    <input
                      inputMode="numeric"
                      aria-label="Age to add"
                      placeholder="Age"
                      value={ageDraft}
                      onChange={(event) => setAgeDraft(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          event.preventDefault();
                          addAge();
                        }
                      }}
                    />
                    <button type="button" className="btn btn-small" onClick={addAge}>
                      Add
                    </button>
                    {ages.length > 0 && (
                      <button type="button" className="btn btn-small" onClick={() => setAges([])}>
                        Clear
                      </button>
                    )}
                  </div>
                  <div className="presets">
                    <button type="button" onClick={() => setAges([4, 7])}>
                      Little kids
                    </button>
                    <button type="button" onClick={() => setAges([6, 11, 16])}>
                      Mixed ages
                    </button>
                    <button type="button" onClick={() => setAges([13, 16])}>
                      Teens
                    </button>
                  </div>
                  <ul className="age-list">
                    {ages.map((age, index) => (
                      <li key={`${age}-${index}`}>
                        <button type="button" onClick={() => setAges(ages.filter((_, item) => item !== index))}>
                          {age} <span aria-hidden="true">×</span>
                          <span className="sr">Remove age {age}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                  {ages.length === 0 && <p className="note">Leave this blank and Grok will write for a mixed family.</p>}
                </fieldset>

                <fieldset>
                  <legend>Length</legend>
                  <div className="segmented" role="group" aria-label="Lesson length">
                    {([15, 30, 45] as LessonLength[]).map((minutes) => (
                      <button key={minutes} type="button" aria-pressed={length === minutes} className={length === minutes ? "on" : ""} onClick={() => setLength(minutes)}>
                        {minutes} min
                      </button>
                    ))}
                  </div>
                </fieldset>

                <fieldset>
                  <legend>Tone</legend>
                  <div className="segmented" role="group" aria-label="Lesson tone">
                    <button type="button" aria-pressed={tone === "simple"} className={tone === "simple" ? "on" : ""} onClick={() => setTone("simple")}>
                      Simple, for little kids
                    </button>
                    <button type="button" aria-pressed={tone === "deeper"} className={tone === "deeper" ? "on" : ""} onClick={() => setTone("deeper")}>
                      Deeper discussion
                    </button>
                  </div>
                </fieldset>
              </div>

              <div className="generate-row">
                <button type="button" className="btn btn-primary" disabled={!ready || busy} onClick={() => void writeLesson()}>
                  {busy ? "Writing the lesson…" : apiKey.trim() ? "Write this lesson with Grok" : "Show a sample instead"}
                </button>
                <p>
                  {apiKey.trim()
                    ? "Grok writes from the topic, ages, length, and tone above. A Come, Follow Me week stays inside that reading. The request goes only to api.x.ai."
                    : "No key is saved in this browser, so this opens a sample: the money lesson, or the Joseph fireside if you’re in Faith."}
                </p>
              </div>
              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}
            </div>
          )}
        </section>

        {active && (
          <section className="block" aria-labelledby="lesson-heading">
            <div className="block-head no-print">
              <p className="step">03</p>
              <h2 id="lesson-heading">Teach it</h2>
            </div>
            <LessonView saved={active} />
          </section>
        )}

        <section className="block history no-print" aria-labelledby="history-heading">
          <div className="block-head">
            <p className="step">On this device</p>
            <h2 id="history-heading">What you’ve already opened</h2>
          </div>
          {history.length === 0 ? (
            <p className="empty-plan">Lessons you open or generate stay in this browser, so you can see what the family has already done.</p>
          ) : (
            <ul className="history-list">
              {history.map((item) => (
                <li key={item.id}>
                  <button type="button" className="history-open" onClick={() => openSaved(item)}>
                    <span className="history-cat">{item.meta.categoryName}</span>
                    <span className="history-title">{item.lesson.title}</span>
                    <span className="history-when">
                      {item.source === "sample" ? "Sample" : "Grok"}
                      {" · "}
                      {new Date(item.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                    </span>
                  </button>
                  <button
                    type="button"
                    className="history-forget"
                    onClick={() => {
                      const next = forgetLesson(item.id);
                      setHistory(next);
                      if (active?.id === item.id) setActive(null);
                    }}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      <footer className="colophon">
        <p>
          Fireside is an unofficial family-study helper. It is not affiliated with, endorsed by, or published by The Church of Jesus Christ of Latter-day Saints. Come, Follow Me dates and readings are included so a family can study alongside the 2026 Old Testament manual. They are not a substitute for it.
        </p>
        <p>Faith lessons can include a scripture and a song. Other categories are ordinary life skills and are not written as religious lessons.</p>
      </footer>
      </div>
    </div>
  );
}
