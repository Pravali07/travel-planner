import type { Destination } from "../data/destinations";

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

  return (
    <article
      className="group animate-card-in overflow-hidden rounded-[1.35rem] border border-slate-200/70 bg-white shadow-[0_5px_24px_rgba(15,23,42,0.045)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-[#cbd9ce] hover:shadow-[0_20px_42px_rgba(24,63,53,0.11)]"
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

        <span className="absolute left-4 top-4 rounded-full border border-white/35 bg-[#102c25]/35 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-white shadow-sm backdrop-blur-md">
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

        <button
          type="button"
          aria-label={
            isVisited
              ? `Clear visited status for ${destination.title}`
              : `Mark ${destination.title} as visited`
          }
          aria-pressed={isVisited}
          onClick={() =>
            updateDestinationStatus(
              destination.id,
              isVisited ? "none" : "visited",
            )
          }
          className={`absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-semibold shadow-sm backdrop-blur-md transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#183f35] ${
            isVisited
              ? "border-[#d5e5d7] bg-[#eff7ef]/95 text-[#477657]"
              : "border-white/40 bg-[#102c25]/45 text-white hover:bg-white/95 hover:text-[#315c45]"
          }`}
        >
          {isVisited ? (
            <>
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5">
                <path d="m4.5 10.2 3.5 3.4 7.5-7.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Visited
            </>
          ) : (
            "Mark as visited"
          )}
        </button>
      </div>

      <div className="flex items-center justify-between gap-3 px-4 py-4 sm:px-5">
        <div className="min-w-0">
          <h3 className="truncate text-lg font-bold tracking-[-0.025em] text-slate-900 transition-colors duration-300 group-hover:text-[#28604e]">
            {destination.title}
          </h3>
          <p className="mt-1 text-[11px] font-medium text-slate-400">
            {isVisited
              ? "A memory made"
              : isWishlisted
                ? "Saved to your wishlist"
                : "Ready for your next adventure"}
          </p>
        </div>

        <details className="relative shrink-0">
          <summary
            aria-label={`More options for ${destination.title}`}
            title="More options"
            className="grid h-9 w-9 cursor-pointer list-none place-items-center rounded-full border border-[#e8ebe4] bg-white text-[#718078] transition hover:border-[#d8c8b2] hover:bg-[#fbf7ef] hover:text-[#183f35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#91aa96] [&::-webkit-details-marker]:hidden"
          >
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
              <circle cx="4" cy="10" r="1.35"/>
              <circle cx="10" cy="10" r="1.35"/>
              <circle cx="16" cy="10" r="1.35"/>
            </svg>
          </summary>
          <div className="absolute bottom-11 right-0 z-20 min-w-40 rounded-xl border border-[#e8ebe4] bg-white p-1.5 shadow-[0_12px_30px_rgba(15,23,42,0.14)]">
            <button
              type="button"
              onClick={(event) => {
                event.currentTarget.closest("details")?.removeAttribute("open");
                onDelete();
              }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-xs font-semibold text-[#b84f68] transition hover:bg-[#fff1f4]"
            >
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                <path d="M4.5 6h11M8 6V4.5h4V6m2.5 0-.6 9.1a1 1 0 0 1-1 .9H7.1a1 1 0 0 1-1-.9L5.5 6m3 2.5v4.5m3-4.5v4.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Delete destination
            </button>
          </div>
        </details>
      </div>
    </article>
  );
}

export default DestinationCard;
