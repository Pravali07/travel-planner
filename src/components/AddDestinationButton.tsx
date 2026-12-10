import AddDestinationModal from "./AddDestinationModal";
import { useState } from "react";
import type { Destination } from "../data/destinations";
type addNewDestinationProps = {
  addDestination: (destination: Omit<Destination, "id">) => {};
};
export const AddNewDestinationButton = ({
  addDestination,
}: addNewDestinationProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <>
      <button
        className="rounded-full bg-[#183f35] px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-emerald-950/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#245a49] hover:shadow-lg cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
        onClick={() => setIsModalOpen(true)}
      >
        + Add Destination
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
