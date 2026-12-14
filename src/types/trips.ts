export type TripStatus = "planned" | "completed";

export type ActivityCategory =
  | "food"
  | "sightseeing"
  | "transport"
  | "shopping"
  | "accommodation"
  | "activity"
  | "other";

export type ItineraryActivity = {
  id: string;
  time: string;
  title: string;
  description: string;
  category: ActivityCategory;
  icon: string;
  isHighlight: boolean;
};

export type ItineraryDay = {
  id: string;
  label: string;
  title: string;
  date?: string;
  activities: ItineraryActivity[];
};

export type BudgetRange = {
  min: number;
  max: number;
};

export type TripBudget = {
  currency: string;
  travellers: number;
  perPerson: BudgetRange;
  groupTotal: BudgetRange;
  categories: {
    accommodation: BudgetRange;
    food: BudgetRange;
    transport: BudgetRange;
    activities: BudgetRange;
    miscellaneous: BudgetRange;
  };
  assumptions: string[];
  exclusions: string[];
};

export type Trip = {
  id: number;
  name: string;
  year: number;
  status: TripStatus;
  destinationIds: number[];
  startDate?: string;
  endDate?: string;
  itineraryText?: string;
  itineraryDays?: ItineraryDay[];
  budget?: TripBudget;
};
