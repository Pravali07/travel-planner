import { Link } from "react-router-dom";
import type { Destination } from "../data/destinations";
import type { Trip } from "../types/trips";

type TripCardProps = {
  trip: Trip;
  destinations: Destination[];
  onEdit: () => void;
};

function TripCard({ trip, destinations, onEdit }: TripCardProps) {
  const tripDestinations = destinations.filter((destination) =>
    trip.destinationIds.includes(destination.id),
  );
  const coverDestination = tripDestinations[0];
  const isCompleted = trip.status === "completed";
  const visibleDestinations = tripDestinations.slice(0, 3);
  const remainingCount = tripDestinations.length - visibleDestinations.length;

  return (
    <article className="group overflow-hidden rounded-[1.4rem] border border-[#e6e9e1] bg-white shadow-[0_4px_20px_rgba(15,23,42,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-[#cbd9ce] hover:shadow-[0_18px_38px_rgba(24,63,53,0.10)]">
      <Link
        to={`/trips/${trip.id}`}
        aria-label={`View ${trip.name} trip details`}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8eae96]"
      >
        <div className="relative h-40 overflow-hidden bg-gradient-to-br from-[#e8eee5] via-[#f3ead9] to-[#dce8dd]">
          {coverDestination ? (
            <img
              src={coverDestination.imageUrl}
              alt={coverDestination.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="absolute inset-0 grid place-items-center">
              <span className="font-serif text-5xl italic text-[#a87943]/70">
                wander
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#102c25]/60 via-transparent to-black/10" />

          <span className="absolute left-4 top-4 rounded-full border border-white/35 bg-white/90 px-3 py-1.5 font-serif text-sm font-semibold text-[#183f35] shadow-sm backdrop-blur">
            {trip.year}
          </span>

          <span
            className={
              "absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-bold shadow-sm backdrop-blur " +
              (isCompleted
                ? "border-[#d5e5d7] bg-[#eff7ef]/95 text-[#477657]"
                : "border-[#f0dfbd] bg-[#fff7e8]/95 text-[#98723b]")
            }
          >
            <span
              aria-hidden="true"
              className={
                "h-1.5 w-1.5 rounded-full " +
                (isCompleted ? "bg-[#5e936c]" : "bg-[#c3954d]")
              }
            />
            {isCompleted ? "Completed" : "Upcoming"}
          </span>

          {coverDestination && (
            <p className="absolute bottom-4 left-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/85">
              {coverDestination.country}
            </p>
          )}
        </div>

        <div className="p-5 pb-3">
          <div className="min-w-0">
            <h3 className="truncate text-xl font-semibold tracking-[-0.04em] text-[#183f35]">
              {trip.name}
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              {tripDestinations.length}{" "}
              {tripDestinations.length === 1 ? "destination" : "destinations"}
            </p>
          </div>

          <div className="mt-4 flex min-h-7 flex-wrap items-center gap-1.5">
            {visibleDestinations.map((destination) => (
              <span
                key={destination.id}
                className="rounded-full bg-[#f5f6f2] px-2.5 py-1 text-[10px] font-medium text-slate-600"
              >
                {destination.title}
              </span>
            ))}
            {remainingCount > 0 && (
              <span className="rounded-full bg-[#f7f4ec] px-2.5 py-1 text-[10px] font-semibold text-[#92713e]">
                +{remainingCount} more
              </span>
            )}
            {tripDestinations.length === 0 && (
              <span className="text-[11px] italic text-slate-400">
                No destinations added yet
              </span>
            )}
          </div>
        </div>
      </Link>

      <div className="flex items-center justify-between gap-3 px-5 pb-5 pt-2">
        <Link
          to={`/trips/${trip.id}`}
          className="text-xs font-semibold text-[#52705b] transition hover:text-[#183f35]"
        >
          View trip details →
        </Link>
        <button
          type="button"
          onClick={onEdit}
          aria-label={"Edit " + trip.name}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#dce5dc] bg-[#f7faf6] px-3 py-2 text-xs font-semibold text-[#315c45] transition hover:border-[#b8cdb9] hover:bg-[#eff6ef] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9bb9a2]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className="h-3.5 w-3.5"
          >
            <path
              d="m12.9 3.8 3.3 3.3M4 16l3.2-.7L16 6.5a1.9 1.9 0 0 0-2.7-2.7l-8.8 8.8L4 16Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Edit
        </button>
      </div>
    </article>
  );
}

export default TripCard;
