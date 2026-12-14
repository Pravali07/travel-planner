import type { Destination } from "../data/destinations";
import { useState } from "react";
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
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateHighlights = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await fetchDestinationHighlights(
        destination.title,
        destination.country,
      );
      setHighlights(result);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <article
      className="group animate-card-in overflow-hidden rounded-[1.35rem] border border-slate-200/70 bg-white shadow-[0_5px_24px_rgba(15,23,42,0.045)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#cbd9ce] hover:shadow-[0_18px_38px_rgba(24,63,53,0.10)]"
      style={{ animationDelay: `${Math.min(index, 10) * 55}ms` }}
    >
      <div className="relative h-48 overflow-hidden bg-[#e8ede8] sm:h-52">
        <img
          src={destination.imageUrl}
          alt={`${destination.title}, ${destination.country}`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102c25]/65 via-[#102c25]/0 to-[#102c25]/15"
        />

        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-[#102c25]/55 px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-white shadow-sm backdrop-blur-sm">
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            className="h-3 w-3 text-[#f1d39e]"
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
          {destination.country}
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
          className={`absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border shadow-sm backdrop-blur-md transition-all duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#183f35] ${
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
      </div>

      <div className="flex min-h-[88px] items-center justify-between gap-3 px-4 py-4 sm:px-5">
        <div className="min-w-0">
          <h3 className="truncate text-lg font-bold tracking-[-0.025em] text-slate-900 transition-colors duration-300 group-hover:text-[#28604e]">
            {destination.title}
          </h3>
          <p className="mt-1 truncate text-[11px] font-medium text-slate-400">
            {isVisited
              ? "A memory made"
              : isWishlisted
                ? "Saved to your wishlist"
                : "A place to dream about"}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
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
                : "border-slate-200/80 bg-white text-slate-400 hover:border-[#cbd9ce] hover:bg-[#f1f6f0] hover:text-[#477657]"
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
            className="grid h-9 w-9 place-items-center rounded-full border border-slate-200/80 bg-white text-slate-400 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f0cbd3] hover:bg-[#fff3f5] hover:text-[#b84f68] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c56b80] focus-visible:ring-offset-2"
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
      <button onClick={handleGenerateHighlights} disabled={isLoading}>
        {isLoading ? "Generating..." : "Explore with AI"}
      </button>

      {error && <p>{error}</p>}

      {highlights.length > 0 && (
        <ul>
          {highlights.map((highlight, index) => (
            <li key={index}>{highlight}</li>
          ))}
        </ul>
      )}
    </article>
  );
}

export default DestinationCard;
