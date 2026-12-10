export type Destination = {
  id: number;
  title: string;
  country: string;
  imageUrl: string;
  status?: "visited" | "wishlist" | "none";
};

export type DestinationSort = "default" | "az" | "za";

export type DestinationFilter = "all" | "wishlist" | "visited" | "unmarked";

export const destinations: Destination[] = [
  {
    id: 1,
    title: "Bangkok",
    country: "Thailand",
    imageUrl: "/images/bangkok.png",
    status: "none",
  },
  {
    id: 2,
    title: "Hong Kong",
    country: "Hong Kong",
    imageUrl: "/images/hong-kong.png",
    status: "none",
  },
  {
    id: 3,
    title: "London",
    country: "United Kingdom",
    imageUrl: "/images/london.png",
    status: "none",
  },
  {
    id: 4,
    title: "Macau",
    country: "China",
    imageUrl: "/images/macau.png",
    status: "none",
  },
  {
    id: 5,
    title: "Istanbul",
    country: "Türkiye",
    imageUrl: "/images/istanbul.png",
    status: "none",
  },
  {
    id: 6,
    title: "Dubai",
    country: "United Arab Emirates",
    imageUrl: "/images/dubai.png",
    status: "none",
  },
  {
    id: 7,
    title: "Mecca",
    country: "Saudi Arabia",
    imageUrl: "/images/mecca.png",
    status: "none",
  },
  {
    id: 8,
    title: "Antalya",
    country: "Türkiye",
    imageUrl: "/images/antalya.png",
    status: "none",
  },
  {
    id: 9,
    title: "Paris",
    country: "France",
    imageUrl: "/images/paris.png",
    status: "none",
  },
  {
    id: 10,
    title: "Kuala Lumpur",
    country: "Malaysia",
    imageUrl: "/images/kuala-lumpur.png",
    status: "none",
  },
  {
    id: 11,
    title: "Tokyo",
    country: "Japan",
    imageUrl: "/images/tokyo.png",
    status: "none",
  },
  {
    id: 12,
    title: "Rome",
    country: "Italy",
    imageUrl: "/images/rome.png",
    status: "none",
  },
  {
    id: 13,
    title: "Singapore",
    country: "Singapore",
    imageUrl: "/images/singapore.png",
    status: "none",
  },
  {
    id: 14,
    title: "New York City",
    country: "United States",
    imageUrl: "/images/new-york.png",
    status: "none",
  },
  {
    id: 15,
    title: "Barcelona",
    country: "Spain",
    imageUrl: "/images/barcelona.png",
    status: "none",
  },
  {
    id: 16,
    title: "Amsterdam",
    country: "Netherlands",
    imageUrl: "/images/amsterdam.png",
    status: "none",
  },
  {
    id: 17,
    title: "Prague",
    country: "Czechia",
    imageUrl: "/images/prague.png",
    status: "none",
  },
  {
    id: 18,
    title: "Venice",
    country: "Italy",
    imageUrl: "/images/venice.png",
    status: "none",
  },
  {
    id: 19,
    title: "Kyoto",
    country: "Japan",
    imageUrl: "/images/kyoto.png",
    status: "none",
  },
  {
    id: 20,
    title: "Bali",
    country: "Indonesia",
    imageUrl: "/images/bali.png",
    status: "none",
  },
  {
    id: 21,
    title: "Maldives",
    country: "Maldives",
    imageUrl: "/images/maldives.png",
    status: "none",
  },
  {
    id: 22,
    title: "Phuket",
    country: "Thailand",
    imageUrl: "/images/phuket.png",
    status: "none",
  },
  {
    id: 23,
    title: "Santorini",
    country: "Greece",
    imageUrl: "/images/santorini.png",
    status: "none",
  },
  {
    id: 24,
    title: "Swiss Alps",
    country: "Switzerland",
    imageUrl: "/images/swiss-alps.png",
    status: "none",
  },
  {
    id: 25,
    title: "Cappadocia",
    country: "Türkiye",
    imageUrl: "/images/cappadocia.png",
    status: "none",
  },
  {
    id: 26,
    title: "Marrakech",
    country: "Morocco",
    imageUrl: "/images/marrakech.png",
    status: "none",
  },
  {
    id: 27,
    title: "Cape Town",
    country: "South Africa",
    imageUrl: "/images/cape-town.png",
    status: "none",
  },
  {
    id: 28,
    title: "Sydney",
    country: "Australia",
    imageUrl: "/images/sydney.png",
    status: "none",
  },
  {
    id: 29,
    title: "Rio de Janeiro",
    country: "Brazil",
    imageUrl: "/images/rio-de-janeiro.png",
    status: "none",
  },
  {
    id: 30,
    title: "Queenstown",
    country: "New Zealand",
    imageUrl: "/images/queenstown.png",
    status: "none",
  },
];
