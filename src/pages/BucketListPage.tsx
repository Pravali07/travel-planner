import { useState } from "react";
import type { Trip } from "../types/trips";
import type { FavouriteCollection } from "../types/collections";
import BrandLogo from "../components/BrandLogo";
import { AddTripModal } from "../components/AddTripModal";
import { FavouriteCollectionModal } from "../components/FavouriteCollectionModal";
import FavouriteCollectionCard from "../components/FavouriteCollectionCard";
import TripCard from "../components/TripCard";
import { useFavouriteCollectionsContext } from "../context/FavouriteCollectionContext";
import { useDestinationContext } from "../context/DestinationContext";
import { useTripsContext } from "../context/TripContext";

function groupTripsByYear(trips: Trip[]) {
  const groupedTrips = trips.reduce<Record<number, Trip[]>>((groups, trip) => {
    if (!groups[trip.year]) groups[trip.year] = [];
    groups[trip.year].push(trip);
    return groups;
  }, {});

  return Object.entries(groupedTrips).sort(
    ([firstYear], [secondYear]) => Number(secondYear) - Number(firstYear),
  );
}

function BucketListPage() {
  const { destinations, addDestination } = useDestinationContext();
  const { trips, addTrip, updateTrip } = useTripsContext();
  const {
    collections,
    addCollection,
    updateCollection,
    deleteCollection,
  } = useFavouriteCollectionsContext();

  const [isTripModalOpen, setIsTripModalOpen] = useState(false);
  const [editingTrip, setEditingTrip] = useState<Trip | null>(null);
  const [isCollectionModalOpen, setIsCollectionModalOpen] = useState(false);
  const [editingCollection, setEditingCollection] =
    useState<FavouriteCollection | null>(null);
  const [showAllCompletedTrips, setShowAllCompletedTrips] = useState(false);
  const [showAllUpcomingTrips, setShowAllUpcomingTrips] = useState(false);

  const completedTrips = trips.filter((trip) => trip.status === "completed");
  const upcomingTrips = trips.filter((trip) => trip.status === "planned");
  const favouriteDestinations = destinations.filter(
    (destination) => destination.status === "wishlist",
  );

  const openCreateTrip = () => {
    setEditingTrip(null);
    setIsTripModalOpen(true);
  };

  const openEditTrip = (trip: Trip) => {
    setEditingTrip(trip);
    setIsTripModalOpen(true);
  };

  const openCreateCollection = () => {
    setEditingCollection(null);
    setIsCollectionModalOpen(true);
  };

  const openEditCollection = (collection: FavouriteCollection) => {
    setEditingCollection(collection);
    setIsCollectionModalOpen(true);
  };

  const renderTripSection = (
    title: string,
    description: string,
    items: Trip[],
    isExpanded: boolean,
    onToggleExpanded: () => void,
  ) => {
    const orderedTrips = groupTripsByYear(items).flatMap(
      ([, yearTrips]) => yearTrips,
    );
    const visibleTrips = isExpanded ? orderedTrips : orderedTrips.slice(0, 3);
    const isCompletedSection = title === "Completed trips";
    const sectionTone = isCompletedSection
      ? "border-[#dce8dc] bg-[#eef5ed]"
      : "border-[#efe3cf] bg-[#fbf5e9]";
    const dividerTone = isCompletedSection ? "bg-[#d9e5d8]" : "bg-[#eee2cd]";

    return (
      <section
        className={`mt-10 rounded-[1.75rem] border p-5 sm:p-7 ${sectionTone}`}
      >
        <div className="mb-5 flex flex-col gap-2 border-b border-[#e8ebe4] pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="font-serif text-2xl font-semibold tracking-[-0.04em] text-[#183f35]">
                {title}
              </h2>
              <span className="rounded-full bg-[#edf3e9] px-2.5 py-1 text-[10px] font-bold text-[#52705b]">
                {items.length}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-400">{description}</p>
          </div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8a7659]">
            {items.length === 1 ? "1 trip" : `${items.length} trips`}
          </span>
        </div>

        {items.length > 0 ? (
          <>
            <div className="space-y-7">
              {groupTripsByYear(visibleTrips).map(([year, yearTrips]) => (
                <div key={year}>
                  <div className="mb-3 flex items-center gap-3">
                    <span className="font-serif text-lg font-semibold text-[#a87943]">
                      {year}
                    </span>
                    <span className={`h-px flex-1 ${dividerTone}`} />
                  </div>
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
                    {yearTrips.map((trip) => (
                      <TripCard
                        key={trip.id}
                        trip={trip}
                        destinations={destinations}
                        onEdit={() => openEditTrip(trip)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {items.length > 3 && (
              <div className="mt-4 flex justify-center border-t border-black/5 pt-4">
                <button
                  type="button"
                  onClick={onToggleExpanded}
                  aria-expanded={isExpanded}
                  className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/75 px-4 py-2 text-xs font-semibold text-[#52705b] shadow-sm transition hover:border-[#cbd9ce] hover:bg-white hover:text-[#183f35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9bb9a2]"
                >
                  {isExpanded
                    ? "Show fewer trips"
                    : `Show all ${items.length} trips`}
                  <span aria-hidden="true">{isExpanded ? "↑" : "↓"}</span>
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#dce3d9] bg-white/70 px-5 py-8 text-center">
            <p className="text-sm font-medium text-[#315c45]">
              {title === "Completed trips"
                ? "Your travelled stories will appear here."
                : "No upcoming trips yet."}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              {title === "Completed trips"
                ? "Edit a trip and mark it as completed when you've been there."
                : "Add a trip and choose Planning to start looking forward to it."}
            </p>
          </div>
        )}
      </section>
    );
  };

  return (
    <main className="min-h-screen bg-[#f7f8f5] text-slate-900">
      <div className="mx-auto max-w-[1280px] px-4 pb-16 pt-5 sm:px-6 lg:px-10">
        <header className="border-b border-[#e8ebe4] pb-5">
          <BrandLogo />
        </header>

        <section className="pt-8 sm:pt-10">
          <div className="relative isolate overflow-hidden rounded-[1.75rem] border border-[#eadbc4] bg-[#f7efe3] px-6 py-7 sm:px-9 sm:py-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-24 -z-10 h-64 w-64 rounded-full bg-[#d5b77f]/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 right-1/3 -z-10 h-48 w-48 rounded-full bg-white/60 blur-3xl"
            />

            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#e7d7bd] bg-white/75 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#52705b]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#a87943]" />
                  Your journey, your way
                </span>
                <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight tracking-[-0.055em] text-[#183f35] sm:text-4xl">
                  Your travel story
                </h1>
                <p className="mt-2 max-w-xl text-sm leading-6 text-[#61776a]">
                  Past adventures, upcoming plans and little collections of
                  places you can't stop dreaming about.
                </p>
              </div>

              <button
                type="button"
                onClick={openCreateTrip}
                className="group inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-[#183f35] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#183f35]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#245a49] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d9b779] focus-visible:ring-offset-2 lg:self-center"
              >
                <span className="grid h-5 w-5 place-items-center rounded-full bg-white/15 text-base leading-none transition-transform group-hover:rotate-90">
                  +
                </span>
                Create a trip
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 xl:grid-cols-4">
            {[
              {
                label: "Completed trips",
                value: completedTrips.length,
                icon: "✓",
                tone: "bg-[#edf6ee] text-[#477657]",
              },
              {
                label: "Upcoming trips",
                value: upcomingTrips.length,
                icon: "↗",
                tone: "bg-[#fff6e8] text-[#98723b]",
              },
              {
                label: "Favourite places",
                value: favouriteDestinations.length,
                icon: "♡",
                tone: "bg-[#fff1f4] text-[#b84f68]",
              },
              {
                label: "Collections",
                value: collections.length,
                icon: "▤",
                tone: "bg-[#f1f3ed] text-[#52705b]",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex min-w-0 items-center gap-3 rounded-xl border border-[#e8ebe4] bg-white px-3.5 py-3.5 shadow-[0_3px_14px_rgba(15,23,42,0.025)] sm:px-4"
              >
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl text-base font-semibold ${stat.tone}`}
                >
                  {stat.icon}
                </span>
                <div className="min-w-0">
                  <p className="text-lg font-semibold leading-none tracking-tight text-[#183f35]">
                    {stat.value}
                  </p>
                  <p className="mt-1 truncate text-[10px] font-medium text-slate-400 sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {renderTripSection(
          "Completed trips",
          "The places that have become part of your story.",
          completedTrips,
          showAllCompletedTrips,
          () => setShowAllCompletedTrips((expanded) => !expanded),
        )}

        {renderTripSection(
          "Upcoming trips",
          "The adventures you have something to look forward to.",
          upcomingTrips,
          showAllUpcomingTrips,
          () => setShowAllUpcomingTrips((expanded) => !expanded),
        )}

        <section className="mt-14">
          <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#a17b43]">
                Little lists, big dreams
              </p>
              <h2 className="font-serif text-2xl font-semibold tracking-[-0.04em] text-[#183f35]">
                Your collections
              </h2>
              <p className="mt-1 text-xs leading-5 text-slate-400">
                Group your hearted places into collections like Beach escapes or
                Europe someday.
              </p>
            </div>

            <button
              type="button"
              onClick={openCreateCollection}
              className="inline-flex items-center justify-center gap-2 self-start rounded-full border border-[#cbd9ce] bg-white px-4 py-2.5 text-xs font-semibold text-[#315c45] transition hover:border-[#9bb9a2] hover:bg-[#f1f6f0] sm:self-auto"
            >
              <span aria-hidden="true">+</span>
              Create collection
            </button>
          </div>

          <div className="mb-4 flex items-center justify-between gap-3 rounded-xl bg-[#f2f4ee] px-4 py-3">
            <div>
              <p className="text-xs font-semibold text-[#315c45]">
                Your favourites
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                {favouriteDestinations.length} hearted{" "}
                {favouriteDestinations.length === 1 ? "place" : "places"} ready
                to organise.
              </p>
            </div>
            <span className="text-xl text-[#bd7180]">♡</span>
          </div>

          {collections.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {collections.map((collection) => (
                <FavouriteCollectionCard
                  key={collection.id}
                  collection={collection}
                  destinations={destinations}
                  onEdit={() => openEditCollection(collection)}
                  onDelete={() => deleteCollection(collection.id)}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-[1.5rem] border border-dashed border-[#d6dfd5] bg-white/75 px-6 py-10 text-center">
              <span className="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-[#fbf0f1] text-xl text-[#bd7180]">
                ♡
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-[#183f35]">
                Make room for your favourites
              </h3>
              <p className="mx-auto mt-1 max-w-md text-xs leading-5 text-slate-400">
                Create a collection and group your favourite destinations into
                little lists of their own.
              </p>
              <button
                type="button"
                onClick={openCreateCollection}
                className="mt-5 rounded-full bg-[#183f35] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#245a49]"
              >
                Create your first collection
              </button>
            </div>
          )}
        </section>

        {isTripModalOpen && (
          <AddTripModal
            key={editingTrip ? "edit-trip-" + editingTrip.id : "create-trip"}
            onClose={() => setIsTripModalOpen(false)}
            destinations={destinations}
            addTrip={addTrip}
            updateTrip={
              editingTrip
                ? (tripDetails) => updateTrip(editingTrip.id, tripDetails)
                : undefined
            }
            addDestination={addDestination}
            trip={editingTrip ?? undefined}
          />
        )}

        {isCollectionModalOpen && (
          <FavouriteCollectionModal
            key={
              editingCollection
                ? "edit-collection-" + editingCollection.id
                : "create-collection"
            }
            onClose={() => setIsCollectionModalOpen(false)}
            destinations={destinations}
            addCollection={addCollection}
            updateCollection={
              editingCollection
                ? (collectionDetails) =>
                    updateCollection(editingCollection.id, collectionDetails)
                : undefined
            }
            collection={editingCollection ?? undefined}
          />
        )}

        <footer className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-slate-200/80 pt-6 text-center sm:flex-row sm:text-left">
          <p className="font-serif text-lg font-semibold tracking-[-0.06em] text-[#183f35]">
            wander
            <span className="font-normal italic text-[#a87943]">list</span>
            <span className="ml-2 font-sans text-[10px] font-normal tracking-normal text-slate-400">
              © 2026
            </span>
          </p>
          <p className="text-xs text-slate-400">
            For all the places you've been dreaming about.
          </p>
        </footer>
      </div>
    </main>
  );
}

export default BucketListPage;
