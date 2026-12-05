import {
  comeFollowMe2026,
  type ComeFollowMeWeek,
} from "../data/comeFollowMe2026";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function parseISODate(iso: string): Date {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function formatRange(startIso: string, endIso: string, style: "long" | "short" = "long"): string {
  const start = parseISODate(startIso);
  const end = parseISODate(endIso);
  const names = style === "short" ? SHORT_MONTHS : MONTHS;
  const dash = "–";

  if (start.getFullYear() !== end.getFullYear()) {
    return `${names[start.getMonth()]} ${start.getDate()}, ${start.getFullYear()} ${dash} ${names[end.getMonth()]} ${end.getDate()}, ${end.getFullYear()}`;
  }
  if (start.getMonth() !== end.getMonth()) {
    return `${names[start.getMonth()]} ${start.getDate()} ${dash} ${names[end.getMonth()]} ${end.getDate()}, ${end.getFullYear()}`;
  }
  return `${names[start.getMonth()]} ${start.getDate()}${dash}${end.getDate()}, ${end.getFullYear()}`;
}

export function weekContaining(day: Date, weeks: ComeFollowMeWeek[] = comeFollowMe2026): ComeFollowMeWeek | undefined {
  const time = startOfDay(day).getTime();
  return weeks.find((week) => {
    const start = parseISODate(week.start).getTime();
    const end = parseISODate(week.end).getTime();
    return time >= start && time <= end;
  });
}

export type WeekPlacement = {
  week: ComeFollowMeWeek;
  /** current: today falls inside a 2026 lesson week. before/after: the manual doesn't cover today. */
  placement: "current" | "before" | "after";
};

export function defaultWeek(today = new Date(), weeks: ComeFollowMeWeek[] = comeFollowMe2026): WeekPlacement {
  const found = weekContaining(today, weeks);
  if (found) return { week: found, placement: "current" };
  const first = weeks[0];
  const last = weeks[weeks.length - 1];
  if (startOfDay(today).getTime() < parseISODate(first.start).getTime()) {
    return { week: first, placement: "before" };
  }
  return { week: last, placement: "after" };
}

export function shiftWeek(weekId: string, delta: number, weeks: ComeFollowMeWeek[] = comeFollowMe2026): ComeFollowMeWeek {
  const index = weeks.findIndex((week) => week.id === weekId);
  const next = Math.min(weeks.length - 1, Math.max(0, (index < 0 ? 0 : index) + delta));
  return weeks[next];
}

export function weeksByMonth(weeks: ComeFollowMeWeek[] = comeFollowMe2026): { label: string; weeks: ComeFollowMeWeek[] }[] {
  const groups: { label: string; weeks: ComeFollowMeWeek[] }[] = [];
  for (const week of weeks) {
    const start = parseISODate(week.start);
    const label = `${MONTHS[start.getMonth()]} ${start.getFullYear()}`;
    const last = groups[groups.length - 1];
    if (!last || last.label !== label) groups.push({ label, weeks: [week] });
    else last.weeks.push(week);
  }
  return groups;
}
