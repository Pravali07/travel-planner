import { Link, useParams } from "react-router-dom";
import { useEffect, useState, type ChangeEvent } from "react";
import BrandLogo from "../components/BrandLogo";
import { useDestinationContext } from "../context/DestinationContext";
import { useTripsContext } from "../context/TripContext";

type PhotoPreview = {
  file: File;
  previewUrl: string;
};

function TripDetailsPage() {
  const { tripId } = useParams();
  const { trips } = useTripsContext();
  const { destinations } = useDestinationContext();
  const [photos, setPhotos] = useState<PhotoPreview[]>([]);

  const parsedTripId = Number(tripId);
  const trip = trips.find((item) => item.id === parsedTripId);
  const tripDestinations = trip
    ? destinations.filter((destination) =>
        trip.destinationIds.includes(destination.id),
      )
    : [];
  const isCompleted = trip?.status === "completed";
  const coverDestination = tripDestinations[0];

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files ?? []);

    const previewPhotos = selectedFiles.map((file) => ({
      file,
      previewUrl: URL.createObjectURL(file),
    }));

    setPhotos(previewPhotos);
    event.target.value = "";
  };

  useEffect(() => {
    return () => {
      photos.forEach((photo) => URL.revokeObjectURL(photo.previewUrl));
    };
  }, [photos]);

  if (!trip) {
    return (
      <main className="min-h-screen bg-[#f7f8f5] px-4 py-8 text-slate-900">
        <div className="mx-auto max-w-5xl">
          <BrandLogo />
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
          <Link
            to="/bucket-list"
            className="rounded-full border border-[#dce5dc] bg-white px-4 py-2.5 text-xs font-semibold text-[#315c45] transition hover:border-[#b8cdb9] hover:bg-[#f4f8f2]"
          >
            ← Travel story
          </Link>
        </header>

        <Link
          to="/bucket-list"
          className="mt-7 inline-flex items-center gap-2 text-xs font-semibold text-[#668071] transition hover:text-[#183f35]"
        >
          <span aria-hidden="true">←</span>
          Back to your trips
        </Link>

        {/* Compact trip overview: keeps the trip name in focus without an oversized cover. */}
        <section className="relative isolate mt-5 overflow-hidden rounded-[1.75rem] border border-[#e6e8dd] bg-gradient-to-br from-[#fffdf8] via-[#f7f5ec] to-[#edf3e9] p-5 shadow-[0_8px_30px_rgba(24,63,53,0.045)] sm:p-7 lg:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-24 -z-10 h-72 w-72 rounded-full bg-[#d9c49b]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 h-56 w-56 rounded-full bg-[#cbdcc9]/35 blur-3xl"
          />

          <div className="relative grid gap-6 lg:grid-cols-[minmax(0,1fr)_260px] lg:items-center">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full border border-[#e5dcc9] bg-white/80 px-3 py-1.5 font-serif text-sm font-semibold text-[#183f35]">
                  {trip.year}
                </span>
                <span
                  className={
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-bold " +
                    (isCompleted
                      ? "border-[#d5e5d7] bg-[#eff7ef] text-[#477657]"
                      : "border-[#f0dfbd] bg-[#fff7e8] text-[#98723b]")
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

              <p className="mt-5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#a17b43]">
                {isCompleted ? "A chapter in your travel story" : "The next adventure"}
              </p>
              <h1 className="mt-2 break-words font-serif text-3xl font-semibold leading-tight tracking-[-0.055em] text-[#183f35] sm:text-4xl lg:text-5xl">
                {trip.name}
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-[#718078]">
                {tripDestinations.length}{" "}
                {tripDestinations.length === 1 ? "destination" : "destinations"}{" "}
                {isCompleted ? "from this memorable journey." : "planned for this trip."}
              </p>

              {tripDestinations.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {tripDestinations.slice(0, 4).map((destination) => (
                    <span
                      key={destination.id}
                      className="inline-flex items-center rounded-full border border-white/90 bg-white/75 px-3 py-1.5 text-[11px] font-medium text-[#536a5d] shadow-sm"
                    >
                      {destination.title}
                    </span>
                  ))}
                  {tripDestinations.length > 4 && (
                    <span className="inline-flex items-center rounded-full bg-[#e8eee5] px-3 py-1.5 text-[11px] font-semibold text-[#52705b]">
                      +{tripDestinations.length - 4} more
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="relative mx-auto h-40 w-full max-w-[300px] overflow-hidden rounded-2xl border border-white/90 bg-[#e8eee5] shadow-[0_12px_28px_rgba(24,63,53,0.10)] lg:h-44">
              {coverDestination ? (
                <>
                  <img
                    src={coverDestination.imageUrl}
                    alt={coverDestination.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102c25]/65 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 text-xs font-semibold text-white">
                    {coverDestination.title}
                  </span>
                  {tripDestinations.length > 1 && (
                    <span className="absolute bottom-3 right-3 rounded-full border border-white/30 bg-[#102c25]/45 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur">
                      +{tripDestinations.length - 1} places
                    </span>
                  )}
                </>
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-2 text-[#a87943]">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-8 w-8">
                    <path d="M12 21s7-6.15 7-12a7 7 0 1 0-14 0c0 5.85 7 12 7 12Z" stroke="currentColor" strokeWidth="1.5"/>
                    <circle cx="12" cy="9" r="2.2" stroke="currentColor" strokeWidth="1.5"/>
                  </svg>
                  <span className="text-xs font-medium">Your journey starts here</span>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="mt-9">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#a17b43]">
                The places that make this trip
              </p>
              <h2 className="font-serif text-2xl font-semibold tracking-[-0.04em] text-[#183f35]">
                Destinations
              </h2>
            </div>
            <span className="shrink-0 text-xs font-semibold text-slate-400">
              {tripDestinations.length}{" "}
              {tripDestinations.length === 1 ? "place" : "places"}
            </span>
          </div>

          {tripDestinations.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {tripDestinations.map((destination) => (
                <article
                  key={destination.id}
                  className="group overflow-hidden rounded-[1.2rem] border border-[#e6e9e1] bg-white shadow-[0_3px_16px_rgba(15,23,42,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#cbd9ce] hover:shadow-[0_14px_28px_rgba(24,63,53,0.08)]"
                >
                  <div className="h-36 overflow-hidden bg-[#e8eee5] sm:h-40">
                    <img
                      src={destination.imageUrl}
                      alt={`${destination.title}, ${destination.country}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 px-4 py-3">
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-semibold tracking-[-0.02em] text-[#183f35]">
                        {destination.title}
                      </h3>
                      <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-slate-400">
                        {destination.country}
                      </p>
                    </div>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#f0f4ef] text-xs text-[#52705b]">
                      <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                        <path d="M10 17s5.5-4.8 5.5-9.3a5.5 5.5 0 1 0-11 0C4.5 12.2 10 17 10 17Z" stroke="currentColor" strokeWidth="1.35"/>
                        <circle cx="10" cy="7.5" r="1.7" stroke="currentColor" strokeWidth="1.25"/>
                      </svg>
                    </span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#dce3d9] bg-white/75 px-5 py-10 text-center">
              <h3 className="font-serif text-xl font-semibold text-[#183f35]">
                No destinations in this trip yet
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                You can add places by editing this trip from your travel story.
              </p>
              <Link
                to="/bucket-list"
                className="mt-5 inline-flex rounded-full bg-[#183f35] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#245a49]"
              >
                Back to trips
              </Link>
            </div>
          )}
        </section>

        {isCompleted && (
          <section className="mt-10 overflow-hidden rounded-[1.5rem] border border-[#e5e9df] bg-white shadow-[0_6px_24px_rgba(24,63,53,0.04)]">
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
                  Preview the moments you want to keep with this trip.
                </p>
              </div>

              <label
                htmlFor="trip-photo-upload"
                className="inline-flex cursor-pointer items-center justify-center gap-2 self-start rounded-full bg-[#183f35] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#245a49] hover:shadow-md focus-within:ring-2 focus-within:ring-[#9bb9a2] focus-within:ring-offset-2 sm:self-center"
              >
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                  <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
                </svg>
                Choose photos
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
                    </figure>
                  ))}
                </div>
              ) : (
                <label
                  htmlFor="trip-photo-upload"
                  className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-[#cfdccd] bg-[#f8faf6] px-5 py-10 text-center transition-all duration-200 hover:border-[#9db79f] hover:bg-[#f1f6ef]"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-[#6b8b70] shadow-sm transition-transform duration-300 group-hover:-translate-y-1">
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.5"/>
                      <circle cx="9" cy="10" r="1.7" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="m5 17 4.5-4 3.2 2.5 2.2-2 4.1 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                  <span className="mt-4 text-sm font-semibold text-[#315c45]">
                    Add your first travel photos
                  </span>
                  <span className="mt-1 text-xs text-slate-400">
                    Choose multiple images to preview them in your trip gallery.
                  </span>
                  <span className="mt-4 rounded-full border border-[#dce5dc] bg-white px-4 py-2 text-[11px] font-semibold text-[#52705b] shadow-sm">
                    Browse photos
                  </span>
                </label>
              )}

              <p className="mt-4 text-center text-[10px] text-slate-400">
                These are temporary previews for now. Photos will be saved permanently in a later step.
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
