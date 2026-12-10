import type { DestinationFilter } from "../data/destinations";

type DestinationFiltersProps = {
  selectedFilter: DestinationFilter;
  setSelectedFilter: (filter: DestinationFilter) => void;
};
export const DestinationFilters = ({
  selectedFilter,
  setSelectedFilter,
}: DestinationFiltersProps) => {
  return (
    <div>
      <span
        className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#f3d5dc] bg-[#fff1f4] px-2.5 py-1 text-[10px] font-semibold text-[#b84f68]"
        onClick={() => setSelectedFilter("all")}
      >
        All
      </span>
      <span
        className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#f3d5dc] bg-[#fff1f4] px-2.5 py-1 text-[10px] font-semibold text-[#b84f68]"
        onClick={() => setSelectedFilter("wishlist")}
      >
        Wishlist
      </span>
      <span
        className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#f3d5dc] bg-[#fff1f4] px-2.5 py-1 text-[10px] font-semibold text-[#b84f68]"
        onClick={() => setSelectedFilter("visited")}
      >
        Visited
      </span>
      <span
        className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#f3d5dc] bg-[#fff1f4] px-2.5 py-1 text-[10px] font-semibold text-[#b84f68]"
        onClick={() => setSelectedFilter("unmarked")}
      >
        Unmarked
      </span>
    </div>
  );
};
