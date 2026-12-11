import { createContext, useContext, type ReactNode } from "react";

import { useDestinations } from "../hooks/useDestinations";

type DestinationContextType = ReturnType<typeof useDestinations>;

const DestinationContext = createContext<DestinationContextType | undefined>(
  undefined,
);

type DestinationProviderProps = {
  children: ReactNode;
};

export const DestinationProvider = ({ children }: DestinationProviderProps) => {
  const destinationData = useDestinations();

  return (
    <DestinationContext.Provider value={destinationData}>
      {children}
    </DestinationContext.Provider>
  );
};

export const useDestinationContext = (): DestinationContextType => {
  const context = useContext(DestinationContext);

  if (context === undefined) {
    throw new Error(
      "useDestinationContext must be used within a DestinationProvider",
    );
  }

  return context;
};
