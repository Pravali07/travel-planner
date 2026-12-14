import { useState } from "react";
import type { Destination } from "../data/destinations";
import { fetchDestinationHighlights } from "../services/aiService";

type DestinationCardProps = {
  destination: Destination;
  index: number;
  updateDestinationStatus: (
    id: number,
    status: "visited" | "wishlist" | "none",
  ) => void;
  onDelete: () => void;
};

function DestinationCard({
  destination,
  index,
  updateDestinationStatus,
  onDelete,
}: DestinationCardProps) {
  const isWishlisted = destination.status === "wishlist";
  const isVisited = destination.status === "visited";

  const [highlights, setHighlights] = useState<string[]>([]);
  const [isHighlightsOpen, setIsHighlightsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateHighlights = async () => {
    if (isHighlightsOpen) {
      setIsHighlightsOpen(false);
      return;
    }

    setIsHighlightsOpen(true);

    // Reuse the result when the user opens the highlights again.
    if (highlights.length > 0 || isLoading) return;

    setIsLoading(true);
    setError(null);

    try {
      const result = await fetchDestinationHighlights(
        destination.title,
        destination.country,
      );
      setHighlights(result);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <article
      className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-[#e5e9e1] bg-white shadow-[0_4px_20px_rgba(24,63,53,0.045)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#cbd9ce] hover:shadow-[0_18px_38px_rgba(24,63,53,0.11)]"
      style={{ animationDelay: `${Math.min(index, 10) * 55}ms` }}
    >
      <div className="relative h-48 shrink-0 overflow-hidden bg-[#e8ede8] sm:h-52">
        <img
          src={destination.imageUrl}
          alt={`${destination.title}, ${destination.country}`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102c25]/55 via-[#102c25]/0 to-[#102c25]/15"
        />

        <span className="absolute left-4 top-4 inline-flex max-w-[calc(100%-5.5rem)] items-center gap-1.5 truncate rounded-full border border-white/30 bg-[#102c25]/55 px-3 py-1.5 text-[10px] font-semibold tracking-wide text-white shadow-sm backdrop-blur-md">
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            className="h-3.5 w-3.5 shrink-0 text-[#f1d39e]"
          >
            <path
              d="M13 6.7c0 3.5-5 7-5 7s-5-3.5-5-7a5 5 0 1 1 10 0Z"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle
              cx="8"
              cy="6.5"
              r="1.5"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </svg>
          <span className="truncate">{destination.country}</span>
        </span>

        <button
          type="button"
          aria-label={
            isWishlisted
              ? `Remove ${destination.title} from wishlist`
              : `Add ${destination.title} to wishlist`
          }
          aria-pressed={isWishlisted}
          onClick={() =>
            updateDestinationStatus(
              destination.id,
              isWishlisted ? "none" : "wishlist",
            )
          }
          className={`absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border shadow-sm backdrop-blur-md transition-all duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#183f35] ${
            isWishlisted
              ? "border-[#f4c5d0] bg-[#fff0f3] text-[#c04f6a]"
              : "border-white/70 bg-[#102c25]/35 text-white hover:bg-white hover:text-[#c04f6a]"
          }`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill={isWishlisted ? "currentColor" : "none"}
            className="h-[18px] w-[18px]"
          >
            <path
              d="M20.8 8.8c0 5.2-8.8 10.1-8.8 10.1S3.2 14 3.2 8.8a4.7 4.7 0 0 1 8.8-2.3 4.7 4.7 0 0 1 8.8 2.3Z"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <span className="absolute bottom-4 left-4 text-[9px] font-bold uppercase tracking-[0.2em] text-white/85">
          Destination
        </span>
      </div>

      <div className="flex flex-1 flex-col px-4 pb-4 pt-4 sm:px-5">
        <div className="flex min-h-[66px] items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-[1.15rem] font-bold tracking-[-0.035em] text-[#183f35] transition-colors duration-300 group-hover:text-[#28604e]">
              {destination.title}
            </h3>
            <p className="mt-1.5 flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  isVisited
                    ? "bg-[#6f9b78]"
                    : isWishlisted
                      ? "bg-[#d29a65]"
                      : "bg-[#c5cfc4]"
                }`}
              />
              {isVisited
                ? "A memory made"
                : isWishlisted
                  ? "Saved to your wishlist"
                  : "A place to dream about"}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              aria-label={
                isVisited
                  ? `Clear visited status for ${destination.title}`
                  : `Mark ${destination.title} as visited`
              }
              title={isVisited ? "Visited" : "Mark as visited"}
              aria-pressed={isVisited}
              onClick={() =>
                updateDestinationStatus(
                  destination.id,
                  isVisited ? "none" : "visited",
                )
              }
              className={`grid h-9 w-9 place-items-center rounded-full border transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#91aa96] focus-visible:ring-offset-2 ${
                isVisited
                  ? "border-[#cfe0d1] bg-[#edf6ee] text-[#477657] shadow-sm"
                  : "border-[#e7ebe5] bg-white text-slate-400 hover:border-[#cbd9ce] hover:bg-[#f1f6f0] hover:text-[#477657]"
              }`}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className="h-[18px] w-[18px]"
              >
                <path
                  d="m4.5 10.2 3.5 3.4 7.5-7.3"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <button
              type="button"
              aria-label={`Delete ${destination.title}`}
              title="Delete destination"
              onClick={onDelete}
              className="grid h-9 w-9 place-items-center rounded-full border border-[#e7ebe5] bg-white text-slate-400 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f0cbd3] hover:bg-[#fff3f5] hover:text-[#b84f68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c56b80] focus-visible:ring-offset-2"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className="h-4 w-4"
              >
                <path
                  d="M4.5 6h11M8 6V4.5h4V6m2.5 0-.6 9.1a1 1 0 0 1-1 .9H7.1a1 1 0 0 1-1-.9L5.5 6m3 2.5v4.5m3-4.5v4.5"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        <div className="mt-3 border-t border-[#eff1ec] pt-3">
          <button
            type="button"
            onClick={handleGenerateHighlights}
            disabled={isLoading}
            aria-expanded={isHighlightsOpen}
            aria-controls={`destination-highlights-${destination.id}`}
            className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[#e4ebdf] bg-[#f5f8f2] px-3 py-2.5 text-left transition-all duration-200 hover:border-[#d4e1d1] hover:bg-[#edf4e9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#91aa96] focus-visible:ring-offset-2 disabled:cursor-wait"
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-[#527b5c] shadow-sm ring-1 ring-[#e7eee3]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-[18px] w-[18px]"
                >
                  <path
                    d="m10 2 .95 4.05L15 7l-4.05.95L10 12l-.95-4.05L5 7l4.05-.95L10 2Z"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinejoin="round"
                  />
                  <path
                    d="m15.5 12 .55 2.45L18.5 15l-2.45.55L15.5 18l-.55-2.45L12.5 15l2.45-.55.55-2.45Z"
                    stroke="currentColor"
                    strokeWidth="1.1"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-bold text-[#315c45]">
                  {isLoading
                    ? "Finding highlights..."
                    : isHighlightsOpen
                      ? "Hide highlights"
                      : highlights.length > 0
                        ? "Explore this destination"
                        : "Explore with AI"}
                </span>
                <span className="mt-0.5 block truncate text-[10px] font-medium text-[#829381]">
                  {isLoading
                    ? "A little inspiration is on its way"
                    : "Get 5 quick ideas for your visit"}
                </span>
              </span>
            </span>

            {isLoading ? (
              <span
                aria-hidden="true"
                className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-[#cbd9c8] border-t-[#527b5c]"
              />
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className={`h-4 w-4 shrink-0 text-[#6d8b70] transition-transform duration-200 ${
                  isHighlightsOpen ? "rotate-180" : ""
                }`}
              >
                <path
                  d="m5 7.5 5 5 5-5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>

          {isHighlightsOpen && (
            <section
              id={`destination-highlights-${destination.id}`}
              aria-label={`${destination.title} highlights`}
              aria-live="polite"
              className="mt-3 rounded-2xl border border-[#e9ede5] bg-[#fbfcf9] p-3.5"
            >
              <div className="mb-3 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#739477]" />
                <h4 className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#66816a]">
                  Worth exploring
                </h4>
              </div>

              {isLoading ? (
                <div className="space-y-3" aria-label="Loading highlights">
                  {[0, 1, 2, 3].map((item) => (
                    <div key={item} className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#d7e2d3]" />
                      <span
                        className={`h-2 rounded-full bg-[#e9eee5] ${
                          item === 1 ? "w-4/5" : "w-full"
                        } animate-pulse`}
                      />
                    </div>
                  ))}
                </div>
              ) : error ? (
                <div role="alert">
                  <p className="text-xs leading-5 text-[#a45d5d]">{error}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsHighlightsOpen(false);
                      void handleGenerateHighlights();
                    }}
                    className="mt-2 text-xs font-bold text-[#527b5c] underline decoration-[#b8cbb4] underline-offset-4 transition hover:text-[#315c45]"
                  >
                    Try again
                  </button>
                </div>
              ) : highlights.length > 0 ? (
                <ul className="space-y-2.5">
                  {highlights.map((highlight, highlightIndex) => (
                    <li
                      key={`${destination.id}-highlight-${highlightIndex}`}
                      className="flex items-start gap-2.5 text-xs leading-[1.55] text-[#53665a]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#8aa58a]"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs leading-5 text-slate-500">
                  No highlights are available right now. Please try again.
                </p>
              )}
            </section>
          )}
        </div>
      </div>
    </article>
  );
}

export default DestinationCard;
