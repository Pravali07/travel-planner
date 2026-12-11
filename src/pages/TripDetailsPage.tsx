import { Link, useParams } from "react-router-dom";
import BrandLogo from "../components/BrandLogo";
import { useDestinationContext } from "../context/DestinationContext";
import { useTripsContext } from "../context/TripContext";
import { useState, type ChangeEvent } from "react";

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

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files ?? []);

    const previewPhotos = selectedFiles.map((file) => ({
      file,
      previewUrl: URL.createObjectURL(file),
    }));

    setPhotos(previewPhotos);

    event.target.value = "";
  };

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
          className="mt-8 inline-flex items-center gap-2 text-xs font-semibold text-[#668071] transition hover:text-[#183f35]"
        >
          <span aria-hidden="true">←</span>
          Back to your trips
        </Link>

        <section className="mt-5 overflow-hidden rounded-[1.75rem] border border-[#dfe8dc] bg-white shadow-[0_8px_30px_rgba(24,63,53,0.05)]">
          <div className="relative min-h-[230px] overflow-hidden bg-gradient-to-br from-[#e8eee5] via-[#f3ead9] to-[#dce8dd] sm:min-h-[290px]">
            {tripDestinations[0] ? (
              <img
                src={tripDestinations[0].imageUrl}
                alt={tripDestinations[0].title}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : null}
            <div className="absolute inset-0 bg-gradient-to-r from-[#102c25]/85 via-[#102c25]/50 to-[#102c25]/10" />
            <div className="relative flex min-h-[230px] flex-col justify-end p-6 sm:min-h-[290px] sm:p-9">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-white/35 bg-white/90 px-3 py-1.5 font-serif text-sm font-semibold text-[#183f35]">
                  {trip.year}
                </span>
                <span
                  className={
                    "rounded-full border px-3 py-1.5 text-[10px] font-bold " +
                    (isCompleted
                      ? "border-[#d5e5d7] bg-[#eff7ef]/95 text-[#477657]"
                      : "border-[#f0dfbd] bg-[#fff7e8]/95 text-[#98723b]")
                  }
                >
                  {isCompleted ? "Completed trip" : "Upcoming trip"}
                </span>
              </div>
              <h1 className="font-serif text-4xl font-semibold tracking-[-0.055em] text-white sm:text-5xl">
                {trip.name}
              </h1>
              <p className="mt-2 text-sm text-white/80">
                {tripDestinations.length}{" "}
                {tripDestinations.length === 1 ? "destination" : "destinations"}{" "}
                in this collection
              </p>
            </div>
          </div>
        </section>

        <section className="mt-10">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#a17b43]">
                The places that make this trip
              </p>
              <h2 className="font-serif text-2xl font-semibold tracking-[-0.04em] text-[#183f35]">
                Destinations
              </h2>
            </div>
            <span className="text-xs font-semibold text-slate-400">
              {tripDestinations.length}{" "}
              {tripDestinations.length === 1 ? "place" : "places"}
            </span>
          </div>

          {tripDestinations.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {tripDestinations.map((destination) => (
                <article
                  key={destination.id}
                  className="group overflow-hidden rounded-[1.35rem] border border-[#e6e9e1] bg-white shadow-[0_4px_20px_rgba(15,23,42,0.035)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(24,63,53,0.09)]"
                >
                  <div className="h-48 overflow-hidden bg-[#e8eee5]">
                    <img
                      src={destination.imageUrl}
                      alt={`${destination.title}, ${destination.country}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold tracking-[-0.03em] text-[#183f35]">
                      {destination.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      {destination.country}
                    </p>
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
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileChange}
          />
        )}
        {isCompleted && photos.length > 0 && (
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {photos.map((photo) => (
              <img
                key={`${photo.file.name}-${photo.file.lastModified}`}
                src={photo.previewUrl}
                alt={photo.file.name}
                className="h-40 w-full rounded-xl object-cover"
              />
            ))}
          </div>
        )}

        <footer className="mt-16 border-t border-slate-200/80 pt-6 text-center text-xs text-slate-400">
          A little more of your travel story, saved in Wanderlist.
        </footer>
      </div>
    </main>
  );
}

export default TripDetailsPage;
