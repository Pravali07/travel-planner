import { useState, type FormEvent } from "react";
import type { Destination } from "../data/destinations";
import type { Trip } from "../types/trips";

type AddTripModalProps = {
  onClose: () => void;
  destinations: Destination[];
  addTrips: (trip: Omit<Trip, "id">) => void;
};
export const AddTripModal = ({
  onClose,
  destinations,
  addTrips,
}: AddTripModalProps) => {
  const [tripName, setTripName] = useState("");
  const [year, setYear] = useState(0);
  const [selectedDestinations, setSelectedDestinations] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    addTrips({
      name: tripName,
      year: year,
      status: "completed",
    });

    setTripName("");
    setYear(0);
    setSelectedDestinations("");
    onClose();
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg">
        <h2 className="mb-4 text-xl font-semibold">Add New Trip</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label
              htmlFor="tripName"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Trip Name
            </label>
            <input
              type="text"
              id="tripName"
              name="tripName"
              className="w-full rounded border border-gray-300 p-2 focus:border-blue-500 focus:ring focus:ring-blue-200"
              value={tripName}
              onChange={(event) => setTripName(event.target.value)}
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="tripYear"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Year
            </label>
            <input
              type="number"
              id="tripYear"
              name="tripYear"
              className="w-full rounded border border-gray-300 p-2 focus:border-blue-500 focus:ring focus:ring-blue-200"
              value={year}
              onChange={(event) => setYear(parseInt(event.target.value, 0))}
            />
          </div>
          <div className="mb-4">
            <label
              htmlFor="destination"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Destination
            </label>
            <select
              onChange={(event) => setSelectedDestinations(event.target.value)}
            >
              {destinations.map((destination) => (
                <option key={destination.id} value={destination.id}>
                  {destination.title}
                </option>
              ))}
            </select>
          </div>
          <div className="flex justify-end">
            <button
              onClick={onClose}
              className="rounded border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring focus:ring-blue-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 focus:outline-none focus:ring focus:ring-blue-200"
            >
              Add Trip
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
