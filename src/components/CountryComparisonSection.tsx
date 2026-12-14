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
    new Set(destinations.map((destination) => destination.country.trim()).filter(Boolean)),
  ).sort((a, b) => a.localeCompare(b));

  const [country1, setCountry1] = useState("");
  const [country2, setCountry2] = useState("");
  const [comparison, setComparison] = useState<CountryComparisonResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCompare = async () => {
    if (!country1 || !country2 || country1 === country2) return;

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
    <section className="mt-10 overflow-hidden rounded-[1.75rem] border border-[#e2e9df] bg-white shadow-[0_8px_30px_rgba(24,63,53,0.045)]">
      <div className="flex flex-col gap-5 px-5 py-6 sm:px-7 sm:py-7 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#a17b43]">
            Make the choice easier
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.045em] text-[#183f35] sm:text-3xl">
            Compare countries
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            See how two destinations compare before you decide where to go.
          </p>
        </div>

        <div className="grid w-full gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] lg:max-w-[690px]">
          <label className="block min-w-0">
            <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.12em] text-[#809083]">
              Country 1
            </span>
            <select
              value={country1}
              onChange={(event) => {
                setCountry1(event.target.value);
                if (event.target.value === country2) setCountry2("");
                setComparison(null);
                setError(null);
              }}
              className="h-11 w-full rounded-xl border border-[#dfe7dc] bg-[#fbfcf9] px-3 text-sm font-semibold text-[#315443] outline-none transition focus:border-[#8eaa91] focus:ring-2 focus:ring-[#dce9d8]"
            >
              <option value="">Choose a country</option>
              {countries.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </label>

          <label className="block min-w-0">
            <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.12em] text-[#809083]">
              Country 2
            </span>
            <select
              value={country2}
              onChange={(event) => {
                setCountry2(event.target.value);
                setComparison(null);
                setError(null);
              }}
              className="h-11 w-full rounded-xl border border-[#dfe7dc] bg-[#fbfcf9] px-3 text-sm font-semibold text-[#315443] outline-none transition focus:border-[#8eaa91] focus:ring-2 focus:ring-[#dce9d8]"
            >
              <option value="">Choose a country</option>
              {countries
                .filter((country) => country !== country1)
                .map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
            </select>
          </label>

          <button
            type="button"
            onClick={() => void handleCompare()}
            disabled={!country1 || !country2 || country1 === country2 || isLoading}
            className="mt-auto inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#183f35] px-5 text-sm font-bold text-white shadow-sm transition hover:bg-[#285b49] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#91aa96] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-45 sm:col-span-3 lg:col-span-1"
          >
            {isLoading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/35 border-t-white" />
                Comparing
              </>
            ) : (
              <>
                Compare
                <span aria-hidden="true">→</span>
              </>
            )}
          </button>
        </div>
      </div>

      {error && (
        <div role="alert" className="mx-5 mb-5 rounded-xl border border-[#f0deda] bg-[#fff8f6] px-4 py-3 text-sm text-[#9b5c55] sm:mx-7">
          {error}
        </div>
      )}

      {comparison && (
        <div className="border-t border-[#edf0e9] px-4 pb-5 pt-4 sm:px-7 sm:pb-7">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#849184]">
              Side-by-side comparison
            </p>
            <button
              type="button"
              onClick={() => setComparison(null)}
              className="text-xs font-semibold text-[#6e8673] transition hover:text-[#183f35]"
            >
              Clear results
            </button>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#e8ede5]">
            <table className="w-full min-w-[650px] table-fixed border-collapse text-left">
              <thead>
                <tr className="bg-[#f7f9f4]">
                  <th className="w-[155px] border-b border-[#e8ede5] p-3 align-bottom text-[10px] font-bold uppercase tracking-[0.12em] text-[#849184] sm:p-4">
                    Compare
                  </th>
                  {[comparison.country1, comparison.country2].map((country, index) => {
                    const image = index === 0 ? country1Image : country2Image;
                    return (
                      <th
                        key={country.name}
                        scope="col"
                        className="w-[calc((100%-155px)/2)] border-b border-l border-[#e8ede5] p-3 align-bottom sm:p-4"
                      >
                        <div className="flex items-center gap-3">
                          {image ? (
                            <img
                              src={image}
                              alt=""
                              className="h-12 w-14 shrink-0 rounded-xl object-cover sm:h-14 sm:w-16"
                            />
                          ) : (
                            <span className="grid h-12 w-14 shrink-0 place-items-center rounded-xl bg-[#eaf0e6] text-xl text-[#6d8b70] sm:h-14 sm:w-16">
                              {index === 0 ? "①" : "②"}
                            </span>
                          )}
                          <span className="text-sm font-bold text-[#183f35] sm:text-base">
                            {country.name}
                          </span>
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, index) => (
                  <tr
                    key={row.key}
                    className={index % 2 === 0 ? "bg-white" : "bg-[#fbfcf9]"}
                  >
                    <th
                      scope="row"
                      className="border-b border-[#edf0e9] p-3 text-xs font-bold text-[#536a5a] sm:p-4 sm:text-sm"
                    >
                      {row.label}
                    </th>
                    <td className="border-b border-l border-[#edf0e9] p-3 text-xs leading-5 text-[#59695f] sm:p-4 sm:text-sm sm:leading-6">
                      {comparison.country1[row.key]}
                    </td>
                    <td className="border-b border-l border-[#edf0e9] p-3 text-xs leading-5 text-[#59695f] sm:p-4 sm:text-sm sm:leading-6">
                      {comparison.country2[row.key]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 rounded-2xl border border-[#e8e2d3] bg-[#fbf7ed] px-4 py-4 sm:px-5">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-[#9a7846]">
              Wanderlist recommendation
            </p>
            <p className="mt-1.5 text-sm leading-6 text-[#58665a]">
              {comparison.recommendation}
            </p>
          </div>
          <p className="mt-3 text-[10px] text-[#9aa49a]">
            General travel guidance. Costs and experiences can vary by region and season.
          </p>
        </div>
      )}
    </section>
  );
}

export default CountryComparisonSection;
