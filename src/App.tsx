import DestinationCard from "./components/DestinationCard";
import { AddNewDestinationButton } from "./components/AddDestinationButton";
import { useDestinations } from "./hooks/useDestinations";
import { DestinationFilters } from "./components/DestinationFilters";
import type { DestinationFilter, DestinationSort } from "./data/destinations";
import { useState, useEffect } from "react";

function App() {
  const { destinations, addDestination, updateDestinationStatus } =
    useDestinations();
  const [selectedFilter, setSelectedFilter] =
    useState<DestinationFilter>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [selectedSort, setSelectedSort] = useState<DestinationSort>("default");

  const clearFilters = () => {
    setSelectedFilter("all");
    setSearchTerm("");
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  const filteredDestinations = destinations.filter((destination) => {
    if (selectedFilter === "all") {
      return true;
    }
    if (selectedFilter === "unmarked") {
      return destination.status === undefined || destination.status === "none";
    }
    return destination.status === selectedFilter;
  });

  const searchedDestinations = filteredDestinations.filter((destination) => {
    return (
      destination.title
        .toLowerCase()
        .includes(debouncedSearchTerm.toLowerCase()) ||
      destination.country
        .toLowerCase()
        .includes(debouncedSearchTerm.toLowerCase())
    );
  });

  const sortedDestinations = [...searchedDestinations].sort((a, b) => {
    if (selectedSort === "az") {
      return a.title.localeCompare(b.title);
    } else if (selectedSort === "za") {
      return b.title.localeCompare(a.title);
    }
    return 0; // Default order (no sorting)
  });
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f8f5] text-slate-900">
      <div className="mx-auto max-w-[1440px] px-4 pb-16 pt-5 sm:px-6 lg:px-10">
        <header className="flex items-center justify-between">
          <a href="#" className="group flex items-center gap-3">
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
          </a>

          <div className="hidden items-center gap-7 text-sm font-medium text-slate-500 md:flex">
            <a
              href="#destinations"
              className="transition-colors hover:text-[#1d5948]"
            >
              Discover
            </a>
            <span className="cursor-default text-slate-300">
              Your bucket list
            </span>
            <span className="rounded-full border border-[#e6e9e1] bg-white px-4 py-2 text-xs font-semibold text-[#315c4c] shadow-sm">
              Your next chapter awaits
            </span>
          </div>

          <a
            href="#destinations"
            className="rounded-full bg-[#183f35] px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-emerald-950/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#245a49] hover:shadow-lg md:hidden"
          >
            Explore
          </a>
        </header>

        <section className="relative mt-8 overflow-hidden rounded-[2rem] border border-[#dce8d9] bg-[#e8f0e7] shadow-[0_18px_55px_rgba(73,77,58,0.09)]">
          <img
            src="/images/queenstown.png"
            alt=""
            aria-hidden="true"
            className="absolute inset-y-0 right-0 h-full w-full object-cover object-center opacity-20 sm:w-[68%] sm:opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#e8f0e7] via-[#e8f0e7]/95 to-[#e8f0e7]/65" />
          <div className="absolute -right-16 -top-24 h-80 w-80 rounded-full bg-[#d9b879]/18 blur-3xl" />
          <div className="absolute -bottom-40 left-1/3 h-72 w-72 rounded-full bg-white/65 blur-3xl" />

          <div className="relative grid gap-10 px-6 py-11 sm:px-10 sm:py-14 lg:grid-cols-[1.3fr_0.7fr] lg:items-end lg:px-14 lg:py-16">
            <div className="max-w-3xl animate-hero-in">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#c5a775]/35 bg-white/70 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#87683c] shadow-sm backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-[#b58a4b] shadow-[0_0_10px_#d2ad70]" />
                A little space for big dreams
              </span>
              <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.04] tracking-[-0.055em] text-[#183f35] sm:text-5xl lg:text-7xl">
                The world is yours
                <span className="block font-serif font-normal italic tracking-[-0.04em] text-[#a87943]">
                  to wander.
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-sm leading-7 text-[#596b60] sm:text-base">
                Keep every someday somewhere. Discover places that move you,
                dream up your next escape, and build a bucket list worth looking
                back on.
              </p>
              <a
                href="#destinations"
                className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#183f35] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#183f35]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#245a49] hover:shadow-xl"
              >
                Explore destinations
                <span
                  aria-hidden="true"
                  className="text-lg transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </div>

            <div className="animate-hero-in animation-delay-150 lg:justify-self-end">
              <div className="w-full max-w-xs rounded-[1.5rem] border border-white/90 bg-white/80 p-5 shadow-[0_18px_45px_rgba(72,75,58,0.13)] backdrop-blur-md sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#788278]">
                    Your inspiration board
                  </span>
                  <span className="text-[#b58a4b]">✦</span>
                </div>
                <div className="mt-6 flex items-end gap-3">
                  <span className="text-6xl font-semibold leading-none tracking-[-0.07em] text-[#183f35]">
                    {String(sortedDestinations.length).padStart(2, "0")}
                  </span>
                  <span className="pb-1 text-sm leading-5 text-[#718075]">
                    places to
                    <br />
                    fall in love with
                  </span>
                </div>
                <div className="my-5 h-px bg-[#e8e5dc]" />
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#788278]">
                    The adventure starts here
                  </span>
                  <span className="font-semibold text-[#9a7541]">
                    Let’s go ↗
                  </span>
                </div>
                <div className="mt-5 flex -space-x-3">
                  <img
                    src="/images/paris.png"
                    alt=""
                    className="h-10 w-10 rounded-full border-2 border-white object-cover"
                  />
                  <img
                    src="/images/tokyo.png"
                    alt=""
                    className="h-10 w-10 rounded-full border-2 border-white object-cover"
                  />
                  <img
                    src="/images/maldives.png"
                    alt=""
                    className="h-10 w-10 rounded-full border-2 border-white object-cover"
                  />
                  <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-white bg-[#183f35] text-[10px] font-extrabold text-[#f1d39e]">
                    +27
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="destinations" className="scroll-mt-8 pt-14 sm:pt-16">
          <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="animate-fade-up">
              <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#a17b43]">
                Your next somewhere
              </p>
              <h2 className="text-3xl font-semibold tracking-[-0.05em] text-[#183f35] sm:text-4xl">
                Where to next?
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                A collection of places worth adding to your story.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
              <span className="h-2 w-2 rounded-full bg-[#d8ac68]" />
              {destinations.length} destinations to explore
              <AddNewDestinationButton
                addDestination={(destination) => {
                  addDestination(destination);
                  return {};
                }}
              />
            </div>
          </div>

          <DestinationFilters
            destinations={destinations}
            selectedFilter={selectedFilter}
            setSelectedFilter={setSelectedFilter}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedSort={selectedSort}
            setSelectedSort={setSelectedSort}
            onClearFilters={clearFilters}
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {sortedDestinations.map((destination, index) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
                index={index}
                updateDestinationStatus={(id, status) => {
                  updateDestinationStatus(id, status);
                }}
              />
            ))}
          </div>
        </section>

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

export default App;
