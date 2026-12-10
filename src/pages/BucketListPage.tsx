import { Link } from "react-router-dom";
import { useDestinations } from "../hooks/useDestinations";
import { useState } from "react";
import { AddTripModal } from "../components/AddTripModal";
import { useTrips } from "../hooks/useTrips";
import TripCard from "../components/TripCard";

function BucketListPage() {
  const { destinations } = useDestinations();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { trips, addTrip } = useTrips();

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
          <button onClick={() => setIsModalOpen(true)}>Add a Trip</button>
          {isModalOpen && (
            <AddTripModal
              onClose={() => setIsModalOpen(false)}
              destinations={destinations}
              addTrips={addTrip}
            />
          )}
          {trips.map((trip) => (
            <TripCard trip={trip} />
          ))}
        </section>
      </div>
    </main>
  );
}

export default BucketListPage;
