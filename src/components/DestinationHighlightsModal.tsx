import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { Destination } from "../data/destinations";

type DestinationHighlightsModalProps = {
  destination: Destination;
  highlights: string[];
  isLoading: boolean;
  error: string | null;
  onClose: () => void;
  onRetry: () => void;
};

function DestinationHighlightsModal({
  destination,
  highlights,
  isLoading,
  error,
  onClose,
  onRetry,
}: DestinationHighlightsModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement as HTMLElement | null;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [onClose]);

  const content = (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center overflow-y-auto bg-[#102c25]/65 p-3 backdrop-blur-sm animate-[fade-up_180ms_ease-out]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="destination-highlights-title"
        aria-describedby="destination-highlights-description"
        className="relative my-auto w-full max-w-xl overflow-hidden rounded-[1.75rem] border border-white/70 bg-[#fffefa] shadow-[0_30px_100px_rgba(5,25,18,0.38)]"
      >
        <div className="relative h-44 overflow-hidden bg-[#dfe8dc] sm:h-52">
          <img
            src={destination.imageUrl}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#102c25]/90 via-[#102c25]/25 to-[#102c25]/10" />

          <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#102c25]/45 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md">
            <span className="text-[#f1d39e]">✦</span>
            Travel inspiration
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close destination highlights"
            className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/35 bg-[#102c25]/40 text-white backdrop-blur-md transition hover:rotate-90 hover:bg-white hover:text-[#183f35] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
              <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </button>

          <div className="absolute bottom-5 left-5 right-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70">
              {destination.country}
            </p>
            <h2
              id="destination-highlights-title"
              className="mt-1 font-serif text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl"
            >
              {destination.title}
            </h2>
          </div>
        </div>

        <div className="px-5 pb-5 pt-5 sm:px-7 sm:pb-7">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#a17b43]">
                A few ideas for your trip
              </p>
              <p
                id="destination-highlights-description"
                className="mt-1 text-sm text-[#718075]"
              >
                Five little reasons to add this place to your list.
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-[#e8ecdf] bg-[#f5f7ef] px-2.5 py-1 text-[10px] font-semibold text-[#71836e]">
              {isLoading ? "Thinking…" : "5 highlights"}
            </span>
          </div>

          <div className="mt-5">
            {isLoading ? (
              <div className="space-y-3" aria-label="Loading destination highlights" aria-live="polite">
                {[0, 1, 2, 3, 4].map((item) => (
                  <div key={item} className="flex items-center gap-4 rounded-2xl border border-[#edf0e8] bg-white px-4 py-3.5">
                    <span className="h-8 w-8 shrink-0 animate-pulse rounded-xl bg-[#edf2e9]" />
                    <span className={`h-2.5 animate-pulse rounded-full bg-[#edf0e8] ${item % 2 === 0 ? "w-4/5" : "w-3/5"}`} />
                  </div>
                ))}
              </div>
            ) : error ? (
              <div role="alert" className="rounded-2xl border border-[#f0deda] bg-[#fff8f6] px-4 py-5">
                <p className="text-sm leading-6 text-[#9b5c55]">{error}</p>
                <button
                  type="button"
                  onClick={onRetry}
                  className="mt-3 rounded-full bg-[#183f35] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#285b49] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#91aa96] focus-visible:ring-offset-2"
                >
                  Try again
                </button>
              </div>
            ) : highlights.length > 0 ? (
              <ol className="space-y-2">
                {highlights.map((highlight, index) => (
                  <li
                    key={`${destination.id}-highlight-${index}`}
                    className="flex items-start gap-3.5 rounded-2xl border border-[#edf0e8] bg-white px-3.5 py-3 transition-colors hover:border-[#dce6d8] hover:bg-[#fbfcf8] sm:px-4"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#f2f5ed] font-serif text-sm font-semibold text-[#789078]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="pt-1.5 text-[13px] leading-5 text-[#53645a] sm:text-sm">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="rounded-2xl border border-[#edf0e8] bg-white px-4 py-5 text-sm text-slate-500">
                No highlights are available right now. Please try again.
              </p>
            )}
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[#edf0e8] pt-4">
            <span className="text-[10px] font-medium text-[#98a397]">
              A little inspiration for your next adventure
            </span>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[#dfe7dc] bg-[#f7f9f4] px-4 py-2 text-xs font-semibold text-[#42634b] transition hover:border-[#cbd9c8] hover:bg-[#edf4e9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#91aa96] focus-visible:ring-offset-2"
            >
              Done
            </button>
          </div>
        </div>
      </section>
    </div>
  );

  return createPortal(content, document.body);
}

export default DestinationHighlightsModal;
