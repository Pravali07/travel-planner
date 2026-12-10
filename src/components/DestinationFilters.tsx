import type { Destination, DestinationFilter } from "../data/destinations";

type DestinationFiltersProps = {
  destinations: Destination[];
  selectedFilter: DestinationFilter;
  setSelectedFilter: (filter: DestinationFilter) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
};

const filterStyles: Record<
  DestinationFilter,
  { active: string; activeCount: string }
> = {
  all: {
    active:
      "border-[#183f35] bg-[#183f35] text-white shadow-md shadow-[#183f35]/10",
    activeCount: "bg-white/15 text-white",
  },
  wishlist: {
    active: "border-[#ecc5ce] bg-[#fff0f3] text-[#b84f68] shadow-sm",
    activeCount: "bg-[#f5dce2] text-[#a94360]",
  },
  visited: {
    active: "border-[#c9dfcd] bg-[#eef7ef] text-[#477657] shadow-sm",
    activeCount: "bg-[#dcecdf] text-[#3e704d]",
  },
  unmarked: {
    active: "border-[#e8dcc5] bg-[#f7f1e6] text-[#8d7043] shadow-sm",
    activeCount: "bg-[#eee4d2] text-[#806338]",
  },
};

export const DestinationFilters = ({
  destinations,
  selectedFilter,
  setSelectedFilter,
  searchTerm,
  setSearchTerm,
}: DestinationFiltersProps) => {
  const counts: Record<DestinationFilter, number> = {
    all: destinations.length,
    wishlist: destinations.filter(
      (destination) => destination.status === "wishlist",
    ).length,
    visited: destinations.filter(
      (destination) => destination.status === "visited",
    ).length,
    unmarked: destinations.filter(
      (destination) =>
        destination.status === undefined || destination.status === "none",
    ).length,
  };

  const filters: {
    value: DestinationFilter;
    label: string;
    icon?: string;
  }[] = [
    { value: "all", label: "All" },
    { value: "wishlist", label: "Want to visit", icon: "♡" },
    { value: "visited", label: "Visited", icon: "✓" },
    { value: "unmarked", label: "Unmarked", icon: "—" },
  ];

  return (
    <section aria-label="Filter destinations" className="mb-8">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#9a8058]">
          Browse your collection
        </p>
        <p className="text-[11px] font-medium text-slate-400">
          Showing {counts[selectedFilter]} of {counts.all} destinations
        </p>
      </div>

      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Destination status"
      >
        {filters.map((filter) => {
          const isSelected = selectedFilter === filter.value;

          return (
            <button
              key={filter.value}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedFilter(filter.value)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b58a4b] focus-visible:ring-offset-2 ${
                isSelected
                  ? filterStyles[filter.value].active
                  : "border-[#e8e8df] bg-white text-slate-500 shadow-sm hover:-translate-y-0.5 hover:border-[#d5d9ce] hover:bg-[#fcfcf9] hover:text-[#315c4c]"
              }`}
            >
              {filter.icon && (
                <span aria-hidden="true" className="text-sm leading-none">
                  {filter.icon}
                </span>
              )}
              <span>{filter.label}</span>
              <span
                className={`min-w-6 rounded-full px-2 py-0.5 text-[10px] tabular-nums ${
                  isSelected
                    ? filterStyles[filter.value].activeCount
                    : "bg-[#f2f3ef] text-slate-500"
                }`}
              >
                {counts[filter.value]}
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-3 h-px w-full bg-[#e8e8df]" />
      <input
        type="text"
        placeholder="Search destinations..."
        className="mt-3 w-full rounded-xl border border-[#e8e8df] bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-[#d5d9ce] focus:border-[#6d9881] focus:ring-4 focus:ring-[#dcebe1]"
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
      />
      {searchTerm && (
        <button
          type="button"
          onClick={() => setSearchTerm("")}
          className="mt-2 text-xs font-semibold text-[#183f35] underline transition-all duration-200 hover:text-[#245a49]"
        >
          X
        </button>
      )}
    </section>
  );
};
