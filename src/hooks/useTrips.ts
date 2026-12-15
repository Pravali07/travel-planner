import { useEffect, useState } from "react";
import type { Trip, TripStatus } from "../types/trips";

const STORAGE_KEY = "wanderlist-trips";

export const useTrips = () => {
  const [trips, setTrips] = useState<Trip[]>(() => {
    const storedTrips = localStorage.getItem(STORAGE_KEY);

    if (storedTrips) {
      try {
        const parsedTrips: unknown = JSON.parse(storedTrips);

        if (Array.isArray(parsedTrips)) {
          // Keep trips created before destination selection was introduced compatible.
          return parsedTrips.map((trip) => ({
            ...trip,
            destinationIds: Array.isArray(trip.destinationIds)
              ? trip.destinationIds
              : [],
          })) as Trip[];
        }
      } catch (error) {
        console.error("Error parsing stored trips:", error);
      }
    }

    return [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
  }, [trips]);

  const addTrip = (newTrip: Omit<Trip, "id">) => {
    setTrips((previousTrips) => {
      const nextId =
        Math.max(0, ...previousTrips.map((trip) => trip.id)) + 1;

      return [...previousTrips, { ...newTrip, id: nextId }];
    });
  };

  const updateTrip = (id: number, updatedTrip: Omit<Trip, "id">) => {
    setTrips((previousTrips) =>
      previousTrips.map((trip) =>
        trip.id === id ? { ...updatedTrip, id } : trip,
      ),
    );
  };

  const deleteTrip = (id: number) => {
    setTrips((previousTrips) =>
      previousTrips.filter((trip) => trip.id !== id),
    );
  };

  const updateTripStatus = (id: number, status: TripStatus) => {
    setTrips((previousTrips) =>
      previousTrips.map((trip) =>
        trip.id === id ? { ...trip, status } : trip,
      ),
    );
  };

  return { trips, addTrip, updateTrip, deleteTrip, updateTripStatus };
};
