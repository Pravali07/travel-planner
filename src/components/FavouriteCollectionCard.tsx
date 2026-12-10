import type { Destination } from "../data/destinations";
import type { FavouriteCollection } from "../types/collections";

type FavouriteCollectionCardProps = {
  collection: FavouriteCollection;
  destinations: Destination[];
  onEdit: () => void;
  onDelete: () => void;
};

function FavouriteCollectionCard({
  collection,
  destinations,
  onEdit,
  onDelete,
}: FavouriteCollectionCardProps) {
  const collectionDestinations = destinations.filter((destination) =>
    collection.destinationIds.includes(destination.id),
  );
  const previewDestinations = collectionDestinations.slice(0, 3);

  return (
    <article className="group overflow-hidden rounded-[1.35rem] border border-[#e6e9e1] bg-white p-4 shadow-[0_4px_20px_rgba(15,23,42,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#cbd9ce] hover:shadow-[0_18px_38px_rgba(24,63,53,0.09)]">
      <div className="grid h-28 grid-cols-3 gap-1.5 overflow-hidden rounded-xl bg-[#f4f5ef]">
        {previewDestinations.length > 0 ? (
          previewDestinations.map((destination) => (
            <img
              key={destination.id}
              src={destination.imageUrl}
              alt={destination.title}
              loading="lazy"
              className="h-full min-w-0 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ))
        ) : (
          <div className="col-span-3 grid place-items-center text-3xl text-[#b58a4b]">
            ♡
          </div>
        )}
        {previewDestinations.length > 0 &&
          previewDestinations.length < 3 &&
          Array.from({ length: 3 - previewDestinations.length }).map((_, index) => (
            <div
              key={index}
              className="grid place-items-center bg-[#f4f5ef] text-xl text-[#b58a4b]/70"
            >
              ✦
            </div>
          ))}
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold tracking-[-0.03em] text-[#183f35]">
            {collection.name}
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            {collectionDestinations.length}{" "}
            {collectionDestinations.length === 1 ? "place" : "places"}
          </p>
        </div>
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#fbf4f1] text-base text-[#bd7180]">
          ♡
        </span>
      </div>

      <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3">
        <button
          type="button"
          onClick={onEdit}
          className="flex-1 rounded-full bg-[#f1f6f0] px-3 py-2 text-xs font-semibold text-[#315c45] transition hover:bg-[#e6f0e4]"
        >
          Edit collection
        </button>
        <button
          type="button"
          onClick={onDelete}
          aria-label={"Delete " + collection.name}
          className="grid h-8 w-8 place-items-center rounded-full border border-slate-200 text-slate-400 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
            <path
              d="M4.5 6h11M8 6V4.5h4V6m2.5 0-.6 9.1a1 1 0 0 1-1 .9H7.1a1 1 0 0 1-1-.9L5.5 6m3 2.5v4.5m3-4.5v4.5"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </article>
  );
}

export default FavouriteCollectionCard;
