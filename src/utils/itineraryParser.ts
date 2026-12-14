import type {
  ActivityCategory,
  ItineraryActivity,
  ItineraryDay,
} from "../types/trips";

export type { ItineraryActivity, ItineraryDay } from "../types/trips";

type DayHeading = {
  label: string;
  title: string;
  date?: string;
};

const monthNames =
  "(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)";

const categoryIcons: Record<ActivityCategory, string> = {
  food: "🍜",
  sightseeing: "🏯",
  transport: "🚆",
  shopping: "🛍️",
  accommodation: "🛎️",
  activity: "✨",
  other: "📍",
};

function inferCategory(text: string): ActivityCategory {
  const value = text.toLowerCase();

  if (/flight|airport|boarding|departure|arrival|arrive|land at|takeoff|fly out|train|metro|subway|bus|taxi|cab|ferry|transfer|drive|station/.test(value)) {
    return "transport";
  }
  if (/hotel|hostel|resort|check.?in|check.?out|accommodation|stay at/.test(value)) {
    return "accommodation";
  }
  if (/breakfast|brunch|lunch|dinner|restaurant|cafe|coffee|food|pho|ramen|sushi|pizza|biryani|tacos|dim sum|rikuros/.test(value)) {
    return "food";
  }
  if (/shop|mall|market|souvenir|shopping|uniqlo|muji|daiso|don quijote/.test(value)) {
    return "shopping";
  }
  if (/theme park|universal studios|roller coaster|beach|island|snorkel|swim|waterfall|lake|cruise|boat|hike|trek|cycle|bicycle|bike|climb|deer|animal|wildlife|teamlab|art exhibition|digital art/.test(value)) {
    return "activity";
  }
  if (/temple|shrine|museum|castle|palace|church|monument|pagoda|jingu|sens[oō]-ji|sightseeing|viewpoint|garden|historic|park|village|explore|visit|photograph|photo|fuji|mountain|night view|skyline|city lights/.test(value)) {
    return "sightseeing";
  }
  return "other";
}

function getActivityIcon(text: string, category: ActivityCategory): string {
  const value = text.toLowerCase();
  if (/fuji|mountain/.test(value)) return "🗻";
  if (/beach|island|snorkel|swim|waterfall|lake|cruise|boat|pond/.test(value)) return "🌊";
  if (/hike|trek|walk|cycle|bicycle|bike|climb/.test(value)) return "🥾";
  if (/deer|animal|wildlife/.test(value)) return "🦌";
  if (/teamlab|art exhibition|digital art/.test(value)) return "🎨";
  if (/night view|night shots|neon|lantern|sunset|blue hour|skyline|city lights/.test(value)) return "🌃";
  if (/park|village|photograph|photo|shots/.test(value)) return "📸";
  return categoryIcons[category];
}

function parseIsoDate(value: string): string | undefined {
  const match = value.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (!match) return undefined;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) return undefined;
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function addDays(dateValue: string, offset: number): string | undefined {
  const parsed = parseIsoDate(dateValue);
  if (!parsed) return undefined;
  const date = new Date(`${parsed}T00:00:00.000Z`);
  date.setUTCDate(date.getUTCDate() + offset);
  return date.toISOString().slice(0, 10);
}

function getDateFromMonthLabel(label: string, defaultStartDate?: string) {
  const match = label.match(new RegExp(`^(${monthNames})\\s+(\\d{1,2})(?:st|nd|rd|th)?`, "i"));
  if (!match) return undefined;
  const explicitYear = label.match(/\b(20\d{2})\b/)?.[1];
  const year = explicitYear || defaultStartDate?.slice(0, 4);
  if (!year) return undefined;
  const parsed = new Date(`${match[1]} ${match[2]}, ${year}`);
  if (Number.isNaN(parsed.getTime())) return undefined;
  return [
    parsed.getFullYear(),
    String(parsed.getMonth() + 1).padStart(2, "0"),
    String(parsed.getDate()).padStart(2, "0"),
  ].join("-");
}

function getDayHeading(line: string, defaultStartDate?: string): DayHeading | null {
  const cleanLine = line.replace(/^#{1,6}\s*/, "").replace(/\*\*/g, "").trim();

  const numberedDay = cleanLine.match(/^day\s*(\d+)\s*(?:[:\-–—|.)]\s*)?(.*)$/i);
  if (numberedDay) {
    const index = Math.max(0, Number(numberedDay[1]) - 1);
    return {
      label: `Day ${numberedDay[1]}`,
      title: numberedDay[2].trim() || "Explore & discover",
      date: defaultStartDate ? addDays(defaultStartDate, index) : undefined,
    };
  }

  const isoHeading = cleanLine.match(/^(\d{4}-\d{1,2}-\d{1,2})(?:\s*[—–-]\s*(.+))?$/);
  if (isoHeading) {
    const date = parseIsoDate(isoHeading[1]);
    if (date) {
      return {
        label: date,
        title: isoHeading[2]?.trim() || "Travel day",
        date,
      };
    }
  }

  const datedHeading = cleanLine.match(
    new RegExp(
      `^(${monthNames}\\s+\\d{1,2}(?:\\s*\\([^)]+\\))?)(?:,?\\s+\\d{4})?\\s*[—–-]\\s*(.+)$`,
      "i",
    ),
  );
  if (datedHeading) {
    const label = datedHeading[1].trim();
    return {
      label,
      title: datedHeading[2].trim(),
      date: getDateFromMonthLabel(label, defaultStartDate),
    };
  }

  const monthDateOnly = cleanLine.match(
    new RegExp(
      `^(${monthNames}\\s+\\d{1,2}(?:st|nd|rd|th)?(?:,?\\s+\\d{4})?)(?:\\s*\\([^)]+\\))?$`,
      "i",
    ),
  );
  if (monthDateOnly) {
    const label = monthDateOnly[1].trim();
    return {
      label,
      title: "Travel day",
      date: getDateFromMonthLabel(label, defaultStartDate),
    };
  }

  return null;
}

