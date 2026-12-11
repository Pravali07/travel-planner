export type TripStatus = "planned" | "completed";

export type Trip = {
  id: number;
  name: string;
  year: number;
  status: TripStatus;
  destinationIds: number[];
  itineraryText?: string;
};
