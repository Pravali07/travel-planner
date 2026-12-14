import { useEffect, useState, type FormEvent } from "react";
import type { Destination } from "../data/destinations";
import type { FavouriteCollection } from "../types/collections";

type FavouriteCollectionModalProps = {
  onClose: () => void;
  destinations: Destination[];
  addCollection: (collection: Omit<FavouriteCollection, "id">) => void;
  updateCollection?: (collection: Omit<FavouriteCollection, "id">) => void;
  collection?: FavouriteCollection;
};

const fieldClassName =
  "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-[#6d9881] focus:bg-white focus:ring-4 focus:ring-[#dcebe1]";

export function FavouriteCollectionModal({
  onClose,
  destinations,
  addCollection,
  updateCollection,
  collection,
}: FavouriteCollectionModalProps) {
  const [name, setName] = useState(collection?.name ?? "");
  const [selectedDestinationIds, setSelectedDestinationIds] = useState<number[]>(
    collection?.destinationIds ?? [],
  );
  const [search, setSearch] = useState("");

  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.paddingRight = previousBodyPaddingRight;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const toggleDestination = (destinationId: number) => {
    setSelectedDestinationIds((previousIds) =>
      previousIds.includes(destinationId)
        ? previousIds.filter((id) => id !== destinationId)
        : [...previousIds, destinationId],
    );
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim()) return;

    const collectionDetails = {
      name: name.trim(),
      destinationIds: selectedDestinationIds.filter((id) =>
        destinations.some((destination) => destination.id === id),
      ),
    };

    if (collection && updateCollection) {
      updateCollection(collectionDetails);
    } else {
      addCollection(collectionDetails);
    }

    onClose();
  };

  const validSelectedCount = selectedDestinationIds.filter((id) =>
    destinations.some((destination) => destination.id === id),
  ).length;

  const filteredDestinations = destinations.filter((destination) => {
    const query = search.trim().toLowerCase();
    const isAvailable = destination.status === "wishlist" ||
      selectedDestinationIds.includes(destination.id);

    return (
      isAvailable &&
      (destination.title.toLowerCase().includes(query) ||
        destination.country.toLowerCase().includes(query))
    );
  });

  return (
    <div className="modal-backdrop fixed inset-0 z-50 grid place-items-center overflow-y-auto overscroll-contain bg-slate-950/55 p-4 backdrop-blur-md sm:p-6">
      <button
        type="button"
        aria-label="Close collection dialog"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default"
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="collection-modal-title"
        className="modal-panel relative z-10 my-auto max-h-[calc(100dvh-2rem)] w-full max-w-xl overflow-y-auto overscroll-contain rounded-[1.75rem] border border-white/70 bg-white shadow-[0_30px_100px_rgba(7,25,20,0.32)]"
      >
        <div className="relative overflow-hidden bg-gradient-to-br from-[#fbf6ec] via-[#f5ecd9] to-[#eadfc9] px-6 pb-7 pt-6 text-[#183f35] sm:px-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-20 h-48 w-48 rounded-full bg-[#d4ae70]/25 blur-3xl"
          />
          <div className="relative flex items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#b69a68]/30 bg-white/55 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-[#8a6a39]">
                <span className="text-xs">♡</span>
                Your saved places
              </span>
              <h2
                id="collection-modal-title"
                className="mt-4 text-2xl font-semibold tracking-tight text-[#183f35]"
              >
                {collection ? "Edit collection" : "Create a collection"}
              </h2>
              <p className="mt-2 max-w-sm text-sm leading-6 text-[#587166]">
                Give your favourite places a little home of their own.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#183f35]/15 bg-white/60 text-[#47665a] transition hover:rotate-90 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b58a4b]"
            >
              ×
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 px-6 py-6 sm:px-8">
          <div className="space-y-1.5">
            <label
              htmlFor="collection-name"
              className="block text-xs font-bold tracking-wide text-slate-700"
            >
              Collection name
            </label>
            <input
              id="collection-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Beach escapes"
              required
              className={fieldClassName}
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-xs font-bold tracking-wide text-slate-700">
                  Add your favourites
                </h3>
                <p className="mt-1 text-[11px] text-slate-400">
                  Choose hearted destinations for this collection.
                </p>
              </div>
              <span className="rounded-full bg-[#f7f4ec] px-3 py-1.5 text-[10px] font-bold text-[#92713e]">
                {validSelectedCount} selected
              </span>
            </div>

            <input
              type="search"
              aria-label="Search favourite destinations"
              placeholder="Search favourites..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className={fieldClassName}
            />

            <div className="grid max-h-60 grid-cols-1 gap-2 overflow-y-auto rounded-2xl border border-slate-100 bg-slate-50/60 p-2 sm:grid-cols-2">
              {filteredDestinations.map((destination) => {
                const isSelected = selectedDestinationIds.includes(destination.id);

                return (
                  <button
                    key={destination.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleDestination(destination.id)}
                    className={
                      "flex items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition " +
                      (isSelected
                        ? "border-[#b8cdb9] bg-[#eff6ef]"
                        : "border-transparent bg-white hover:border-slate-200")
                    }
                  >
                    <img
                      src={destination.imageUrl}
                      alt=""
                      className="h-10 w-10 shrink-0 rounded-lg object-cover"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-xs font-semibold text-slate-800">
                        {destination.title}
                      </span>
                      <span className="mt-0.5 block truncate text-[10px] text-slate-400">
                        {destination.country}
                      </span>
                    </span>
                    <span
                      className={
                        "grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[11px] " +
                        (isSelected
                          ? "border-[#315c45] bg-[#315c45] text-white"
                          : "border-slate-300 bg-white text-transparent")
                      }
                    >
                      ✓
                    </span>
                  </button>
                );
              })}

              {filteredDestinations.length === 0 && (
                <p className="col-span-full px-3 py-6 text-center text-xs leading-5 text-slate-400">
                  No favourites found. Heart destinations on the Discover page
                  and they'll appear here.
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!name.trim()}
              className="rounded-full bg-[#183f35] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-950/15 transition hover:-translate-y-0.5 hover:bg-[#245a49] disabled:cursor-not-allowed disabled:opacity-45"
            >
              {collection ? "Save collection" : "Create collection"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
