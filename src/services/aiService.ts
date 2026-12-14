const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3001";
interface DestinationHighlightsResponse {
  success: boolean;
  highlights: string[];
  error?: string;
}

interface ComparisonResponse {
  success: boolean;
  result: string[];
  error?: string;
}
export const fetchDestinationHighlights = async (
  city: string,
  country: string,
): Promise<string[]> => {
  const response = await fetch(`${API_BASE_URL}/api/ai/highlights`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ city, country }),
  });

  const data = (await response.json()) as DestinationHighlightsResponse;
  if (!response.ok || !data.success) {
    throw new Error(data.error || "Failed to fetch destination highlights.");
  }

  return data.highlights;
};

export const compareCountries = async (
  country1: string,
  country2: string,
): Promise<string[]> => {
  const response = await fetch(`${API_BASE_URL}/api/ai/compare`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ country1, country2 }),
  });

  const data = (await response.json()) as ComparisonResponse;
  if (!response.ok || !data.success) {
    throw new Error(data.error || "Failed to compare.");
  }

  return data.result;
};
