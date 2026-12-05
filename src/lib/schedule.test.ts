import { describe, expect, it } from "vitest";
import { comeFollowMe2026 } from "../data/comeFollowMe2026";
import { defaultWeek, formatRange, parseISODate, weekContaining } from "./schedule";

describe("2026 Come, Follow Me schedule", () => {
  it("has 52 verified Monday–Sunday weeks with no gaps", () => {
    expect(comeFollowMe2026).toHaveLength(52);
    for (let index = 0; index < comeFollowMe2026.length; index += 1) {
      const week = comeFollowMe2026[index];
      const start = parseISODate(week.start);
      const end = parseISODate(week.end);
      expect(week.verified, week.id).toBe(true);
      expect(week.unverifiedReason).toBeUndefined();
      expect(start.getDay()).toBe(1);
      expect(end.getDay()).toBe(0);
      expect((end.getTime() - start.getTime()) / 86_400_000).toBe(6);
      expect(week.number).toBe(index + 1);
      expect(week.manualUrl).toContain(`/${String(index + 1).padStart(2, "0")}?lang=eng`);
      expect(week.title.length).toBeGreaterThan(0);
      expect(week.scripture.length).toBeGreaterThan(0);
      if (index > 0) {
        const previousEnd = parseISODate(comeFollowMe2026[index - 1].end);
        const nextStart = new Date(previousEnd);
        nextStart.setDate(previousEnd.getDate() + 1);
        expect(start.getTime()).toBe(nextStart.getTime());
      }
    }
  });

  it("matches the official endpoints and a few known lessons", () => {
    expect(comeFollowMe2026[0].start).toBe("2025-12-29");
    expect(comeFollowMe2026[0].end).toBe("2026-01-04");
    expect(comeFollowMe2026[0].scripture).toBe("Introduction to the Old Testament");
    expect(comeFollowMe2026[0].title).toContain("First Testament");

    const easter = comeFollowMe2026.find((week) => week.scripture === "Easter");
    expect(easter?.start).toBe("2026-03-30");
    expect(easter?.end).toBe("2026-04-05");
    expect(easter?.title).toContain("Swallow Up Death");

    const joseph = comeFollowMe2026.find((week) => week.scripture === "Genesis 37–41");
    expect(joseph?.start).toBe("2026-03-09");
    expect(joseph?.title).toContain("Joseph");

    const last = comeFollowMe2026[51];
    expect(last.start).toBe("2026-12-21");
    expect(last.end).toBe("2026-12-27");
    expect(last.scripture).toBe("Christmas");
  });

  it("selects the week that contains 5 December 2026", () => {
    const today = new Date(2026, 11, 5);
    const week = weekContaining(today);
    expect(week?.scripture).toBe("Micah; Nahum; Habakkuk; Zephaniah");
    expect(week?.title).toContain("Delighteth in Mercy");
    expect(formatRange(week!.start, week!.end)).toBe("November 30 – December 6, 2026");
    expect(defaultWeek(today).placement).toBe("current");
  });

  it("falls back outside the manual year", () => {
    expect(defaultWeek(new Date(2025, 11, 28)).placement).toBe("before");
    expect(defaultWeek(new Date(2025, 11, 28)).week.id).toBe("ot2026-01");
    expect(defaultWeek(new Date(2026, 11, 28)).placement).toBe("after");
    expect(defaultWeek(new Date(2026, 11, 28)).week.scripture).toBe("Christmas");
    expect(weekContaining(new Date(2026, 0, 1))?.id).toBe("ot2026-01");
  });
});
