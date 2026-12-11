import { useState, useEffect } from "react";
import { destinations as initialDestinations } from "../data/destinations";
import type { Destination } from "../data/destinations";

const STORAGE_KEY = "wanderlist-destinations";
export const useDestinations = () => {
  const [destinations, setDestinations] = useState<Destination[]>(() => {
    const storedDestinations = localStorage.getItem(STORAGE_KEY);
    if (storedDestinations) {
      try {
        const parsedDestinations = JSON.parse(storedDestinations);
        if (Array.isArray(parsedDestinations)) {
          return parsedDestinations;
        }
      } catch (error) {
        console.error("Error parsing stored destinations:", error);
      }
    }
    return initialDestinations;
  });

  // Persist destinations to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(destinations));
  }, [destinations]);

  const addDestination = (newDestination: Omit<Destination, "id">) => {
    setDestinations((prevDestinations) => {
      const nextId =
        Math.max(0, ...prevDestinations.map((destination) => destination.id)) +
        1;

      return [...prevDestinations, { ...newDestination, id: nextId }];
    });
  };

  const updateDestinationStatus = (
    id: number,
    status: "visited" | "wishlist" | "none",
  ) => {
    setDestinations((prevDestinations) =>
      prevDestinations.map((destination) =>
        destination.id === id ? { ...destination, status } : destination,
      ),
    );
  };

  const removeDestination = (id: number) => {
    setDestinations((previousDestinations) =>
      previousDestinations.filter((destination) => destination.id !== id),
    );
  };

  return {
    destinations,
    addDestination,
    updateDestinationStatus,
    removeDestination,
  };
};
