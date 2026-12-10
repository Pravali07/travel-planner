import type { FormEvent } from "react";
import { useState } from "react";
import type { Destination } from "../data/destinations";

type AddDestinationModalProps = {
  onClose: () => void;
  addDestination: (destination: Omit<Destination, "id">) => void;
};

function AddDestinationModal({
  onClose,
  addDestination,
}: AddDestinationModalProps) {
  const [title, setTitle] = useState("");
  const [country, setCountry] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!title.trim() || !country.trim() || !imageUrl.trim()) {
      return;
    }

    addDestination({
      title: title.trim(),
      country: country.trim(),
      imageUrl: imageUrl.trim(),
    });

    setTitle("");
    setCountry("");
    setImageUrl("");
    onClose();
  };

  return (
    <div className="modal-backdrop fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-slate-950/55 p-4 backdrop-blur-md sm:p-6">
      <button
        type="button"
        aria-label="Close add destination dialog"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default"
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-destination-title"
        className="modal-panel relative z-10 my-auto w-full max-w-xl overflow-hidden rounded-[1.75rem] border border-white/70 bg-white shadow-[0_30px_100px_rgba(7,25,20,0.32)]"
      >
        <div className="relative overflow-hidden bg-[#183f35] px-6 pb-7 pt-6 text-white sm:px-8 sm:pb-8 sm:pt-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-20 h-56 w-56 rounded-full bg-[#e8c68e]/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/3 h-40 w-40 rounded-full bg-emerald-200/10 blur-2xl"
          />

          <div className="relative flex items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-[#f1d39e] backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f1d39e]" />
                Your next adventure
              </span>

              <h2
                id="add-destination-title"
                className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                Add a destination
              </h2>
              <p className="mt-2 max-w-sm text-sm leading-6 text-white/65">
                Every great journey starts somewhere. Save another place for
                the story you have yet to tell.
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 text-white/75 transition-all duration-300 hover:rotate-90 hover:border-white/40 hover:bg-white/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f1d39e]"
            >
              <span aria-hidden="true" className="text-lg leading-none">
                ×
              </span>
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 px-6 py-6 sm:px-8 sm:py-8">
          <div className="space-y-1.5">
            <label
              htmlFor="destination-title"
              className="block text-xs font-bold tracking-wide text-slate-700"
            >
              Destination name
            </label>
            <input
              id="destination-title"
              type="text"
              placeholder="e.g. Santorini"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-[#6d9881] focus:bg-white focus:ring-4 focus:ring-[#dcebe1]"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="destination-country"
              className="block text-xs font-bold tracking-wide text-slate-700"
            >
              Country
            </label>
            <input
              id="destination-country"
              type="text"
              placeholder="e.g. Greece"
              value={country}
              onChange={(event) => setCountry(event.target.value)}
              required
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-[#6d9881] focus:bg-white focus:ring-4 focus:ring-[#dcebe1]"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="destination-image"
              className="block text-xs font-bold tracking-wide text-slate-700"
            >
              Image URL
            </label>
            <input
              id="destination-image"
              type="text"
              placeholder="Paste an image URL"
              value={imageUrl}
              onChange={(event) => setImageUrl(event.target.value)}
              required
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-[#6d9881] focus:bg-white focus:ring-4 focus:ring-[#dcebe1]"
            />
            <p className="text-[11px] leading-5 text-slate-400">
              Use a direct link to an image so it can appear on your destination
              card.
            </p>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition-all duration-200 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#183f35] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-950/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#245a49] hover:shadow-xl hover:shadow-emerald-950/20 active:translate-y-0 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d9b779] focus-visible:ring-offset-2"
            >
              Add to my list
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default AddDestinationModal;
