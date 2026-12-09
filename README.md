# Travel Planner

A travel planning application built with **React, TypeScript, Vite, and Tailwind CSS**.

This project is being developed as a hands-on React and TypeScript learning project, with the goal of growing it into a polished portfolio application. It will evolve from a destination discovery UI into a place to explore destinations and plan trips.

## Current Features

- Responsive destination grid
- Reusable `DestinationCard` component
- Destination details passed through typed React props
- Tailwind CSS styling with responsive layouts and hover states
- Local destination images served from the `public/images` directory

The current version displays three sample destinations: Paris, Tokyo, and New York.

## Tech Stack

- **React 19** – UI components
- **TypeScript** – Static typing
- **Vite** – Development server and build tooling
- **Tailwind CSS v4** – Utility-first styling

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Installation

Clone the repository:

```bash
git clone git@github-personal:Pravali07/travel-planner.git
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

Vite will print the local URL in the terminal (typically `http://localhost:5173`).

## Project Structure

```text
travel-planner/
├── public/
│   └── images/
├── src/
│   ├── components/
│   │   └── DestinationCard.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Roadmap

Planned areas of development include:

- Load destination data from an API
- Add destination search and filtering
- Add trip creation and itinerary planning
- Save favourite destinations and persist user selections
- Add routing and individual destination pages
- Add loading, empty, and error states
- Add tests and production-ready project workflows

The roadmap will be implemented incrementally; features listed here are planned, not part of the current version yet.

## Development

Run the TypeScript compiler in check-only mode:

```bash
npx tsc --noEmit
```

## License

No open-source license has been selected for this project yet.
