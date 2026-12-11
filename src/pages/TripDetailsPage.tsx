import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { Link, useParams } from "react-router-dom";
import BrandLogo from "../components/BrandLogo";
import { useTripsContext } from "../context/TripContext";

type PhotoPreview = {
  file: File;
  previewUrl: string;
};

function TripDetailsPage() {
  const { tripId } = useParams();
  const { trips } = useTripsContext();
  const [photos, setPhotos] = useState<PhotoPreview[]>([]);
  const photosRef = useRef<PhotoPreview[]>([]);

  const parsedTripId = Number(tripId);
  const trip = trips.find((item) => item.id === parsedTripId);
  const isCompleted = trip?.status === "completed";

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

        <section className="relative isolate mt-5 overflow-hidden rounded-[1.75rem] border border-[#e6e8dd] bg-gradient-to-br from-[#fffdf8] via-[#f7f5ec] to-[#edf3e9] px-5 py-6 shadow-[0_8px_30px_rgba(24,63,53,0.045)] sm:px-7 sm:py-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-24 -z-10 h-72 w-72 rounded-full bg-[#d9c49b]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 h-56 w-56 rounded-full bg-[#cbdcc9]/35 blur-3xl"
          />

          <div className="relative">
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
              {isCompleted
                ? "Keep the moments and memories from this journey together."
                : "Your next adventure is taking shape."}
            </p>
          </div>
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
