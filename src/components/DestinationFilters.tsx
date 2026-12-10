import type {
  Destination,
  DestinationFilter,
  DestinationSort,
} from "../data/destinations";

type DestinationFiltersProps = {
  destinations: Destination[];
  selectedFilter: DestinationFilter;
  setSelectedFilter: (filter: DestinationFilter) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedSort: DestinationSort;
  setSelectedSort: (sort: DestinationSort) => void;
  onClearFilters: () => void;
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
  selectedSort,
  setSelectedSort,
  onClearFilters,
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
    <section aria-label="Filter destinations" className="mb-8 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#9a8058]">
            Browse your collection
          </p>
          {(selectedFilter !== "all" || searchTerm.trim() !== "") && (
            <button
              type="button"
              onClick={onClearFilters}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e8dfcf] bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#8d7043] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d6c5a5] hover:bg-[#faf6ed] hover:text-[#6f542f] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b58a4b] focus-visible:ring-offset-2"
            >
              Clear all
              <span aria-hidden="true" className="text-sm leading-none">
                ×
              </span>
            </button>
          )}
        </div>
        <p className="text-[11px] font-medium text-slate-400">
          Showing {counts[selectedFilter]} of {counts.all} destinations
        </p>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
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

        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_12rem] lg:max-w-[34rem]">
          <div className="relative min-w-0">
            <label htmlFor="destination-search" className="sr-only">
              Search destinations by city or country
            </label>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#9a9f94]"
            >
              <circle
                cx="10.8"
                cy="10.8"
                r="6.8"
                stroke="currentColor"
                strokeWidth="1.7"
              />
              <path
                d="m16 16 4.2 4.2"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>

            <input
              id="destination-search"
              type="text"
              placeholder="Search by city or country..."
              autoComplete="off"
              className="h-11 w-full rounded-full border border-[#e7e7de] bg-white/90 pl-11 pr-11 text-sm text-[#263d33] shadow-sm shadow-slate-900/[0.025] outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-[#d5d9ce] hover:bg-white focus:border-[#91aa96] focus:bg-white focus:ring-4 focus:ring-[#dcebe1]/80"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />

            {searchTerm && (
              <button
                type="button"
                aria-label="Clear search"
                title="Clear search"
                onClick={() => setSearchTerm("")}
                className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-slate-400 transition-all duration-200 hover:bg-[#f2f3ef] hover:text-[#315c4c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#91aa96]"
              >
                <span aria-hidden="true" className="text-lg leading-none">
                  ×
                </span>
              </button>
            )}
          </div>

          <div className="relative min-w-0">
            <label htmlFor="destination-sort" className="sr-only">
              Sort destinations
            </label>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="pointer-events-none absolute left-4 top-1/2 h-[17px] w-[17px] -translate-y-1/2 text-[#9a9f94]"
            >
              <path
                d="M8 4v16m0 0-3.5-3.5M8 20l3.5-3.5M16 20V4m0 0 3.5 3.5M16 4l-3.5 3.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <select
              id="destination-sort"
              value={selectedSort}
              onChange={(event) =>
                setSelectedSort(event.target.value as DestinationSort)
              }
              className="h-11 w-full appearance-none rounded-full border border-[#e7e7de] bg-white/90 pl-10 pr-10 text-sm font-medium text-[#315c4c] shadow-sm shadow-slate-900/[0.025] outline-none transition-all duration-200 hover:border-[#d5d9ce] hover:bg-white focus:border-[#91aa96] focus:ring-4 focus:ring-[#dcebe1]/80"
            >
              <option value="default">Default order</option>
              <option value="az">Name: A to Z</option>
              <option value="za">Name: Z to A</option>
            </select>
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#849087]"
            >
              <path
                d="m5 7.5 5 5 5-5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="h-px w-full bg-gradient-to-r from-[#e5dfd1] via-[#e8e8df] to-transparent" />
    </section>
  );
};