function isHighlightActivity(text: string, category: ActivityCategory): boolean {
  if (["transport", "accommodation", "food", "shopping"].includes(category)) {
    return false;
  }
  return category !== "other" || /explore|visit|sightseeing|free day|full day|old quarter/i.test(text);
}

function parseActivity(
  line: string,
  dayIndex: number,
  activityIndex: number,
): ItineraryActivity | null {
  const cleanedLine = line
    .replace(/^(?:[-*•▪◦‣]|\d+[.)])\s*/, "")
    .replace(/^\*\*|\*\*$/g, "")
    .trim();

  if (!cleanedLine) return null;

  let time = "";
  let activityText = cleanedLine;

  const clockPrefix = cleanedLine.match(
    /^((?:~?\d{1,2}(?::\d{2})?)(?:\s*[-–—]\s*~?\d{1,2}(?::\d{2})?)?\s*(?:a\.?m\.?|p\.?m\.?)?)\s*:\s*(.+)$/i,
  );
  const periodPrefix = cleanedLine.match(
    /^((?:early\s+|late\s+)?(?:morning|midday(?:-afternoon)?|afternoon|evening|night|sunrise|sunset|travel|full\s+day|return)(?:\s*\([^)]*\))?|best light|note|optional)\s*:\s*(.+)$/i,
  );
  const generalPrefix = cleanedLine.match(
    /^([A-Za-z][A-Za-z0-9 /()~,&.-]{0,48})\s*:\s+(.+)$/,
  );

  if (clockPrefix) {
    time = clockPrefix[1].trim();
    activityText = clockPrefix[2].trim();
  } else if (periodPrefix) {
    time = periodPrefix[1].trim();
    activityText = periodPrefix[2].trim();
  } else if (generalPrefix) {
    time = generalPrefix[1].trim();
    activityText = generalPrefix[2].trim();
  }

  const separatorIndex = activityText.search(/\s+[—–]\s+/);
  const title =
    separatorIndex >= 0
      ? activityText.slice(0, separatorIndex).trim()
      : activityText;
  const description =
    separatorIndex >= 0
      ? activityText.slice(separatorIndex).replace(/^\s+[—–]\s+/, "").trim()
      : "";

  const category = inferCategory(`${title} ${description}`);
  return {
    id: `day-${dayIndex + 1}-activity-${activityIndex + 1}`,
    time,
    title,
    description,
    category,
    icon: getActivityIcon(`${title} ${description}`, category),
    isHighlight: isHighlightActivity(`${title} ${description}`, category),
  };
}

/**
 * Import pasted travel notes. Supports Day headings, ISO/month date headings,
 * bullets, numbered activities and labelled time ranges.
 */
export function parseItineraryText(text: string, startDate?: string): ItineraryDay[] {
  const lines = text
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const days: ItineraryDay[] = [];
  let activeDay: ItineraryDay | null = null;

  for (const line of lines) {
    const heading = getDayHeading(line, startDate);
    if (heading) {
      activeDay = {
        id: `day-${days.length + 1}`,
        label: heading.label,
        title: heading.title,
        date: heading.date,
        activities: [],
      };
      days.push(activeDay);
      continue;
    }

    if (!activeDay) {
      activeDay = {
        id: "day-1",
        label: "Day 1",
        title: "Trip highlights",
        date: startDate,
        activities: [],
      };
      days.push(activeDay);
    }

    const activity = parseActivity(line, days.length - 1, activeDay.activities.length);
    if (activity) activeDay.activities.push(activity);
  }

  return days.filter((day) => day.activities.length > 0);
}

export function formatItineraryText(days: ItineraryDay[]): string {
  return days
    .map((day, dayIndex) => {
      const heading = day.date
        ? `${day.date} — ${day.title}`
        : `${day.label || `Day ${dayIndex + 1}`} — ${day.title}`;
      const activities = day.activities.map((activity) => {
        const prefix = activity.time ? `${activity.time}: ` : "";
        const description = activity.description ? ` — ${activity.description}` : "";
        return `- ${prefix}${activity.title}${description}`;
      });
      return [heading, ...activities].join("\n");
    })
    .join("\n\n");
}

export function getItineraryHighlights(days: ItineraryDay[]) {
  const highlights = days.flatMap((day) =>
    day.activities
      .filter((activity) => activity.isHighlight)
      .map((activity) => ({
        title: activity.title,
        icon: activity.icon,
        dayLabel: day.label,
      })),
  );

  const uniqueHighlights = highlights.filter(
    (highlight, index, all) =>
      all.findIndex(
        (candidate) =>
          candidate.title.toLowerCase() === highlight.title.toLowerCase(),
      ) === index,
  );

  return uniqueHighlights.slice(0, 8);
}
