import { useEffect, useState } from "react";
import type { Trip, TripStatus } from "../types/trips";

const STORAGE_KEY = "wanderlist-trips";
export const useTrips = () => {
  const [trips, setTrips] = useState<Trip[]>(() => {
    const storedTrips = localStorage.getItem(STORAGE_KEY);
    if (storedTrips) {
      try {
        const parsedTrips = JSON.parse(storedTrips);
        if (Array.isArray(parsedTrips)) {
          return parsedTrips;
        }
      } catch (error) {
        console.error("Error parsing stored trips:", error);
      }
    }
    return [];
  });

  // Persist trips to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
  }, [trips]);

  const addTrip = (newTrip: Omit<Trip, "id">) => {
    setTrips((prevTrips) => {
      const nextId = Math.max(0, ...prevTrips.map((trip) => trip.id)) + 1;

      return [...prevTrips, { ...newTrip, id: nextId }];
    });
  };

  const updateTripStatus = (id: number, status: TripStatus) => {
    setTrips((prevTrips) =>
      prevTrips.map((trip) => (trip.id === id ? { ...trip, status } : trip)),
    );
  };

  return { trips, addTrip, updateTripStatus };
};
