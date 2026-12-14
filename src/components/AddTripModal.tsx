import { useEffect, useState, type FormEvent } from "react";
import type { Destination } from "../data/destinations";
import type { Trip, TripStatus } from "../types/trips";

type AddTripModalProps = {
  onClose: () => void;
  destinations: Destination[];
  addTrip: (trip: Omit<Trip, "id">) => void;
  updateTrip?: (trip: Omit<Trip, "id">) => void;
  addDestination: (destination: Omit<Destination, "id">) => void;
  trip?: Trip;
};

const inputClassName =
  "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-[#6d9881] focus:bg-white focus:ring-4 focus:ring-[#dcebe1]";

export const AddTripModal = ({
  onClose,
  destinations,
  addTrip,
  updateTrip,
  addDestination,
  trip,
}: AddTripModalProps) => {
  const [tripName, setTripName] = useState(trip?.name ?? "");
  const [year, setYear] = useState(
    String(trip?.year ?? new Date().getFullYear()),
  );
  const [startDate, setStartDate] = useState(trip?.startDate ?? "");
  const [endDate, setEndDate] = useState(trip?.endDate ?? "");
  const [status, setStatus] = useState<TripStatus>(
    trip?.status ?? "planned",
  );
  const [selectedDestinationIds, setSelectedDestinationIds] = useState<
    number[]
  >(trip?.destinationIds ?? []);
  const [destinationSearch, setDestinationSearch] = useState("");
  const [showNewDestination, setShowNewDestination] = useState(false);
  const [newDestinationName, setNewDestinationName] = useState("");
  const [newDestinationCountry, setNewDestinationCountry] = useState("");
  const [newDestinationImage, setNewDestinationImage] = useState("");
  const [destinationMessage, setDestinationMessage] = useState("");

  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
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

  const handleAddDestination = () => {
    const title = newDestinationName.trim();
    const country = newDestinationCountry.trim();
    const imageUrl = newDestinationImage.trim();

    if (!title || !country || !imageUrl) {
      setDestinationMessage("Please fill in all three destination fields.");
      return;
    }

    const existingDestination = destinations.find(
      (destination) =>
        destination.title.trim().toLowerCase() === title.toLowerCase() &&
        destination.country.trim().toLowerCase() === country.toLowerCase(),
    );

    let destinationId: number;

    if (existingDestination) {
      destinationId = existingDestination.id;
    } else {
      destinationId =
        Math.max(0, ...destinations.map((destination) => destination.id)) + 1;

      addDestination({
        title,
        country,
        imageUrl,
        status: "none",
      });
    }

    setSelectedDestinationIds((previousIds) =>
      previousIds.includes(destinationId)
        ? previousIds
        : [...previousIds, destinationId],
    );
    setNewDestinationName("");
    setNewDestinationCountry("");
    setNewDestinationImage("");
    setDestinationMessage(
      existingDestination
        ? "This destination already exists, so we've selected it."
        : "Destination added and selected for this trip.",
    );
    setShowNewDestination(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsedYear = Number(year);

    if (!tripName.trim() || !Number.isInteger(parsedYear) || parsedYear < 1900) {
      return;
    }

    if (selectedDestinationIds.length === 0) return;
    if (Boolean(startDate) !== Boolean(endDate)) return;
    if (startDate && endDate && endDate < startDate) return;

    const effectiveYear = startDate ? Number(startDate.slice(0, 4)) : parsedYear;
    const tripDetails: Omit<Trip, "id"> = {
      name: tripName.trim(),
      year: effectiveYear,
      status,
      destinationIds: selectedDestinationIds,
      startDate: startDate || undefined,
      endDate: endDate || undefined,
      // Preserve the itinerary and budget when basic trip details are edited.
      itineraryText: trip?.itineraryText ?? "",
      itineraryDays: trip?.itineraryDays,
      budget: trip?.budget,
    };

    if (trip && updateTrip) {
      updateTrip(tripDetails);
    } else {
      addTrip(tripDetails);
    }

    onClose();
  };

  const filteredDestinations = destinations.filter((destination) => {
    const search = destinationSearch.trim().toLowerCase();
    return (
      destination.title.toLowerCase().includes(search) ||
      destination.country.toLowerCase().includes(search)
    );
  });

  return (
    <div className="modal-backdrop fixed inset-0 z-50 grid place-items-center overflow-y-auto overscroll-contain bg-slate-950/55 p-4 backdrop-blur-md sm:p-6">
      <button
        type="button"
        aria-label="Close trip dialog"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default"
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="trip-modal-title"
        className="modal-panel relative z-10 my-auto max-h-[calc(100dvh-2rem)] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-[1.75rem] border border-white/70 bg-white shadow-[0_30px_100px_rgba(7,25,20,0.32)] sm:max-h-[calc(100dvh-3rem)]"
      >
        <div className="relative overflow-hidden bg-gradient-to-br from-[#fbf6ec] via-[#f5ecd9] to-[#eadfc9] px-6 pb-7 pt-6 text-[#183f35] sm:px-8 sm:pb-8 sm:pt-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-20 h-56 w-56 rounded-full bg-[#d4ae70]/25 blur-3xl"
          />
          <div className="relative flex items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#b69a68]/30 bg-white/55 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-[#8a6a39] backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-[#b58a4b]" />
                Your travel story
              </span>
              <h2
                id="trip-modal-title"
                className="mt-4 text-2xl font-semibold tracking-tight text-[#183f35] sm:text-3xl"
              >
                {trip ? "Edit your trip" : "Create a trip"}
              </h2>
              <p className="mt-2 max-w-md text-sm leading-6 text-[#587166]">
                {trip
                  ? "Update the details and places in this collection."
                  : "Give this adventure a name, choose a year and add all the places you want to explore."}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#183f35]/15 bg-white/60 text-[#47665a] transition-all duration-300 hover:rotate-90 hover:border-[#183f35]/30 hover:bg-white hover:text-[#183f35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b58a4b]"
            >
              <span aria-hidden="true" className="text-lg leading-none">×</span>
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 px-6 py-6 sm:px-8 sm:py-8">
          <div className="grid gap-5 sm:grid-cols-[1.4fr_0.8fr]">
            <div className="space-y-1.5">
              <label htmlFor="trip-name" className="block text-xs font-bold tracking-wide text-slate-700">
                Trip name
              </label>
              <input
                id="trip-name"
                type="text"
                placeholder="e.g. Vietnam getaway"
                value={tripName}
                onChange={(event) => setTripName(event.target.value)}
                required
                className={inputClassName}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="trip-year" className="block text-xs font-bold tracking-wide text-slate-700">
                Travel year
              </label>
              <input
                id="trip-year"
                type="number"
                min="1900"
                max="2200"
                placeholder="e.g. 2027"
                value={year}
                onChange={(event) => setYear(event.target.value)}
                required
                className={inputClassName}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="trip-start-date" className="block text-xs font-bold tracking-wide text-slate-700">
                Start date <span className="font-normal text-slate-400">(optional)</span>
              </label>
              <input
                id="trip-start-date"
                type="date"
                value={startDate}
                onChange={(event) => {
                  setStartDate(event.target.value);
                  if (event.target.value) setYear(event.target.value.slice(0, 4));
                }}
                max={endDate || undefined}
                required={Boolean(endDate)}
                className={inputClassName}
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="trip-end-date" className="block text-xs font-bold tracking-wide text-slate-700">
                End date <span className="font-normal text-slate-400">(optional)</span>
              </label>
              <input
                id="trip-end-date"
                type="date"
                value={endDate}
                min={startDate || undefined}
                required={Boolean(startDate)}
                onChange={(event) => setEndDate(event.target.value)}
                className={inputClassName}
              />
            </div>
            <p className="text-[11px] leading-5 text-slate-400 sm:col-span-2">
              Add your travel dates to generate a day-by-day AI itinerary.
            </p>
          </div>

          <fieldset className="space-y-2">
            <legend className="block text-xs font-bold tracking-wide text-slate-700">
              Trip status
            </legend>
            <div className="grid grid-cols-2 gap-3">
              {(["planned", "completed"] as const).map((tripStatus) => {
                const isSelected = status === tripStatus;
                return (
                  <button
                    key={tripStatus}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setStatus(tripStatus)}
                    className={
                      "rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all " +
                      (isSelected
                        ? "border-[#9bb9a2] bg-[#eff6ef] text-[#245a49] shadow-sm"
                        : "border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:bg-slate-50")
                    }
                  >
                    <span className="block">
                      {tripStatus === "planned" ? "Planning" : "Completed"}
                    </span>
                    <span className="mt-1 block text-[11px] font-normal opacity-75">
                      {tripStatus === "planned"
                        ? "A trip you're looking forward to"
                        : "A journey you've already taken"}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <section className="space-y-3">
            <div className="flex items-end justify-between gap-3">
              <div>
                <h3 className="text-xs font-bold tracking-wide text-slate-700">
                  Destinations in this trip
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Select as many cities or places as you need.
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-[#f7f4ec] px-3 py-1.5 text-[10px] font-bold text-[#92713e]">
                {selectedDestinationIds.length} selected
              </span>
            </div>

            {selectedDestinationIds.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {destinations
                  .filter((destination) =>
                    selectedDestinationIds.includes(destination.id),
                  )
                  .map((destination) => (
                    <span
                      key={destination.id}
                      className="inline-flex items-center gap-2 rounded-full border border-[#dce8dc] bg-[#f0f6ef] py-1.5 pl-3 pr-2 text-xs font-semibold text-[#315c45]"
                    >
                      {destination.title}
                      <button
                        type="button"
                        aria-label={"Remove " + destination.title}
                        onClick={() => toggleDestination(destination.id)}
                        className="grid h-5 w-5 place-items-center rounded-full text-[#63826b] transition hover:bg-white hover:text-[#183f35]"
                      >
                        ×
                      </button>
                    </span>
                  ))}
              </div>
            )}

            <input
              type="search"
              aria-label="Search destinations"
              placeholder="Search your destination list..."
              value={destinationSearch}
              onChange={(event) => setDestinationSearch(event.target.value)}
              className={inputClassName}
            />

            <div className="grid max-h-52 grid-cols-1 gap-2 overflow-y-auto rounded-2xl border border-slate-100 bg-slate-50/60 p-2 sm:grid-cols-2">
              {filteredDestinations.map((destination) => {
                const isSelected = selectedDestinationIds.includes(destination.id);
                return (
                  <button
                    key={destination.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleDestination(destination.id)}
                    className={
                      "flex items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-all " +
                      (isSelected
                        ? "border-[#b8cdb9] bg-[#eff6ef] shadow-sm"
                        : "border-transparent bg-white hover:border-slate-200 hover:bg-white")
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
                <p className="col-span-full px-3 py-5 text-center text-xs text-slate-400">
                  No matching destinations. Add a new one below.
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-dashed border-[#d8dfd5] bg-[#fbfcf9] p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#315c45]">
                    Missing a place?
                  </p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    Add it to your destination collection.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowNewDestination((isVisible) => !isVisible);
                    setDestinationMessage("");
                  }}
                  className="rounded-full border border-[#cbd9ce] bg-white px-4 py-2 text-xs font-semibold text-[#315c45] transition hover:border-[#9bb9a2] hover:bg-[#f0f6ef]"
                >
                  {showNewDestination ? "Close" : "+ Add destination"}
                </button>
              </div>

              {showNewDestination && (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    aria-label="New destination name"
                    placeholder="Place or city name"
                    value={newDestinationName}
                    onChange={(event) => setNewDestinationName(event.target.value)}
                    className={inputClassName}
                  />
                  <input
                    type="text"
                    aria-label="New destination country"
                    placeholder="Country"
                    value={newDestinationCountry}
                    onChange={(event) => setNewDestinationCountry(event.target.value)}
                    className={inputClassName}
                  />
                  <input
                    type="url"
                    aria-label="New destination image URL"
                    placeholder="Image URL"
                    value={newDestinationImage}
                    onChange={(event) => setNewDestinationImage(event.target.value)}
                    className={inputClassName + " sm:col-span-2"}
                  />
                  <div className="flex flex-col gap-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[11px] text-slate-400">
                      Use a direct image link for the destination card.
                    </p>
                    <button
                      type="button"
                      onClick={handleAddDestination}
                      className="rounded-full bg-[#315c45] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#183f35]"
                    >
                      Save and select
                    </button>
                  </div>
                  {destinationMessage && (
                    <p className="text-xs text-[#477657] sm:col-span-2" role="status">
                      {destinationMessage}
                    </p>
                  )}
                </div>
              )}
            </div>
          </section>

          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition-all hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!tripName.trim() || !year || selectedDestinationIds.length === 0}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#183f35] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-950/15 transition-all hover:-translate-y-0.5 hover:bg-[#245a49] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d9b779] focus-visible:ring-offset-2"
            >
              {trip ? "Save changes" : "Create trip"}
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};
