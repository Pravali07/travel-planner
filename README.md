# Wanderlist

A personal travel bucket list and trip planner built with **React, TypeScript, Vite, and Tailwind CSS**. Save places you'd love to visit, keep track of the ones you've explored, and organise destinations into trips and collections.

## Live Demo

**Explore Wanderlist:** [https://wanderlist-tan.vercel.app/](https://wanderlist-tan.vercel.app/)

## Features

### Discover destinations
- Browse a curated destination collection with destination cards and images.
- Add your own destinations.
- Search by city or country.
- Filter destinations by **All**, **Want to visit**, **Visited**, or **Unmarked**.
- Sort destinations alphabetically.
- Generate five concise destination highlights with Gemini AI.
- Compare two countries with an AI-generated side-by-side travel summary.

### Organise your trips
- Create trips and assign them a year.
- Add multiple destinations to a trip.
- Add optional start and end dates to a trip.
- Add a new destination while creating or editing a trip.
- Edit trip details and update trip status between planned and completed.
- Browse completed and upcoming trips grouped by year.
- Open an individual trip to view its destinations.
- Generate a date-based, day-by-day itinerary with Gemini AI.
- Get an estimated INR budget per person and for the full group in the same AI request.
- Paste an existing itinerary and parse it into a day-wise timeline.
- Edit day titles and individual activities, remove activities, and reorder them.
- Print the itinerary or save it as a PDF through the browser.

### Create favourite collections
- Create named collections for favourite destinations.
- Add destinations you've marked as favourites to a collection.
- Edit and delete collections.

### Keep your data
- Destination status, trips, structured itineraries, estimated budgets, and favourite collections are saved in the browser using `localStorage`.
- Data currently stays in the browser where it was created; account-based cloud sync is not implemented yet.

## Tech Stack

- **React 19** – Component-based UI
- **TypeScript** – Static typing
- **Vite** – Development server and build tooling
- **Tailwind CSS v4** – Styling
- **React Router v7** – Client-side routing
- **Axios** – HTTP requests

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/Pravali07/travel-planner.git
cd travel-planner
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Vite will print the local development URL in the terminal (typically `http://localhost:5173`).

### Build for production

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run a TypeScript check:

```bash
npx tsc --noEmit
```

## Application Routes

| Route | Description |
| --- | --- |
| `/` | Discover and manage destinations |
| `/bucket-list` | View trips and favourite collections |
| `/trips/:tripId` | View an individual trip |

## Project Structure

```text
travel-planner/
├── public/
│   └── images/
├── src/
│   ├── components/   # Reusable UI components and modals
│   ├── data/         # Destination data and types
│   ├── hooks/        # Destination, trip, and collection hooks
│   ├── pages/        # Bucket list and trip details pages
│   ├── types/        # Trip and collection types
│   ├── App.tsx       # Destination discovery page
│   ├── index.css
│   └── main.tsx      # App entry point and routes
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## What's Next

Planned enhancements include:

- Permanent photo storage for trip memories
- Backend database, user authentication, and cloud sync
- Subscription and payment features

## License

No open-source license has been selected for this project yet.
