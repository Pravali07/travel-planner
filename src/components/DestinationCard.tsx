import type { Destination } from "../data/destinations";

type DestinationCardProps = {
  destination: Destination;
  index: number;
  updateDestinationStatus: (
    id: number,
    status: "visited" | "wishlist" | "none",
  ) => void;
};

function DestinationCard({
  destination,
  index,
  updateDestinationStatus,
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
        <button
          type="button"
          aria-label={`Mark ${destination.title} as want to visit`}
          aria-pressed={destination.status === "wishlist"}
          title="Want to visit"
          onClick={() => updateDestinationStatus(destination.id, "wishlist")}
          className={`absolute right-16 top-4 grid h-10 w-10 place-items-center rounded-full border text-xl backdrop-blur-md transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#183f35] ${
            destination.status === "wishlist"
              ? "border-[#f4c5d0] bg-[#fff0f3] text-[#c04f6a] shadow-lg shadow-rose-950/15"
              : "border-white/70 bg-[#102c25]/35 text-white hover:bg-white/95 hover:text-[#c04f6a]"
          }`}
        >
          ♡
        </button>
        <button
          type="button"
          aria-label={`Mark ${destination.title} as visited`}
          aria-pressed={destination.status === "visited"}
          title="Visited"
          onClick={() => updateDestinationStatus(destination.id, "visited")}
          className={`absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border text-lg backdrop-blur-md transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#183f35] ${
            destination.status === "visited"
              ? "border-[#f0ddb4] bg-[#fff6e5] text-[#356448] shadow-lg shadow-amber-950/15"
              : "border-white/70 bg-[#102c25]/35 text-white hover:bg-white/95 hover:text-[#356448]"
          }`}
        >
          ✓
        </button>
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
          <p
            className={`mt-1 text-[11px] font-semibold uppercase tracking-[0.13em] ${
              destination.status === "visited"
                ? "text-[#477657]"
                : destination.status === "wishlist"
                  ? "text-[#bd6378]"
                  : "text-slate-400"
            }`}
          >
            {destination.status === "visited"
              ? "✓ Visited"
              : destination.status === "wishlist"
                ? "♡ Want to visit"
                : "A place to dream about"}
          </p>
        </div>
        <span
          aria-hidden="true"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#f0f4ef] text-sm text-[#28604e] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#183f35] group-hover:text-[#f1d39e]"
        >
          ✳
        </span>
      </div>
    </article>
  );
}

export default DestinationCard;
