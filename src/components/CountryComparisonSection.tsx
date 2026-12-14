import { useState } from "react";
import type { Destination } from "../data/destinations";
import { compareCountries } from "../services/aiService";
import type { CountryComparisonResult } from "../types/ai";

type CountryComparisonSectionProps = {
  destinations: Destination[];
};

const comparisonRows = [
  { key: "attractions", label: "Places & attractions" },
  { key: "culture", label: "Culture" },
  { key: "food", label: "Food" },
  { key: "budget", label: "Travel budget" },
  { key: "bestFor", label: "Best for" },
] as const;

function CountryComparisonSection({
  destinations,
}: CountryComparisonSectionProps) {
  const countries = Array.from(
    new Set(
      destinations
        .map((destination) => destination.country.trim())
        .filter(Boolean),
    ),
  ).sort((a, b) => a.localeCompare(b));

  const [country1, setCountry1] = useState("");
  const [country2, setCountry2] = useState("");
  const [comparison, setComparison] = useState<CountryComparisonResult | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCompare = async () => {
    if (!country1 || !country2 || country1 === country2) return;

    setIsExpanded(true);
    setIsLoading(true);
    setError(null);
    setComparison(null);

    try {
      const result = await compareCountries(country1, country2);
      setComparison(result);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to compare these countries. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const country1Image = destinations.find(
    (destination) => destination.country === country1,
  )?.imageUrl;
  const country2Image = destinations.find(
    (destination) => destination.country === country2,
  )?.imageUrl;

  return (
    <aside className="min-w-0 xl:sticky xl:top-6">
      <section className="overflow-hidden rounded-[1.5rem] border border-[#e2e9df] bg-white shadow-[0_6px_24px_rgba(24,63,53,0.055)]">
        <div className="border-b border-[#edf0e9] bg-gradient-to-br from-[#f8faf5] to-[#f1f5ed] p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#a17b43]">
                Plan with confidence
              </p>
              <h2 className="mt-1.5 text-xl font-semibold tracking-[-0.04em] text-[#183f35]">
                Compare countries
              </h2>
              <p className="mt-1 text-xs leading-5 text-[#718075]">
                Weigh up two places before you choose.
              </p>
            </div>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#e1e9dc] bg-white font-serif text-sm font-semibold text-[#6f896f] shadow-sm">
              VS
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsExpanded((expanded) => !expanded)}
            aria-expanded={isExpanded}
            aria-controls="country-comparison-content"
            className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#d8e3d5] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#42634b] transition hover:border-[#bfcfba] hover:bg-[#f8faf6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#91aa96] xl:hidden"
          >
            {isExpanded ? "Hide comparison" : "Choose countries"}
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              className={`h-3.5 w-3.5 transition-transform ${isExpanded ? "rotate-180" : ""}`}
            >
              <path
                d="m5 7.5 5 5 5-5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        <div
          id="country-comparison-content"
          className={`${isExpanded ? "block" : "hidden"} xl:block`}
        >
          <div className="space-y-3 p-4 sm:p-5">
            <label className="block">
              <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.12em] text-[#809083]">
                First country
              </span>
              <select
                value={country1}
                onChange={(event) => {
                  setCountry1(event.target.value);
                  if (event.target.value === country2) setCountry2("");
                  setComparison(null);
                  setError(null);
                }}
                className="h-10 w-full rounded-xl border border-[#dfe7dc] bg-[#fbfcf9] px-3 text-xs font-semibold text-[#315443] outline-none transition focus:border-[#8eaa91] focus:ring-2 focus:ring-[#dce9d8]"
              >
                <option value="">Choose a country</option>
                {countries.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.12em] text-[#809083]">
                Second country
              </span>
              <select
                value={country2}
                onChange={(event) => {
                  setCountry2(event.target.value);
                  setComparison(null);
                  setError(null);
                }}
                className="h-10 w-full rounded-xl border border-[#dfe7dc] bg-[#fbfcf9] px-3 text-xs font-semibold text-[#315443] outline-none transition focus:border-[#8eaa91] focus:ring-2 focus:ring-[#dce9d8]"
              >
                <option value="">Choose a different country</option>
                {countries
                  .filter((country) => country !== country1)
                  .map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
              </select>
            </label>

            <p className="-mt-1 text-[10px] leading-4 text-[#98a397]">
              Choose from countries already in your destination list.
            </p>

            <button
              type="button"
              onClick={() => void handleCompare()}
              disabled={!country1 || !country2 || country1 === country2 || isLoading}
              aria-busy={isLoading}
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-[#183f35] px-4 text-xs font-bold text-white shadow-sm transition hover:bg-[#285b49] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#91aa96] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-45"
            >
              {isLoading ? (
                <>
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/35 border-t-white" />
                  Comparing…
                </>
              ) : (
                <>
                  Compare countries
                  <span aria-hidden="true">→</span>
                </>
              )}
            </button>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-[#f0deda] bg-[#fff8f6] px-3 py-2.5 text-xs leading-5 text-[#9b5c55]"
              >
                {error}
              </div>
            )}

            {isLoading && (
              <div
                aria-live="polite"
                className="rounded-xl border border-[#e8ede5] bg-[#fbfcf9] p-3"
              >
                <p className="text-xs font-semibold text-[#42634b]">
                  Comparing your choices…
                </p>
                <div className="mt-3 space-y-2">
                  {[0, 1, 2, 3].map((item) => (
                    <div key={item} className="h-2 animate-pulse rounded-full bg-[#e8eee4]" />
                  ))}
                </div>
              </div>
            )}

            {comparison && !isLoading && (
              <div className="space-y-3 border-t border-[#edf0e9] pt-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#849184]">
                    Side-by-side
                  </p>
                  <button
                    type="button"
                    onClick={() => setComparison(null)}
                    className="text-[10px] font-semibold text-[#829381] transition hover:text-[#315c45]"
                  >
                    Clear
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {[comparison.country1, comparison.country2].map((country, index) => {
                    const image = index === 0 ? country1Image : country2Image;
                    return (
                      <div
                        key={country.name}
                        className="min-w-0 overflow-hidden rounded-xl border border-[#e7ece4] bg-[#fbfcf9]"
                      >
                        {image ? (
                          <img
                            src={image}
                            alt=""
                            className="h-16 w-full object-cover"
                          />
                        ) : (
                          <div className="grid h-16 place-items-center bg-[#edf3e9] font-serif text-xl text-[#789078]">
                            {country.name.slice(0, 1)}
                          </div>
                        )}
                        <p className="truncate px-2.5 py-2 text-[11px] font-bold text-[#315443]">
                          {country.name}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="space-y-2">
                  {comparisonRows.map((row) => (
                    <div
                      key={row.key}
                      className="rounded-xl border border-[#edf0e8] bg-white p-3"
                    >
                      <p className="text-[9px] font-extrabold uppercase tracking-[0.13em] text-[#a17b43]">
                        {row.label}
                      </p>
                      <div className="mt-2 grid grid-cols-2 gap-2.5">
                        <p className="min-w-0 text-[11px] leading-[1.45] text-[#59695f]">
                          {comparison.country1[row.key]}
                        </p>
                        <p className="min-w-0 border-l border-[#edf0e8] pl-2.5 text-[11px] leading-[1.45] text-[#59695f]">
                          {comparison.country2[row.key]}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-[#e8e2d3] bg-[#fbf7ed] p-3.5">
                  <p className="text-[9px] font-extrabold uppercase tracking-[0.15em] text-[#9a7846]">
                    Wanderlist recommendation
                  </p>
                  <p className="mt-1.5 text-xs leading-5 text-[#58665a]">
                    {comparison.recommendation}
                  </p>
                </div>
                <p className="text-[9px] leading-4 text-[#9aa49a]">
                  General travel guidance. Costs and experiences vary by region and season.
                </p>
              </div>
            )}

            {!comparison && !isLoading && !error && (
              <div className="rounded-xl border border-dashed border-[#e1e8dc] bg-[#fbfcf9] px-3 py-4 text-center">
                <p className="text-xs font-semibold text-[#58715e]">
                  Your comparison will appear here
                </p>
                <p className="mt-1 text-[10px] leading-4 text-[#98a397]">
                  Choose two countries to compare places, culture, food and budget.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </aside>
  );
}

export default CountryComparisonSection;
