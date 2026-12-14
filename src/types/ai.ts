export type CountryComparisonDetails = {
  name: string;
  attractions: string;
  culture: string;
  food: string;
  budget: string;
  bestFor: string;
};

export type CountryComparisonResult = {
  country1: CountryComparisonDetails;
  country2: CountryComparisonDetails;
  recommendation: string;
};
