import DestinationCard from "./components/DestinationCard";
import { AddNewDestinationButton } from "./components/AddDestinationButton";
import { DestinationFilters } from "./components/DestinationFilters";
import type { Destination, DestinationFilter, DestinationSort } from "./data/destinations";
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import BrandLogo from "./components/BrandLogo";
import { useDestinationContext } from "./context/DestinationContext";
import CountryComparisonSection from "./components/CountryComparisonSection";
import DestinationHighlightsPanel from "./components/DestinationHighlightsPanel";
import { fetchDestinationHighlights } from "./services/aiService";

function App() {
  const {
    destinations,
    addDestination,
    updateDestinationStatus,
    removeDestination,
  } = useDestinationContext();
  const [selectedFilter, setSelectedFilter] =
    useState<DestinationFilter>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [selectedSort, setSelectedSort] = useState<DestinationSort>("default");
  const [destinationToDelete, setDestinationToDelete] = useState<{
    id: number;
    title: string;
  } | null>(null);

  const [activeHighlightDestination, setActiveHighlightDestination] =
    useState<Destination | null>(null);
  const [highlightsByDestination, setHighlightsByDestination] = useState<
    Record<number, string[]>
  >({});
  const [isHighlightsLoading, setIsHighlightsLoading] = useState(false);
  const [highlightsError, setHighlightsError] = useState<string | null>(null);
  const highlightsRequestId = useRef(0);

  const handleExploreWithAI = async (
    destination: Destination,
    forceRefresh = false,
  ) => {
    const requestId = ++highlightsRequestId.current;
    setActiveHighlightDestination(destination);
    setHighlightsError(null);

    const cachedHighlights = highlightsByDestination[destination.id];
    if (!forceRefresh && cachedHighlights?.length) {
      setIsHighlightsLoading(false);
      return;
    }

    setIsHighlightsLoading(true);
    try {
      const result = await fetchDestinationHighlights(
        destination.title,
        destination.country,
      );
      if (requestId === highlightsRequestId.current) {
        setHighlightsByDestination((current) => ({
          ...current,
          [destination.id]: result,
        }));
      }
    } catch (requestError) {
      if (requestId === highlightsRequestId.current) {
        setHighlightsError(
          requestError instanceof Error
            ? requestError.message
            : "Something went wrong. Please try again.",
        );
      }
    } finally {
      if (requestId === highlightsRequestId.current) {
        setIsHighlightsLoading(false);
      }
    }
  };

  const closeHighlights = () => {
    highlightsRequestId.current += 1;
    setActiveHighlightDestination(null);
    setIsHighlightsLoading(false);
    setHighlightsError(null);
  };

  const retryHighlights = () => {
    if (activeHighlightDestination) {
      void handleExploreWithAI(activeHighlightDestination, true);
    }
  };

  const clearFilters = () => {
    setSelectedFilter("all");
    setSearchTerm("");
    setSelectedSort("default");
  };

  const handleDeleteDestination = (id: number, title: string) => {
    setDestinationToDelete({ id, title });
  };

  const confirmDeleteDestination = () => {
    if (!destinationToDelete) return;

    removeDestination(destinationToDelete.id);
    setDestinationToDelete(null);
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  useEffect(() => {
    if (!destinationToDelete) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDestinationToDelete(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [destinationToDelete]);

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
    <main className="min-h-screen bg-[#f7f8f5] text-slate-900">
      <div className="mx-auto max-w-[1440px] px-4 pb-16 pt-5 sm:px-6 lg:px-10">
        <header className="flex items-center justify-between">
          <BrandLogo />

          <div className="hidden items-center gap-7 text-sm font-medium text-slate-500 md:flex">
            <a
              href="#destinations"
              className="transition-colors hover:text-[#1d5948]"
            >
              Discover
            </a>
            <Link
              to="/bucket-list"
              className="inline-flex items-center gap-2 rounded-full border border-[#dce5dc] bg-[#edf3e9] px-4 py-2 font-semibold text-[#183f35] shadow-sm transition-all duration-200 hover:border-[#c6d8c8] hover:bg-[#e4eee2] hover:text-[#102f29]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className="h-4 w-4"
              >
                <path
                  d="M5 3.75h10a.75.75 0 0 1 .75.75v12l-5.75-3.25L4.25 16.5v-12A.75.75 0 0 1 5 3.75Z"
                  stroke="currentColor"
                  strokeWidth="1.45"
                  strokeLinejoin="round"
                />
                <path
                  d="m7.5 7.5 2.5 2.1 2.5-2.1"
                  stroke="#A87943"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Your bucket list
            </Link>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <a
              href="#destinations"
              className="rounded-full border border-[#dce5dc] bg-white px-3 py-2 text-[11px] font-semibold text-[#315c45] shadow-sm transition hover:border-[#c6d8c8] hover:bg-[#f4f8f2]"
            >
              Explore
            </a>
            <Link
              to="/bucket-list"
              aria-label="Your bucket list"
              title="Your bucket list"
              className="grid h-9 w-9 place-items-center rounded-full border border-[#dce5dc] bg-[#edf3e9] text-[#183f35] shadow-sm transition hover:border-[#c6d8c8] hover:bg-[#e4eee2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#91aa96]"
            >
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                <path
                  d="M5 3.75h10a.75.75 0 0 1 .75.75v12l-5.75-3.25L4.25 16.5v-12A.75.75 0 0 1 5 3.75Z"
                  stroke="currentColor"
                  strokeWidth="1.45"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </header>

        <section className="relative mt-7 overflow-hidden rounded-[2rem] bg-[#183f35] shadow-[0_24px_70px_rgba(24,63,53,0.16)]">
          <img
            src="/images/queenstown.png"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#102f29] via-[#183f35]/95 to-[#183f35]/55" />
          <div className="absolute -right-16 -top-24 h-80 w-80 rounded-full bg-[#e9c78e]/15 blur-3xl" />
          <div className="absolute -bottom-40 left-1/3 h-72 w-72 rounded-full bg-teal-200/10 blur-3xl" />

          <div className="relative grid gap-8 px-6 py-9 sm:px-10 sm:py-11 lg:grid-cols-[1.3fr_0.7fr] lg:items-end lg:px-14 lg:py-12">
            <div className="max-w-3xl animate-hero-in">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#f3d6a2] backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f3d6a2] shadow-[0_0_12px_#f3d6a2]" />
                A little space for big dreams
              </span>
              <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.04] tracking-[-0.055em] text-white sm:text-5xl lg:text-7xl">
                The world is yours
                <span className="block font-serif font-normal italic tracking-[-0.04em] text-[#efcc91]">
                  to wander.
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
                Keep every someday somewhere. Discover places that move you,
                dream up your next escape, and build a bucket list worth looking
                back on.
              </p>
              <a
                href="#destinations"
                className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#f1d39e] px-6 py-3.5 text-sm font-bold text-[#173d33] shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl"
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
              <div className="w-full max-w-xs rounded-[1.5rem] border border-white/20 bg-white/[0.09] p-5 shadow-2xl shadow-black/10 backdrop-blur-md sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/55">
                    Your inspiration board
                  </span>
                  <span className="text-[#f1d39e]">✦</span>
                </div>
                <div className="mt-6 flex items-end gap-3">
                  <span className="text-6xl font-semibold leading-none tracking-[-0.07em] text-white">
                    {String(destinations.length).padStart(2, "0")}
                  </span>
                  <span className="pb-1 text-sm leading-5 text-white/65">
                    places to
                    <br />
                    fall in love with
                  </span>
                </div>
                <div className="my-5 h-px bg-white/15" />
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-white/55">
                    The adventure starts here
                  </span>
                  <span className="whitespace-nowrap font-semibold text-[#f1d39e]">
                    Let’s go ↗
                  </span>
                </div>
                <div className="mt-5 flex -space-x-3">
                  {destinations.slice(0, 3).map((destination) => (
                    <img
                      key={destination.id}
                      src={destination.imageUrl}
                      alt={destination.title}
                      title={destination.title}
                      className="h-10 w-10 rounded-full border-2 border-[#21483d] object-cover"
                    />
                  ))}
                  {destinations.length > 3 && (
                    <span
                      className="grid h-10 w-10 place-items-center rounded-full border-2 border-[#21483d] bg-[#f1d39e] text-[10px] font-extrabold text-[#173d33]"
                      title={`${destinations.length - 3} more destinations`}
                    >
                      +{destinations.length - 3}
                    </span>
                  )}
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
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#eadfc9] bg-[#fbf5e9] px-3.5 py-2 text-xs font-semibold text-[#806338]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#d8ac68]" />
                {destinations.length} destinations
              </span>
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
            resultCount={sortedDestinations.length}
            selectedFilter={selectedFilter}
            setSelectedFilter={setSelectedFilter}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedSort={selectedSort}
            setSelectedSort={setSelectedSort}
            onClearFilters={clearFilters}
          />

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_340px] xl:items-start">
            <div className="order-2 min-w-0 xl:order-1">
          {activeHighlightDestination && (
            <DestinationHighlightsPanel
              destination={activeHighlightDestination}
              highlights={highlightsByDestination[activeHighlightDestination.id] ?? []}
              isLoading={isHighlightsLoading}
              error={highlightsError}
              onClose={closeHighlights}
              onRetry={retryHighlights}
            />
          )}

          {sortedDestinations.length > 0 ? (
            <div className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 2xl:grid-cols-3">
              {sortedDestinations.map((destination, index) => (
                <DestinationCard
                  key={destination.id}
                  destination={destination}
                  index={index}
                  updateDestinationStatus={(id, status) => {
                    updateDestinationStatus(id, status);
                  }}
                  onDelete={() =>
                    handleDeleteDestination(destination.id, destination.title)
                  }
                  onExploreWithAI={handleExploreWithAI}
                />
              ))}
            </div>
          ) : (
            <div
              role="status"
              className="rounded-[1.5rem] border border-dashed border-[#d6dfd5] bg-white/75 px-6 py-12 text-center"
            >
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[#f1f6ef] text-2xl text-[#6b8b70]">
                {destinations.length > 0 ? "⌕" : "✦"}
              </span>
              <h3 className="mt-4 font-serif text-xl font-semibold text-[#183f35]">
                {destinations.length > 0
                  ? "No destinations found"
                  : "Your destination list is empty"}
              </h3>
              <p className="mx-auto mt-1 max-w-md text-xs leading-5 text-slate-400">
                {destinations.length > 0
                  ? "Try a different search or change your filters to see more places."
                  : "Add a destination above to start collecting places for your next adventure."}
              </p>
              {destinations.length > 0 && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-4 rounded-full border border-[#cbd9ce] bg-white px-4 py-2 text-xs font-semibold text-[#315c45] transition hover:bg-[#f1f6f0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#91aa96]"
                >
                  Clear all filters
                </button>
              )}
            </div>
          )}
            </div>
            <div className="order-1 min-w-0 xl:order-2">
              <CountryComparisonSection destinations={destinations} />
            </div>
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

        {destinationToDelete && (
          <div className="modal-backdrop fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-[#102c25]/55 p-4 backdrop-blur-md sm:p-6">
            <button
              type="button"
              aria-label="Cancel destination deletion"
              onClick={() => setDestinationToDelete(null)}
              className="absolute inset-0 h-full w-full cursor-default"
            />

            <section
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="delete-destination-title"
              aria-describedby="delete-destination-description"
              className="modal-panel relative z-10 w-full max-w-md overflow-hidden rounded-[1.75rem] border border-white/80 bg-white shadow-[0_30px_100px_rgba(7,25,20,0.32)]"
            >
              <div className="relative overflow-hidden bg-gradient-to-br from-[#fff7f4] via-[#fff2ee] to-[#f8e8e2] px-6 pb-6 pt-7 sm:px-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-16 h-44 w-44 rounded-full bg-[#e9b7ad]/25 blur-3xl"
                />
                <div className="relative flex items-start justify-between gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl border border-[#f0d0ca] bg-white/80 text-[#bd6570] shadow-sm">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-6 w-6"
                    >
                      <path
                        d="M4.5 7h15M9 7V4.8h6V7m3 0-.8 12H6.8L6 7m3.5 4v4.5m5-4.5v4.5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDestinationToDelete(null)}
                    aria-label="Close dialog"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#e8d7d1] bg-white/70 text-[#8f7771] transition hover:rotate-90 hover:bg-white hover:text-[#654d48] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#bd6570]"
                  >
                    <span aria-hidden="true" className="text-xl leading-none">×</span>
                  </button>
                </div>

                <div className="relative mt-5">
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#b47770]">
                    Remove destination
                  </p>
                  <h2
                    id="delete-destination-title"
                    className="mt-2 font-serif text-2xl font-semibold tracking-[-0.04em] text-[#183f35]"
                  >
                    Delete {destinationToDelete.title}?
                  </h2>
                  <p
                    id="delete-destination-description"
                    className="mt-2 text-sm leading-6 text-[#786d68]"
                  >
                    This will remove it from your destination list. It may also
                    disappear from trips and collections that include this place.
                  </p>
                </div>
              </div>

              <div className="flex flex-col-reverse gap-2.5 px-6 py-5 sm:flex-row sm:justify-end sm:px-8">
                <button
                  type="button"
                  onClick={() => setDestinationToDelete(null)}
                  className="rounded-full border border-[#e5e8e1] bg-white px-5 py-3 text-sm font-semibold text-[#52645a] transition-all duration-200 hover:border-[#cbd9ce] hover:bg-[#f7f9f5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#91aa96]"
                >
                  Keep destination
                </button>
                <button
                  type="button"
                  onClick={confirmDeleteDestination}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#b84f68] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#b84f68]/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#a9435c] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d98b9b] focus-visible:ring-offset-2"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="h-4 w-4"
                  >
                    <path
                      d="M4.5 6h11M8 6V4.5h4V6m2.5 0-.6 9.1a1 1 0 0 1-1 .9H7.1a1 1 0 0 1-1-.9L5.5 6m3 2.5v4.5m3-4.5v4.5"
                      stroke="currentColor"
                      strokeWidth="1.45"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Delete destination
                </button>
              </div>
            </section>
          </div>
        )}
      </div>
    </main>
  );
}

export default App;
