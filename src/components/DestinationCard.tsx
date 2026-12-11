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
  return (
    <article
      className="group animate-card-in overflow-hidden rounded-[1.35rem] border border-slate-200/70 bg-white shadow-[0_5px_24px_rgba(15,23,42,0.045)] transition-all duration-500 ease-out hover:-translate-y-2 hover:border-[#cbd9ce] hover:shadow-[0_24px_48px_rgba(24,63,53,0.13)]"
      style={{ animationDelay: `${Math.min(index, 10) * 55}ms` }}
    >
      <div className="relative h-52 overflow-hidden bg-[#e8ede8] sm:h-56">
        <img
          src={destination.imageUrl}
          alt={`${destination.title}, ${destination.country}`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102c25]/75 via-[#102c25]/5 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100"
        />
        <span className="absolute left-4 top-4 rounded-full border border-white/35 bg-black/20 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-white shadow-sm backdrop-blur-md">
          {destination.country}
        </span>
        <div className="group/status absolute right-16 top-4">
          <button
            type="button"
            aria-label={
              destination.status === "wishlist"
                ? `Remove ${destination.title} from wishlist`
                : `Add ${destination.title} to wishlist`
            }
            aria-pressed={destination.status === "wishlist"}
            onClick={() =>
              updateDestinationStatus(
                destination.id,
                destination.status === "wishlist" ? "none" : "wishlist",
              )
            }
            className={`grid h-10 w-10 place-items-center rounded-full border text-xl backdrop-blur-md transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#183f35] ${
              destination.status === "wishlist"
                ? "border-[#f4c5d0] bg-[#fff0f3] text-[#c04f6a] shadow-lg shadow-rose-950/15"
                : "border-white/70 bg-[#102c25]/35 text-white hover:bg-white/95 hover:text-[#c04f6a]"
            }`}
          >
            ♡
          </button>
          <span className="pointer-events-none absolute right-0 top-full z-20 mt-2 translate-y-1 whitespace-nowrap rounded-full border border-white/60 bg-[#183f35]/95 px-3 py-1.5 text-[10px] font-semibold text-white opacity-0 shadow-lg shadow-emerald-950/15 backdrop-blur transition-all duration-200 group-hover/status:translate-y-0 group-hover/status:opacity-100 group-focus-within/status:translate-y-0 group-focus-within/status:opacity-100">
            {destination.status === "wishlist"
              ? "Remove from wishlist"
              : "Add to wishlist"}
          </span>
        </div>
        <div className="group/status absolute right-4 top-4">
          <button
            type="button"
            aria-label={
              destination.status === "visited"
                ? `Clear visited status for ${destination.title}`
                : `Mark ${destination.title} as visited`
            }
            aria-pressed={destination.status === "visited"}
            onClick={() =>
              updateDestinationStatus(
                destination.id,
                destination.status === "visited" ? "none" : "visited",
              )
            }
            className={`grid h-10 w-10 place-items-center rounded-full border text-lg backdrop-blur-md transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#183f35] ${
              destination.status === "visited"
                ? "border-[#f0ddb4] bg-[#fff6e5] text-[#356448] shadow-lg shadow-amber-950/15"
                : "border-white/70 bg-[#102c25]/35 text-white hover:bg-white/95 hover:text-[#356448]"
            }`}
          >
            ✓
          </button>
          <span className="pointer-events-none absolute right-0 top-full z-20 mt-2 translate-y-1 whitespace-nowrap rounded-full border border-white/60 bg-[#183f35]/95 px-3 py-1.5 text-[10px] font-semibold text-white opacity-0 shadow-lg shadow-emerald-950/15 backdrop-blur transition-all duration-200 group-hover/status:translate-y-0 group-hover/status:opacity-100 group-focus-within/status:translate-y-0 group-focus-within/status:opacity-100">
            {destination.status === "visited"
              ? "Clear visited status"
              : "Mark as visited"}
          </span>
        </div>
        <span
          aria-hidden="true"
          className="absolute bottom-4 right-4 grid h-9 w-9 translate-y-2 place-items-center rounded-full border border-white/35 bg-white/15 text-lg text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        >
          ↗
        </span>
      </div>

      <div className="flex items-center justify-between gap-3 px-5 py-4">
        <div className="min-w-0">
          <h3 className="truncate text-lg font-bold tracking-[-0.025em] text-slate-900 transition-colors duration-300 group-hover:text-[#28604e]">
            {destination.title}
          </h3>
          <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.13em] text-slate-400">
            A place to dream about
          </p>
          {destination.status === "wishlist" && (
            <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#f3d5dc] bg-[#fff1f4] px-2.5 py-1 text-[10px] font-semibold text-[#b84f68]">
              <span aria-hidden="true" className="text-xs leading-none">
                ♡
              </span>
              Want to visit
            </span>
          )}
          {destination.status === "visited" && (
            <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#d5e5d7] bg-[#eff7ef] px-2.5 py-1 text-[10px] font-semibold text-[#477657]">
              <span aria-hidden="true" className="text-[10px] leading-none">
                ✓
              </span>
              Visited
            </span>
          )}
        </div>
        <button
          type="button"
          aria-label={`Delete ${destination.title}`}
          title="Delete destination"
          onClick={onDelete}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#f3d5dc] bg-[#fff4f5] text-[#b84f68] transition-colors duration-200 hover:border-[#e9bdc8] hover:bg-[#ffe8ed] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c56b80] focus-visible:ring-offset-2"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className="h-4 w-4"
          >
            <path
              d="M4 7h16M10 11v6m4-6v6M6 7l1 13h10l1-13M9 7V4h6v3"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </article>
  );
}

export default DestinationCard;
