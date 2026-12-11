import { createContext, useContext, type ReactNode } from "react";
import { useFavouriteCollections } from "../hooks/useFavouriteCollections";

type FavouriteCollectionContextType = ReturnType<
  typeof useFavouriteCollections
>;

type FavouriteCollectionProviderProps = {
  children: ReactNode;
};

const FavouriteCollectionContext = createContext<
  FavouriteCollectionContextType | undefined
>(undefined);

export const FavouriteCollectionProvider = ({
  children,
}: FavouriteCollectionProviderProps) => {
  const favouriteCollectionData = useFavouriteCollections();

  return (
    <FavouriteCollectionContext.Provider value={favouriteCollectionData}>
      {children}
    </FavouriteCollectionContext.Provider>
  );
};

export const useFavouriteCollectionsContext =
  (): FavouriteCollectionContextType => {
    const context = useContext(FavouriteCollectionContext);

    if (context === undefined) {
      throw new Error(
        "useFavouriteCollectionsContext must be used within a FavouriteCollectionProvider",
      );
    }

    return context;
  };
