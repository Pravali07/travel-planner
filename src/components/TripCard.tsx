import { Link } from "react-router-dom";
import type { Destination } from "../data/destinations";
import type { Trip } from "../types/trips";

type TripCardProps = {
  trip: Trip;
  destinations: Destination[];
  onEdit: () => void;
  onDelete: () => void;
};

function TripCard({ trip, destinations, onEdit, onDelete }: TripCardProps) {
  const tripDestinations = destinations.filter((destination) =>
    trip.destinationIds.includes(destination.id),
  );
  const coverDestination = tripDestinations[0];
  const isCompleted = trip.status === "completed";
  const visibleDestinations = tripDestinations.slice(0, 2);
  const remainingCount = tripDestinations.length - visibleDestinations.length;

  return (
    <article className="group overflow-hidden rounded-[1.25rem] border border-[#e6e9e1] bg-white shadow-[0_3px_16px_rgba(15,23,42,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#cbd9ce] hover:shadow-[0_14px_28px_rgba(24,63,53,0.09)]">
      <Link
        to={`/trips/${trip.id}`}
        aria-label={`View ${trip.name} trip details`}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8eae96]"
      >
        <div className="relative h-32 overflow-hidden bg-gradient-to-br from-[#e8eee5] via-[#f3ead9] to-[#dce8dd] sm:h-36">
          {coverDestination ? (
            <img
              src={coverDestination.imageUrl}
              alt={coverDestination.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="absolute inset-0 grid place-items-center">
              <span className="font-serif text-4xl italic text-[#a87943]/70">
                wander
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#102c25]/55 via-transparent to-black/10" />

          <span className="absolute left-3 top-3 rounded-full border border-white/35 bg-white/90 px-2.5 py-1 font-serif text-xs font-semibold text-[#183f35] shadow-sm backdrop-blur">
            {trip.year}
          </span>

          <span
            className={
              "absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9px] font-bold shadow-sm backdrop-blur " +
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
            <p className="absolute bottom-3 left-3 text-[9px] font-semibold uppercase tracking-[0.14em] text-white/85">
              {coverDestination.country}
            </p>
          )}
        </div>

        <div className="px-4 pb-3 pt-3.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="truncate text-base font-semibold tracking-[-0.035em] text-[#183f35]">
              {trip.name}
            </h3>
            <span className="shrink-0 text-[10px] font-medium text-slate-400">
              {tripDestinations.length}{" "}
              {tripDestinations.length === 1 ? "place" : "places"}
            </span>
          </div>

          <div className="mt-2.5 flex min-h-6 flex-wrap items-center gap-1.5">
            {visibleDestinations.map((destination) => (
              <span
                key={destination.id}
                className="max-w-full truncate rounded-full bg-[#f5f6f2] px-2.5 py-1 text-[9px] font-medium text-slate-600"
              >
                {destination.title}
              </span>
            ))}
            {remainingCount > 0 && (
              <span className="rounded-full bg-[#f7f4ec] px-2.5 py-1 text-[9px] font-semibold text-[#92713e]">
                +{remainingCount}
              </span>
            )}
            {tripDestinations.length === 0 && (
              <span className="text-[10px] italic text-slate-400">
                No destinations yet
              </span>
            )}
          </div>
        </div>
      </Link>

      <div className="flex items-center justify-between border-t border-[#f0f1ec] px-4 py-2.5">
        <Link
          to={`/trips/${trip.id}`}
          className="text-[11px] font-semibold text-[#52705b] transition hover:text-[#183f35]"
        >
          View trip →
        </Link>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onEdit}
            aria-label={`Edit ${trip.name}`}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-semibold text-[#52705b] transition hover:bg-[#f1f6f0] hover:text-[#183f35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9bb9a2]"
          >
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5">
              <path d="m12.9 3.8 3.3 3.3M4 16l3.2-.7L16 6.5a1.9 1.9 0 0 0-2.7-2.7l-8.8 8.8L4 16Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Edit
          </button>
          <button
            type="button"
            onClick={onDelete}
            aria-label={`Delete ${trip.name} trip`}
            title="Delete trip"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[#b68a8a] transition hover:bg-[#fff1f1] hover:text-[#a34d4d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c56b80]"
          >
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
              <path d="M4.5 6h11M8 6V4.5h4V6m2.5 0-.6 9.1a1 1 0 0 1-1 .9H7.1a1 1 0 0 1-1-.9L5.5 6m3 2.5v4.5m3-4.5v4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}

export default TripCard;
