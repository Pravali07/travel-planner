import type { Trip } from "../types/trips";

type TripCardProps = {
  trip: Trip;
};

function TripCard({ trip }: TripCardProps) {
  const isCompleted = trip.status === "completed";

  return (
    <article className="group relative isolate overflow-hidden rounded-[1.5rem] border border-[#e6e9e1] bg-white p-5 shadow-[0_5px_24px_rgba(15,23,42,0.045)] transition-all duration-300 hover:-translate-y-1 hover:border-[#cbd9ce] hover:shadow-[0_20px_42px_rgba(24,63,53,0.11)] sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-16 -z-10 h-44 w-44 rounded-full bg-[#f1e5cf]/65 blur-2xl transition-colors duration-300 group-hover:bg-[#e6efdf]"
      />

      <div className="flex items-start justify-between gap-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#f7f4ec] px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#92713e]">
          <span aria-hidden="true" className="text-xs">✳</span>
          Travel collection
        </span>

        <span
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-bold ${
            isCompleted
              ? "border border-[#d5e5d7] bg-[#eff7ef] text-[#477657]"
              : "border border-[#f0dfbd] bg-[#fff7e8] text-[#98723b]"
          }`}
        >
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${
              isCompleted ? "bg-[#5e936c]" : "bg-[#c3954d]"
            }`}
          />
          {isCompleted ? "Completed" : "Planned"}
        </span>
      </div>

      <div className="mt-7">
        <p className="font-serif text-4xl font-normal tracking-[-0.04em] text-[#a87943]">
          {trip.year}
        </p>
        <h3 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-[#183f35] transition-colors group-hover:text-[#28604e]">
          {trip.name}
        </h3>
      </div>

      <div className="my-5 h-px bg-[#edf0e9]" />

      <div className="flex items-center justify-between gap-3">
        <p className="text-xs leading-5 text-slate-500">
          {isCompleted
            ? "A chapter in your travel story."
            : "A new adventure to look forward to."}
        </p>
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

export default TripCard;
