import { createContext, useContext, type ReactNode } from "react";
import { useTrips } from "../hooks/useTrips";

type TripProviderProps = {
  children: ReactNode;
};

type TripContextType = ReturnType<typeof useTrips>;

const TripContext = createContext<TripContextType | undefined>(undefined);

export const TripProvider = ({ children }: TripProviderProps) => {
  const tripsData = useTrips();
  return (
    <TripContext.Provider value={tripsData}>{children}</TripContext.Provider>
  );
};

export const useTripsContext = (): TripContextType => {
  const context = useContext(TripContext);

  if (context === undefined) {
    throw new Error("useTripContext must be used within a TripProvider");
  }
  return context;
};
