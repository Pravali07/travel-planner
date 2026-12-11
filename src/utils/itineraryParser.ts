export type ItineraryActivity = {
  time: string;
  title: string;
  icon: string;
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
    const dayNumber = numberedDay[1];
    const title = numberedDay[2].trim();

    return {
      label: `Day ${dayNumber}`,
      title: title || "Explore & discover",
    };
  }

  const dayFirstDate = line.match(
    new RegExp(
      `^(\\d{1,2}(?:st|nd|rd|th)?\\s+${monthNames}(?:,?\\s+\\d{4})?)(?:\\s*[-–—:|]\\s*(.+))?$`,
      "i",
    ),
  );

  if (dayFirstDate) {
    return {
      label: dayFirstDate[1],
      title: dayFirstDate[2]?.trim() || "Travel day",
    };
  }

  const monthFirstDate = line.match(
    new RegExp(
      `^(${monthNames}\\s+\\d{1,2}(?:st|nd|rd|th)?(?:,?\\s+\\d{4})?)(?:\\s*[-–—:|]\\s*(.+))?$`,
      "i",
    ),
  );

  if (monthFirstDate) {
    return {
      label: monthFirstDate[1],
      title: monthFirstDate[2]?.trim() || "Travel day",
    };
  }

  return null;
}

function getActivityIcon(text: string): string {
  const activity = text.toLowerCase();

  if (/flight|airport|boarding|departure|arrival|arrive|land at|takeoff/.test(activity)) {
    return "✈️";
  }

  if (/hotel|hostel|resort|check.?in|check.?out|accommodation|stay at/.test(activity)) {
    return "🛎️";
  }

  if (/breakfast|brunch|lunch|dinner|restaurant|cafe|coffee|food|pho|ramen|sushi|pizza|biryani|tacos|dim sum/.test(activity)) {
    return "🍜";
  }

  if (/train|metro|subway|bus|taxi|cab|ferry|transfer|drive|ride/.test(activity)) {
    return "🚆";
  }

  if (/beach|island|snorkel|swim|waterfall|lake|cruise|boat/.test(activity)) {
    return "🌊";
  }

  if (/shop|mall|market|souvenir|shopping/.test(activity)) {
    return "🛍️";
  }

  if (/hike|trek|walk|cycle|bicycle|bike/.test(activity)) {
    return "🥾";
  }

  if (/temple|shrine|museum|castle|palace|church|monument|tour|explore|visit|sightseeing|viewpoint|garden/.test(activity)) {
    return "📸";
  }

  return "✨";
}

function parseActivity(line: string): ItineraryActivity | null {
  const cleanedLine = line
    .replace(/^(?:[-*•▪◦‣]|\d+[.)])\s*/, "")
    .trim();

  if (!cleanedLine) return null;

  const timeMatch = cleanedLine.match(
    /^((?:at\s+)?\d{1,2}(?::\d{2})?(?:\s*(?:a\.?m\.?|p\.?m\.?))?(?:\s*[-–—]\s*\d{1,2}(?::\d{2})?(?:\s*(?:a\.?m\.?|p\.?m\.?))?)?)(?:\s*(?:-|–|—|:|\|)\s*|\s+)(.+)$/i,
  );

  const time = timeMatch?.[1].replace(/^at\s+/i, "").trim() ?? "";
  const title = timeMatch?.[2]?.trim() ?? cleanedLine;

  return {
    time,
    title,
    icon: getActivityIcon(title),
  };
}

/**
 * Converts pasted itinerary notes into day sections and activities.
 * Supports headings such as "Day 1 - Hanoi" and "October 26 - Arrival".
 * If no headings are found, all lines are grouped under one itinerary day.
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
