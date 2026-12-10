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
          <Link to="/" className="group flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl border border-[#e7dcc7] bg-[#f2eadb] text-xl text-[#916d39] shadow-sm transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-105">
              ✳
            </span>
            <span>
              <span className="block text-lg font-extrabold tracking-[-0.04em] text-[#183f35]">
                wanderlist
              </span>
              <span className="block text-[9px] font-bold uppercase tracking-[0.24em] text-slate-400">
                Collect moments, not miles
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
            <Link
              to="/"
              className="text-slate-500 transition-colors hover:text-[#1d5948]"
            >
              Discover
            </Link>
            <span
              aria-current="page"
              className="font-semibold text-[#183f35]"
            >
              Your bucket list
            </span>
            <span className="rounded-full border border-[#e6e9e1] bg-white px-4 py-2 text-xs font-semibold text-[#315c4c] shadow-sm">
              Your next chapter awaits
            </span>
          </nav>

          <Link
            to="/"
            className="rounded-full bg-[#183f35] px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-emerald-950/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#245a49] hover:shadow-lg"
          >
            Explore destinations
          </Link>
        </header>

        <section className="pt-12 sm:pt-16">
          <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="animate-fade-up">
              <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#a17b43]">
                Your journey, your way
              </p>
              <h1 className="text-3xl font-semibold tracking-[-0.05em] text-[#183f35] sm:text-4xl">
                Your travel collections
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
                Bring your past adventures and future plans together, one trip
                at a time.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#183f35] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#183f35]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#245a49] hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d9b779] focus-visible:ring-offset-2"
            >
              <span className="grid h-5 w-5 place-items-center rounded-full bg-white/15 text-base leading-none">
                +
              </span>
              Add a trip
            </button>
          </div>

          <div className="mb-6 flex items-center gap-2 text-xs font-semibold text-slate-400">
            <span className="h-2 w-2 rounded-full bg-[#d8ac68]" />
            {trips.length} {trips.length === 1 ? "trip" : "trips"} in your
            collection
          </div>

          {trips.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {trips.map((trip) => (
                <TripCard key={trip.id} trip={trip} />
              ))}
            </div>
          ) : (
            <div className="rounded-[1.75rem] border border-dashed border-[#d6dfd5] bg-white/75 px-6 py-16 text-center shadow-[0_5px_24px_rgba(15,23,42,0.025)]">
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#f2eadb] text-2xl text-[#916d39]">
                ✳
              </span>
              <h2 className="mt-5 text-xl font-semibold tracking-[-0.03em] text-[#183f35]">
                Your travel story starts here
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                Create your first trip to bring destinations together and keep
                your travel memories and plans organised by year.
              </p>
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#183f35] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#183f35]/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#245a49] hover:shadow-lg"
              >
                <span aria-hidden="true">+</span>
                Create your first trip
              </button>
            </div>
          )}
        </section>

        {isModalOpen && (
          <AddTripModal
            onClose={() => setIsModalOpen(false)}
            destinations={destinations}
            addTrips={addTrip}
          />
        )}

        <footer className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-slate-200/80 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-sm font-bold tracking-tight text-[#183f35]">
            wanderlist{" "}
            <span className="font-normal text-slate-400">© 2026</span>
          </p>
          <p className="text-xs text-slate-400">
            For all the places you’ve been dreaming about.
          </p>
        </footer>
      </div>
    </main>
  );
}

export default BucketListPage;
