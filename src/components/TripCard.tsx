import type { Trip } from "../types/trips";

type TripCardProps = {
  trip: Trip;
};
function TripCard({ trip }: TripCardProps) {
  return (
    <article className="group animate-card-in overflow-hidden rounded-[1.35rem] border border-slate-200/70 bg-white shadow-[0_5px_24px_rgba(15,23,42,0.045)] transition-all duration-500 ease-out hover:-translate-y-2 hover:border-[#cbd9ce] hover:shadow-[0_24px_48px_rgba(24,63,53,0.13)]">
      <div className="relative h-52 overflow-hidden bg-[#e8ede8] sm:h-56"></div>
      <p>{trip.name}</p>
      <p>{trip.status}</p>
      <p>{trip.year}</p>
    </article>
  );
}

export default TripCard;
