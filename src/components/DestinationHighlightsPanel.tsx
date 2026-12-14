import type { Destination } from "../data/destinations";

type DestinationHighlightsPanelProps = {
  destination: Destination;
  highlights: string[];
  isLoading: boolean;
  error: string | null;
  onClose: () => void;
  onRetry: () => void;
};

function DestinationHighlightsPanel({
  destination,
  highlights,
  isLoading,
  error,
  onClose,
  onRetry,
}: DestinationHighlightsPanelProps) {
  return (
    <section className="mb-6 overflow-hidden rounded-[1.5rem] border border-[#e3e9df] bg-white shadow-[0_8px_28px_rgba(24,63,53,0.055)]" aria-live="polite">
      <div className="grid md:grid-cols-[190px_minmax(0,1fr)]">
        <div className="relative min-h-[145px] overflow-hidden bg-[#e7ede4] md:min-h-full">
          <img
            src={destination.imageUrl}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#102c25]/75 via-[#102c25]/10 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/75">
              {destination.country}
            </p>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-white">
              {destination.title}
            </h3>
          </div>
        </div>

        <div className="min-w-0 p-4 sm:p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.19em] text-[#a17b43]">
                AI travel highlights
              </p>
              <p className="mt-1 text-sm text-[#718075]">
                A few ideas to get your trip inspiration started.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close destination highlights"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#e5ebe1] text-[#809083] transition hover:border-[#cbd9c8] hover:bg-[#f5f8f2] hover:text-[#315c45] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#91aa96]"
            >
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="mt-4">
            {isLoading ? (
              <div className="grid gap-2.5 sm:grid-cols-2" aria-label="Loading highlights">
                {[0, 1, 2, 3, 4].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-xl border border-[#edf0e8] bg-[#fbfcf9] px-3 py-3">
                    <span className="h-7 w-7 shrink-0 animate-pulse rounded-lg bg-[#e9efe5]" />
                    <span className={`h-2.5 animate-pulse rounded-full bg-[#e9eee5] ${item % 2 === 0 ? "w-4/5" : "w-3/5"}`} />
                  </div>
                ))}
              </div>
            ) : error ? (
              <div role="alert" className="rounded-xl border border-[#f0deda] bg-[#fff8f6] px-4 py-3">
                <p className="text-sm text-[#9b5c55]">{error}</p>
                <button
                  type="button"
                  onClick={onRetry}
                  className="mt-2 text-xs font-bold text-[#527b5c] underline underline-offset-4 hover:text-[#315c45]"
                >
                  Try again
                </button>
              </div>
            ) : (
              <ol className="grid gap-2.5 sm:grid-cols-2">
                {highlights.map((highlight, index) => (
                  <li
                    key={`${destination.id}-highlight-${index}`}
                    className="flex items-start gap-3 rounded-xl border border-[#edf0e8] bg-[#fbfcf9] px-3 py-3"
                  >
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[#eef3e9] text-[10px] font-bold text-[#6b856b]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="pt-1 text-xs leading-5 text-[#59695f]">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default DestinationHighlightsPanel;
