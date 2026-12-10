import { Link } from "react-router-dom";
import DestinationCard from "../components/DestinationCard";
import { useDestinations } from "../hooks/useDestinations";

function BucketListPage() {
  const { destinations, updateDestinationStatus } = useDestinations();

  const bucketListDestinations = destinations.filter(
    (destination) => destination.status === "wishlist",
  );

  return (
    <main className="min-h-screen bg-[#f7f8f5] text-slate-900">
      <div className="mx-auto max-w-[1440px] px-4 pb-16 pt-5 sm:px-6 lg:px-10">
        <header className="flex items-center justify-between">
          <Link to="/" className="text-lg font-extrabold text-[#183f35]">
            wanderlist
          </Link>

          <Link
            to="/"
            className="rounded-full bg-[#183f35] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#245a49]"
          >
            Explore destinations
          </Link>
        </header>

        <section className="pt-14 sm:pt-16">
          <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#a17b43]">
            Your saved places
          </p>

          <h1 className="text-3xl font-semibold tracking-[-0.05em] text-[#183f35] sm:text-4xl">
            Your bucket list ♡
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            All the places you've been dreaming of visiting.
          </p>

          <p className="mt-5 text-sm font-semibold text-[#315c4c]">
            {bucketListDestinations.length} places to explore
          </p>

          {bucketListDestinations.length > 0 ? (
            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {bucketListDestinations.map((destination, index) => (
                <DestinationCard
                  key={destination.id}
                  destination={destination}
                  index={index}
                  updateDestinationStatus={updateDestinationStatus}
                />
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-2xl border border-dashed border-[#cbd9ce] bg-white px-6 py-16 text-center">
              <p className="text-3xl">♡</p>
              <h2 className="mt-4 text-lg font-semibold text-[#183f35]">
                Your bucket list is waiting!
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Mark destinations with a heart to save them here.
              </p>
              <Link
                to="/"
                className="mt-6 inline-flex rounded-full bg-[#183f35] px-6 py-3 text-sm font-bold text-white hover:bg-[#245a49]"
              >
                Discover places
              </Link>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default BucketListPage;
