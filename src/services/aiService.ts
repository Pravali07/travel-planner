import type { CountryComparisonResult } from "../types/ai";
import type { ItineraryDay, TripBudget } from "../types/trips";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3001";

interface DestinationHighlightsResponse {
  success: boolean;
  highlights: string[];
  error?: string;
}

interface ComparisonResponse {
  success: boolean;
  result: CountryComparisonResult;
  error?: string;
}

export type ItineraryGenerationRequest = {
  startDate: string;
  endDate: string;
  destinations: { title: string; country: string }[];
  travellers: number;
  travelStyle: "budget" | "mid-range" | "comfortable";
  pace: "relaxed" | "balanced" | "packed";
  currency?: string;
};

export type GeneratedItinerary = {
  days: ItineraryDay[];
  budget: TripBudget;
};

interface ItineraryGenerationResponse {
  success: boolean;
  result: GeneratedItinerary;
  error?: string;
}

async function readApiResponse<T>(response: Response): Promise<T> {
  const data = (await response.json()) as T & { error?: string };
  if (!response.ok || data.error) {
    throw new Error(data.error || "The request could not be completed.");
  }
  return data;
}

export const fetchDestinationHighlights = async (
  city: string,
  country: string,
): Promise<string[]> => {
  const response = await fetch(`${API_BASE_URL}/api/ai/highlights`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ city, country }),
  });

  const data = await readApiResponse<DestinationHighlightsResponse>(response);
  if (!data.success) throw new Error("Failed to fetch destination highlights.");
  return data.highlights;
};

export const compareCountries = async (
  country1: string,
  country2: string,
): Promise<CountryComparisonResult> => {
  const response = await fetch(`${API_BASE_URL}/api/ai/compare`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ country1, country2 }),
  });

  const data = await readApiResponse<ComparisonResponse>(response);
  if (!data.success) throw new Error("Failed to compare countries.");
  return data.result;
};

export const generateTripItinerary = async (
  request: ItineraryGenerationRequest,
): Promise<GeneratedItinerary> => {
  const response = await fetch(`${API_BASE_URL}/api/ai/itinerary`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
    signal: AbortSignal.timeout(90000),
  });

  const data = await readApiResponse<ItineraryGenerationResponse>(response);
  if (!data.success) throw new Error("Failed to generate itinerary.");
  return data.result;
};
