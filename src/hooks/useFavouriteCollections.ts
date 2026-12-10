import { useEffect, useState } from "react";
import type { FavouriteCollection } from "../types/collections";

const STORAGE_KEY = "wanderlist-favourite-collections";

export const useFavouriteCollections = () => {
  const [collections, setCollections] = useState<FavouriteCollection[]>(() => {
    const storedCollections = localStorage.getItem(STORAGE_KEY);

    if (storedCollections) {
      try {
        const parsedCollections: unknown = JSON.parse(storedCollections);
        if (Array.isArray(parsedCollections)) {
          return parsedCollections as FavouriteCollection[];
        }
      } catch (error) {
        console.error("Error parsing favourite collections:", error);
      }
    }

    return [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(collections));
  }, [collections]);

  const addCollection = (newCollection: Omit<FavouriteCollection, "id">) => {
    setCollections((previousCollections) => {
      const nextId =
        Math.max(0, ...previousCollections.map((collection) => collection.id)) +
        1;

      return [...previousCollections, { ...newCollection, id: nextId }];
    });
  };

  const updateCollection = (
    id: number,
    updatedCollection: Omit<FavouriteCollection, "id">,
  ) => {
    setCollections((previousCollections) =>
      previousCollections.map((collection) =>
        collection.id === id ? { ...updatedCollection, id } : collection,
      ),
    );
  };

  const deleteCollection = (id: number) => {
    setCollections((previousCollections) =>
      previousCollections.filter((collection) => collection.id !== id),
    );
  };

  return { collections, addCollection, updateCollection, deleteCollection };
};
