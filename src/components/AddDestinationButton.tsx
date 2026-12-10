import { useState } from "react";
import type { Destination } from "../data/destinations";
import AddDestinationModal from "./AddDestinationModal";

type AddNewDestinationButtonProps = {
  addDestination: (destination: Omit<Destination, "id">) => void;
};

export const AddNewDestinationButton = ({
  addDestination,
}: AddNewDestinationButtonProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isModalOpen}
        onClick={() => setIsModalOpen(true)}
        className="group inline-flex items-center gap-2 rounded-full bg-[#183f35] px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-emerald-950/10 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#245a49] hover:shadow-lg hover:shadow-emerald-950/15 active:translate-y-0 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d9b779] focus-visible:ring-offset-2"
      >
        <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/15 text-sm font-semibold leading-none transition-transform duration-300 group-hover:rotate-90 group-hover:bg-white/25">
          <span className="block -translate-y-px">+</span>
        </span>
        <span className="leading-none">Add destination</span>
      </button>

      {isModalOpen && (
        <AddDestinationModal
          onClose={() => setIsModalOpen(false)}
          addDestination={addDestination}
        />
      )}
    </>
  );
};
