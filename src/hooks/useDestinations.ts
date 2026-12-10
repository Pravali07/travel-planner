import { useState } from "react";
import { destinations as initialDestinations } from "../data/destinations";
import type { Destination } from "../data/destinations";

export const useDestinations = () => {
  const [destinations, setDestinations] =
    useState<Destination[]>(initialDestinations);

  const addDestination = (newDestination: Omit<Destination, "id">) => {
    setDestinations((prevDestinations) => {
      const nextId =
        Math.max(0, ...prevDestinations.map((destination) => destination.id)) +
        1;

      return [...prevDestinations, { ...newDestination, id: nextId }];
    });
  };

  return { destinations, addDestination };
};
