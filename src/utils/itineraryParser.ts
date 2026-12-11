export type ItineraryActivity = {
  time: string;
  title: string;
  description: string;
  icon: string;
  isHighlight: boolean;
};

export type ItineraryDay = {
  id: string;
  label: string;
  title: string;
  activities: ItineraryActivity[];
};

type DayHeading = {
  label: string;
  title: string;
};

const monthNames =
  "(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:tember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)";

function getDayHeading(line: string): DayHeading | null {
  const numberedDay = line.match(
    /^day\s*(\d+)\s*(?:[:\-–—|.)]\s*)?(.*)$/i,
  );

  if (numberedDay) {
    return {
      label: `Day ${numberedDay[1]}`,
      title: numberedDay[2].trim() || "Explore & discover",
    };
  }

  // Supports headings such as "Oct 25 (Sun) — Arrive Tokyo".
  const datedHeading = line.match(
    new RegExp(
      `^(${monthNames}\\s+\\d{1,2}(?:\\s*\\([^)]+\\))?)(?:,?\\s+\\d{4})?\\s*[—–-]\\s*(.+)$`,
      "i",
    ),
  );

  if (datedHeading) {
    return {
      label: datedHeading[1].trim(),
      title: datedHeading[2].trim(),
    };
  }

  // Also supports date-only headings such as "October 26, 2026".
  const monthDateOnly = line.match(
    new RegExp(
      `^(${monthNames}\\s+\\d{1,2}(?:st|nd|rd|th)?(?:,?\\s+\\d{4})?)(?:\\s*\\([^)]+\\))?$`,
      "i",
    ),
  );

  if (monthDateOnly) {
    return {
      label: monthDateOnly[1],
      title: "Travel day",
    };
  }

  return null;
}

function getActivityIcon(text: string): string {
  const activity = text.toLowerCase();

  if (/flight|airport|boarding|departure|arrival|arrive|land at|takeoff|fly out/.test(activity)) {
    return "✈️";
  }

  if (/hotel|hostel|resort|check.?in|check.?out|accommodation|stay at/.test(activity)) {
    return "🛎️";
  }

  if (/breakfast|brunch|lunch|dinner|restaurant|cafe|coffee|food|pho|ramen|sushi|pizza|biryani|tacos|dim sum|rikuros/.test(activity)) {
    return "🍜";
  }

  if (/train|metro|subway|bus|taxi|cab|ferry|transfer|drive|ride|station/.test(activity)) {
    return "🚆";
  }

  if (/beach|island|snorkel|swim|waterfall|lake|cruise|boat|pond/.test(activity)) {
    return "🌊";
  }

  if (/shop|mall|market|souvenir|shopping|uniqlo|muji|daiso|don quijote/.test(activity)) {
    return "🛍️";
  }

  if (/hike|trek|walk|cycle|bicycle|bike|climb/.test(activity)) {
    return "🥾";
  }

  if (/fuji|mountain/.test(activity)) {
    return "🗻";
  }

  if (/deer|animal|wildlife/.test(activity)) {
    return "🦌";
  }

  if (/theme park|universal studios|roller coaster|ride/.test(activity)) {
    return "🎢";
  }

  if (/teamlab|art exhibition|digital art/.test(activity)) {
    return "🎨";
  }

  if (/night view|night shots|neon|lantern|sunset|blue hour|skyline|city lights/.test(activity)) {
    return "🌃";
  }

  if (/temple|shrine|museum|castle|palace|church|monument|pagoda|jingu|sens[oō]-ji|sightseeing|viewpoint|garden|historic/.test(activity)) {
    return "🏯";
  }

  if (/park|village|explore|visit|photograph|photo|shots/.test(activity)) {
    return "📸";
  }

  return "✨";
}

function isHighlightActivity(text: string, icon: string): boolean {
  if (["✈️", "🛎️", "🍜", "🚆", "🛍️"].includes(icon)) return false;

  return (
    icon !== "✨" ||
    /explore|visit|sightseeing|free day|full day|old quarter|kabukicho|gion|higashiyama|dotonbori/i.test(
      text,
    )
  );
}

function parseActivity(line: string): ItineraryActivity | null {
  const cleanedLine = line
    .replace(/^(?:[-*•▪◦‣]|\d+[.)])\s*/, "")
    .trim();

  if (!cleanedLine) return null;

  let time = "";
  let activityText = cleanedLine;

  // Time ranges like "7:00-7:30am: Depart..." or "~9:15-9:30am: Arrive...".
  const clockPrefix = cleanedLine.match(
    /^((?:~?\d{1,2}(?::\d{2})?)(?:\s*[-–—]\s*~?\d{1,2}(?::\d{2})?)?\s*(?:a\.?m\.?|p\.?m\.?)?)\s*:\s*(.+)$/i,
  );

  // Labels like "Evening:", "Morning (9-10am):", "Travel:", and "Best light:".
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

  // Keep explanatory notes, but separate them visually from the activity name.
  const separatorIndex = activityText.search(/\s+[—–]\s+/);
  const title =
    separatorIndex >= 0
      ? activityText.slice(0, separatorIndex).trim()
      : activityText;
  const description =
    separatorIndex >= 0
      ? activityText.slice(separatorIndex).replace(/^\s+[—–]\s+/, "").trim()
      : "";

  const icon = getActivityIcon(`${title} ${description}`);

  return {
    time,
    title,
    description,
    icon,
    isHighlight: isHighlightActivity(`${title} ${description}`, icon),
  };
}

/**
 * Parses pasted travel notes with date headings, bullet points and labelled
 * time ranges. The original wording is retained in each activity.
 */
export function parseItineraryText(text: string): ItineraryDay[] {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const days: ItineraryDay[] = [];
  let activeDay: ItineraryDay | null = null;

  for (const line of lines) {
    const heading = getDayHeading(line);

    if (heading) {
      activeDay = {
        id: `day-${days.length + 1}`,
        label: heading.label,
        title: heading.title,
        activities: [],
      };
      days.push(activeDay);
      continue;
    }

    if (!activeDay) {
      activeDay = {
        id: "day-1",
        label: "Your plan",
        title: "Trip highlights",
        activities: [],
      };
      days.push(activeDay);
    }

    const activity = parseActivity(line);
    if (activity) activeDay.activities.push(activity);
  }

  return days.filter((day) => day.activities.length > 0);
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
