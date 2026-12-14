import { useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import { Link, useParams } from "react-router-dom";
import BrandLogo from "../components/BrandLogo";
import { useDestinationContext } from "../context/DestinationContext";
import { useTripsContext } from "../context/TripContext";
import {
  getItineraryHighlights,
  parseItineraryText,
} from "../utils/itineraryParser";

type PhotoPreview = {
  file: File;
  previewUrl: string;
};

function TripDetailsPage() {
  const { tripId } = useParams();
  const { trips, updateTrip } = useTripsContext();
  const { destinations } = useDestinationContext();
  const [photos, setPhotos] = useState<PhotoPreview[]>([]);
  const [itineraryDraft, setItineraryDraft] = useState("");
  const [isEditingItinerary, setIsEditingItinerary] = useState(false);
  const [collapsedDays, setCollapsedDays] = useState<Record<string, boolean>>({});
  const photosRef = useRef<PhotoPreview[]>([]);

  const parsedTripId = Number(tripId);
  const trip = trips.find((item) => item.id === parsedTripId);
  const isCompleted = trip?.status === "completed";
  const tripDestinations = trip
    ? destinations.filter((destination) =>
        trip.destinationIds.includes(destination.id),
      )
    : [];
  const mainTripPhoto = photos[0]?.previewUrl ?? tripDestinations[0]?.imageUrl;
  const mainPhotoLabel = photos[0]
    ? "A trip moment"
    : tripDestinations[0]?.title ?? "Trip snapshots";
  const collageDestinations = photos.length > 0
    ? tripDestinations.slice(0, 4)
    : tripDestinations.slice(1, 5);
  const collagePositions = [
    "-left-1 top-1 -rotate-6",
    "right-0 top-0 rotate-6",
    "bottom-1 left-2 rotate-4",
    "bottom-0 right-0 -rotate-6",
  ];

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files ?? []);

    const newPhotos = selectedFiles.map((file) => ({
      file,
      previewUrl: URL.createObjectURL(file),
    }));

    // Add new selections without replacing photos that are already in the gallery.
    const updatedPhotos = [...photosRef.current, ...newPhotos];
    photosRef.current = updatedPhotos;
    setPhotos(updatedPhotos);

    // Allow the same file to be selected again later if needed.
    event.target.value = "";
  };

  const handleRemovePhoto = (previewUrl: string) => {
    const photoToRemove = photosRef.current.find(
      (photo) => photo.previewUrl === previewUrl,
    );
    if (!photoToRemove) return;

    URL.revokeObjectURL(photoToRemove.previewUrl);

    const updatedPhotos = photosRef.current.filter(
      (photo) => photo.previewUrl !== previewUrl,
    );
    photosRef.current = updatedPhotos;
    setPhotos(updatedPhotos);
  };

  // Keep preview URLs alive while the component is mounted; release them on unmount.
  useEffect(() => {
    return () => {
      photosRef.current.forEach((photo) =>
        URL.revokeObjectURL(photo.previewUrl),
      );
      photosRef.current = [];
    };
  }, []);


  useEffect(() => {
    setItineraryDraft(trip?.itineraryText ?? "");
    setIsEditingItinerary(false);
    setCollapsedDays({});
  }, [trip?.id, trip?.itineraryText]);

  const parsedItinerary = useMemo(
    () => parseItineraryText(trip?.itineraryText ?? ""),
    [trip?.itineraryText],
  );

  const itineraryHighlights = useMemo(
    () => getItineraryHighlights(parsedItinerary),
    [parsedItinerary],
  );

  const itineraryActivityCount = parsedItinerary.reduce(
    (total, day) => total + day.activities.length,
    0,
  );

  const dayThemes = [
    {
      card: "bg-[#f8faf6]",
      header: "bg-[#edf4e9]",
      border: "border-[#e1eadc]",
    },
    {
      card: "bg-[#f8f9fc]",
      header: "bg-[#eef0f8]",
      border: "border-[#e1e4f0]",
    },
    {
      card: "bg-[#fdf9f3]",
      header: "bg-[#f7efe2]",
      border: "border-[#eee3d2]",
    },
    {
      card: "bg-[#fbf7fa]",
      header: "bg-[#f4ebf2]",
      border: "border-[#eadfe8]",
    },
  ];

  const handleSaveItinerary = () => {
    if (!trip || !itineraryDraft.trim()) return;

    const itineraryText = itineraryDraft.trim();

    updateTrip(trip.id, {
      name: trip.name,
      year: trip.year,
      status: trip.status,
      destinationIds: trip.destinationIds,
      itineraryText,
    });
    setIsEditingItinerary(false);
  };

  const handleCancelItineraryEdit = () => {
    setItineraryDraft(trip?.itineraryText ?? "");
    setIsEditingItinerary(false);
  };

  if (!trip) {
    return (
      <main className="min-h-screen bg-[#f7f8f5] px-4 py-8 text-slate-900">
        <div className="mx-auto max-w-5xl">
          <div className="flex items-center justify-between">
            <BrandLogo />
            <Link
              to="/"
              className="rounded-full border border-[#dce5dc] bg-white px-4 py-2.5 text-xs font-semibold text-[#315c45] transition hover:border-[#b8cdb9] hover:bg-[#f4f8f2]"
            >
              Discover
            </Link>
          </div>
          <section className="mt-16 rounded-[1.75rem] border border-dashed border-[#d6dfd5] bg-white px-6 py-14 text-center">
            <h1 className="font-serif text-2xl font-semibold text-[#183f35]">
              We couldn't find that trip
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              It may have been removed, or the link may be incorrect.
            </p>
            <Link
              to="/bucket-list"
              className="mt-6 inline-flex rounded-full bg-[#183f35] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#245a49]"
            >
              Back to your travel story
            </Link>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f8f5] text-slate-900">
      <div className="mx-auto max-w-[1120px] px-4 pb-16 pt-5 sm:px-6 lg:px-10">
        <header className="flex items-center justify-between border-b border-[#e8ebe4] pb-5">
          <BrandLogo />
          <nav aria-label="Main navigation" className="flex items-center gap-2">
            <Link
              to="/"
              className="rounded-full px-2 py-2 text-[10px] font-semibold text-[#718075] transition hover:bg-white hover:text-[#183f35] sm:px-4 sm:text-xs"
            >
              Discover
            </Link>
            <Link
              to="/bucket-list"
              className="rounded-full border border-[#dce5dc] bg-[#edf3e9] px-2 py-2 text-[10px] font-semibold text-[#315c45] transition hover:border-[#b8cdb9] hover:bg-[#f4f8f2] sm:px-4 sm:text-xs"
            >
              <span className="sm:hidden">Trips</span>
              <span className="hidden sm:inline">← All trips</span>
            </Link>
          </nav>
        </header>

        <section className="relative isolate mt-7 overflow-hidden rounded-[2rem] border border-[#315b4b] bg-gradient-to-br from-[#183f35] via-[#194538] to-[#102e27] px-6 py-7 shadow-[0_18px_42px_rgba(16,46,39,0.18)] sm:px-9 sm:py-9 lg:px-10 lg:py-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-32 -z-0 h-80 w-80 rounded-full border border-white/[0.08]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-5 -top-16 -z-0 h-56 w-56 rounded-full border border-white/[0.07]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 left-1/3 -z-0 h-72 w-72 rounded-full bg-[#a87943]/10 blur-3xl"
          />

          <div className="relative z-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_390px] lg:items-center lg:gap-8">
            <div className="min-w-0 py-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full border border-white/20 bg-white/[0.08] px-3 py-1.5 font-serif text-sm font-semibold text-[#f6e8c9]">
                  {trip.year}
                </span>
                <span
                  className={
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-bold " +
                    (isCompleted
                      ? "border-[#d4e7d6] bg-[#e8f2e8] text-[#315d3c]"
                      : "border-[#ead6b4] bg-[#fbf0dc] text-[#805e2d]")
                  }
                >
                  <span
                    aria-hidden="true"
                    className={
                      "h-1.5 w-1.5 rounded-full " +
                      (isCompleted ? "bg-[#5e936c]" : "bg-[#c3954d]")
                    }
                  />
                  {isCompleted ? "Completed trip" : "Upcoming trip"}
                </span>
              </div>

              <p className="mt-6 text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#d5b77f]">
                {isCompleted ? "Your travel journal" : "A new chapter awaits"}
              </p>
              <h1 className="mt-2 break-words font-serif text-4xl font-semibold leading-[1.08] tracking-[-0.055em] text-[#fffdf6] sm:text-5xl lg:text-[3.5rem]">
                {trip.name}
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-6 text-[#d1ddd5]">
                {isCompleted
                  ? "The places, little moments and memories that made this journey yours."
                  : "A space for the plans, places and moments waiting to happen."}
              </p>
            </div>

            <div className="relative mx-auto h-[260px] w-full max-w-[390px] sm:h-[285px]">
              {collageDestinations.map((destination, index) => (
                <figure
                  key={destination.id}
                  className={`absolute z-10 w-[76px] rounded-md bg-[#fffdf6] p-1.5 pb-2 shadow-[0_8px_18px_rgba(0,0,0,0.24)] transition-transform duration-500 hover:z-30 hover:scale-110 sm:w-[88px] ${collagePositions[index]}`}
                >
                  <img
                    src={destination.imageUrl}
                    alt={destination.title}
                    loading="lazy"
                    className="h-[58px] w-full rounded-[3px] object-cover sm:h-[66px]"
                  />
                  <figcaption className="mt-1 truncate text-center font-serif text-[9px] font-semibold text-[#365746] sm:text-[10px]">
                    {destination.title}
                  </figcaption>
                </figure>
              ))}

              {mainTripPhoto ? (
                <figure className="absolute left-1/2 top-1/2 z-20 w-[62%] max-w-[248px] -translate-x-1/2 -translate-y-1/2 rotate-2 rounded-lg bg-[#fffdf6] p-2 pb-3 shadow-[0_16px_34px_rgba(0,0,0,0.3)] transition-transform duration-500 hover:rotate-0">
                  <img
                    src={mainTripPhoto}
                    alt={mainPhotoLabel}
                    className="h-[155px] w-full rounded-[4px] object-cover sm:h-[174px]"
                  />
                  <figcaption className="mt-2 truncate px-1 text-center font-serif text-xs italic text-[#365746]">
                    {mainPhotoLabel}
                  </figcaption>
                </figure>
              ) : (
                <div className="absolute left-1/2 top-1/2 z-20 flex h-[190px] w-[62%] max-w-[248px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-lg border border-white/20 bg-white/[0.07] text-center text-[#d5b77f] backdrop-blur-sm">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-8 w-8"
                  >
                    <rect
                      x="3.5"
                      y="4.5"
                      width="17"
                      height="15"
                      rx="2.5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    />
                    <circle
                      cx="9"
                      cy="10"
                      r="1.7"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    />
                    <path
                      d="m5 17 4.5-4 3.2 2.5 2.2-2 4.1 3.5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="mt-3 text-[10px] font-semibold text-[#d1ddd5]">
                    Add destinations to decorate your journal
                  </span>
                </div>
              )}
            </div>
          </div>
        </section>

        {itineraryHighlights.length > 0 && (
          <section className="mt-8">
            <div className="mb-3 flex items-end justify-between gap-3">
              <div>
                <p className="mb-1 text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#a17b43]">
                  The moments worth remembering
                </p>
                <h2 className="font-serif text-2xl font-semibold tracking-[-0.04em] text-[#183f35]">
                  Trip highlights
                </h2>
              </div>
              <span className="text-[10px] font-semibold text-[#91a092]">
                {itineraryHighlights.length} highlights
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
              {itineraryHighlights.map((highlight, index) => (
                <article
                  key={`${highlight.dayLabel}-${highlight.title}`}
                  className="animate-fade-up flex min-w-0 items-center gap-2.5 rounded-xl border border-[#e5eade] bg-white px-3 py-3 shadow-[0_3px_12px_rgba(24,63,53,0.025)] transition duration-300 hover:-translate-y-0.5 hover:shadow-md"
                  style={{ animationDelay: `${index * 45}ms` }}
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#f1f6ef] text-lg">
                    {highlight.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[11px] font-semibold text-[#315542]">
                      {highlight.title}
                    </span>
                    <span className="mt-0.5 block truncate text-[9px] font-medium text-[#9a8a6e]">
                      {highlight.dayLabel}
                    </span>
                  </span>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="mt-8 overflow-hidden rounded-[1.6rem] border border-[#e5e9df] bg-white shadow-[0_6px_24px_rgba(24,63,53,0.04)]">
          <div className="flex flex-col gap-3 border-b border-[#edf0e9] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#a17b43]">
                {isCompleted ? "The story, day by day" : "Make the most of every day"}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-serif text-2xl font-semibold tracking-[-0.04em] text-[#183f35]">
                  Your itinerary
                </h2>
                {parsedItinerary.length > 0 && (
                  <span className="rounded-full bg-[#edf5eb] px-2.5 py-1 text-[10px] font-bold text-[#52705b]">
                    {parsedItinerary.length} {parsedItinerary.length === 1 ? "day" : "days"}
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-slate-400">
                {parsedItinerary.length > 0
                  ? `${itineraryActivityCount} activities, organised by day`
                  : "Your plans, organised into a day-by-day timeline."}
              </p>
            </div>

            {!isEditingItinerary && parsedItinerary.length > 0 && (
              <button
                type="button"
                onClick={() => setIsEditingItinerary(true)}
                className="inline-flex items-center justify-center gap-2 self-start rounded-full border border-[#d5e2d5] bg-[#f7faf5] px-4 py-2.5 text-xs font-semibold text-[#43674e] transition hover:border-[#a9c2ad] hover:bg-[#eff6ed] sm:self-center"
              >
                <span aria-hidden="true">✎</span>
                Edit itinerary
              </button>
            )}
          </div>

          {isEditingItinerary ? (
            <div className="p-5 sm:p-6">
              <label
                htmlFor="trip-itinerary"
                className="mb-2 block text-xs font-bold text-[#315c45]"
              >
                Paste your itinerary
              </label>
              <textarea
                id="trip-itinerary"
                value={itineraryDraft}
                onChange={(event) => setItineraryDraft(event.target.value)}
                placeholder={`Oct 25 (Sun) — Arrive Tokyo
* Evening: Omoide Yokocho — lantern-lit alleys and night photos
* Evening (optional): Kabukicho

Oct 26 (Mon) — Mt Fuji Day Trip
* 7:00-7:30am: Depart Shinjuku Station — direct train to Kawaguchiko
* Late morning (10-11:30am): Chureito Pagoda — allow time for the climb
* Afternoon: Lake Kawaguchiko and Oishi Park`}
                rows={12}
                className="w-full resize-y rounded-2xl border border-[#dce5dc] bg-[#fbfcf9] px-4 py-3.5 text-sm leading-6 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#8eae96] focus:bg-white focus:ring-4 focus:ring-[#e7f0e5]"
              />
              <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[11px] leading-5 text-slate-400">
                  Date headings, bullet points and time labels are supported. Longer notes
                  after an em dash are kept as activity descriptions.
                </p>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCancelItineraryEdit}
                    className="rounded-full border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-500 transition hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveItinerary}
                    disabled={!itineraryDraft.trim()}
                    className="rounded-full bg-[#183f35] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#245a49] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Save itinerary
                  </button>
                </div>
              </div>
            </div>
          ) : parsedItinerary.length > 0 ? (
            <div className="space-y-3 p-4 sm:p-5">
              {parsedItinerary.map((day, dayIndex) => {
                const theme = dayThemes[dayIndex % dayThemes.length];
                const isDayCollapsed = Boolean(collapsedDays[day.id]);

                return (
                  <article
                    key={day.id}
                    className={`animate-fade-up overflow-hidden rounded-[1.1rem] border ${theme.border} ${theme.card}`}
                    style={{ animationDelay: `${dayIndex * 55}ms` }}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setCollapsedDays((previous) => ({
                          ...previous,
                          [day.id]: !previous[day.id],
                        }))
                      }
                      aria-expanded={!isDayCollapsed}
                      aria-controls={`${day.id}-activities`}
                      className={`flex w-full items-center gap-2.5 border-b border-black/[0.04] px-3.5 py-2.5 text-left transition-colors hover:brightness-[0.985] sm:px-4 ${theme.header}`}
                    >
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/85 font-serif text-xs font-semibold text-[#52705b] shadow-[0_1px_4px_rgba(24,63,53,0.05)]">
                        {dayIndex + 1}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[8px] font-extrabold uppercase tracking-[0.16em] text-[#a17b43]">
                          {day.label}
                        </span>
                        <span className="block truncate font-serif text-base font-semibold tracking-[-0.02em] text-[#183f35]">
                          {day.title}
                        </span>
                      </span>
                      <span className="ml-auto shrink-0 rounded-full bg-white/75 px-2 py-1 text-[9px] font-semibold text-[#718578]">
                        {day.activities.length} {day.activities.length === 1 ? "activity" : "activities"}
                      </span>
                      <span
                        aria-hidden="true"
                        className={
                          "grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/70 text-[#52705b] transition-transform duration-300 " +
                          (isDayCollapsed ? "rotate-0" : "rotate-180")
                        }
                      >
                        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                          <path
                            d="m5 7.5 5 5 5-5"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </button>

                    {!isDayCollapsed && (
                      <ul
                        id={`${day.id}-activities`}
                        className="divide-y divide-black/[0.035] px-3 py-1 sm:px-4"
                      >
                        {day.activities.map((activity, activityIndex) => (
                          <li
                            key={`${day.id}-activity-${activityIndex}`}
                            className="animate-fade-up flex items-start gap-2.5 py-2 sm:gap-3"
                            style={{ animationDelay: `${activityIndex * 25}ms` }}
                          >
                            <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white/90 text-sm shadow-[0_1px_4px_rgba(24,63,53,0.045)]">
                              {activity.icon}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                                {activity.time && (
                                  <span className="text-[9px] font-semibold text-[#9a784b]">
                                    {activity.time}
                                  </span>
                                )}
                                <span className="text-[12px] font-medium leading-[1.35rem] text-[#40594a] sm:text-[13px]">
                                  {activity.title}
                                </span>
                              </div>
                              {activity.description && (
                                <p className="mt-0.5 whitespace-pre-line text-[11px] leading-[1.25rem] text-[#829087]">
                                  {activity.description}
                                </p>
                              )}
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center px-5 py-10 text-center sm:py-12">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#f1f6ef] text-2xl">
                🗺️
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-[#183f35]">
                Your itinerary starts here
              </h3>
              <p className="mt-1 max-w-md text-xs leading-5 text-slate-400">
                Paste your day-wise plan and we'll turn it into a lovely timeline
                with highlights and activity icons.
              </p>
              <button
                type="button"
                onClick={() => setIsEditingItinerary(true)}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#183f35] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#245a49]"
              >
                <span aria-hidden="true">+</span>
                Paste itinerary
              </button>
            </div>
          )}
        </section>

        {isCompleted && (
          <section className="mt-8 overflow-hidden rounded-[1.5rem] border border-[#e5e9df] bg-white shadow-[0_6px_24px_rgba(24,63,53,0.04)]">
            <div className="flex flex-col gap-4 border-b border-[#edf0e9] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div>
                <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#a17b43]">
                  Little moments, kept forever
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-serif text-2xl font-semibold tracking-[-0.04em] text-[#183f35]">
                    Photo memories
                  </h2>
                  {photos.length > 0 && (
                    <span className="rounded-full bg-[#edf5eb] px-2.5 py-1 text-[10px] font-bold text-[#52705b]">
                      {photos.length} {photos.length === 1 ? "photo" : "photos"}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  Add the photos you want to remember from this trip.
                </p>
              </div>

              <label
                htmlFor="trip-photo-upload"
                className="inline-flex cursor-pointer items-center justify-center gap-2 self-start rounded-full bg-[#183f35] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#245a49] hover:shadow-md focus-within:ring-2 focus-within:ring-[#9bb9a2] focus-within:ring-offset-2 sm:self-center"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-4 w-4"
                >
                  <path
                    d="M10 4v12M4 10h12"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                </svg>
                Add photos
              </label>
              <input
                id="trip-photo-upload"
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileChange}
                className="sr-only"
              />
            </div>

            <div className="p-5 sm:p-6">
              {photos.length > 0 ? (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {photos.map((photo) => (
                    <figure
                      key={photo.previewUrl}
                      className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-[#e9ece5] bg-[#f3f5f0]"
                    >
                      <img
                        src={photo.previewUrl}
                        alt={photo.file.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 truncate bg-gradient-to-t from-[#102c25]/75 to-transparent px-3 pb-2 pt-6 text-[10px] font-medium text-white">
                        {photo.file.name}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemovePhoto(photo.previewUrl)}
                        aria-label={`Remove ${photo.file.name}`}
                        title="Remove photo"
                        className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full border border-white/70 bg-white/90 text-[#365b49] opacity-100 shadow-sm backdrop-blur transition hover:bg-white hover:text-[#a34d4d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9bb9a2] sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
                      >
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 20 20"
                          fill="none"
                          className="h-4 w-4"
                        >
                          <path
                            d="m5.5 5.5 9 9m0-9-9 9"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                          />
                        </svg>
                      </button>
                    </figure>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#cfdccd] bg-[#f8faf6] px-5 py-12 text-center">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-[#6b8b70] shadow-sm">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-6 w-6"
                    >
                      <rect
                        x="3.5"
                        y="4.5"
                        width="17"
                        height="15"
                        rx="2.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <circle
                        cx="9"
                        cy="10"
                        r="1.7"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <path
                        d="m5 17 4.5-4 3.2 2.5 2.2-2 4.1 3.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="mt-4 text-sm font-semibold text-[#315c45]">
                    Your gallery is waiting for its first photo
                  </span>
                  <span className="mt-1 text-xs text-slate-400">
                    Use Add photos above to choose one or more images.
                  </span>
                </div>
              )}

              <p className="mt-4 text-center text-[10px] text-slate-400">
                Photos are temporary previews for now. Permanent storage is our next step.
              </p>
            </div>
          </section>
        )}

        <footer className="mt-14 border-t border-slate-200/80 pt-6 text-center text-xs text-slate-400">
          A little more of your travel story, saved in Wanderlist.
        </footer>
      </div>
    </main>
  );
}

export default TripDetailsPage;
