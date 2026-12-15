# Wanderlist

A personal travel bucket list and trip planner built with **React, TypeScript, Vite, Tailwind CSS, and Express**. Save places you'd love to visit, organise trips, generate AI-powered travel plans, and keep track of the places you've explored.

## Live Application

- **Frontend:** [https://wanderlist-tan.vercel.app/](https://wanderlist-tan.vercel.app/)
- **Backend API:** [https://wanderlist-backend.vercel.app/](https://wanderlist-backend.vercel.app/)
- **API health check:** [https://wanderlist-backend.vercel.app/api/health](https://wanderlist-backend.vercel.app/api/health)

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
- Add and remove photo memories for completed trips; photo files are stored in IndexedDB in the current browser.
- Delete trips through an in-app confirmation modal. The trip's itinerary, budget, and saved photo memories are removed; its destinations remain in your list.

### Create favourite collections
- Create named collections for favourite destinations.
- Add destinations you've marked as favourites to a collection.
- Edit and delete collections.

### Keep your data
- Destination status, trips, structured itineraries, estimated budgets, and favourite collections are saved in the browser using `localStorage`.
- Trip photo files are stored as blobs in IndexedDB, separately from trip data, and remain available in the same browser on the same device.
- Removing an individual photo deletes it from IndexedDB. When a trip is deleted, Wanderlist removes its photo records before deleting the trip; if photo cleanup fails, the trip remains saved.
- Data currently stays in the browser where it was created; account-based cloud sync is not implemented yet.

## Architecture

Wanderlist is deployed as two separate Vercel projects from this repository:

| Application | Technology | Deployment |
| --- | --- | --- |
| Frontend | React, TypeScript, Vite | [wanderlist-tan.vercel.app](https://wanderlist-tan.vercel.app/) |
| Backend API | Node.js, Express | [wanderlist-backend.vercel.app](https://wanderlist-backend.vercel.app/) |
| AI provider | Google Gemini API | Called securely by the backend |

The frontend sends AI requests to the Express API. The Gemini API key is stored as a backend environment variable and is not included in the frontend bundle.

### API endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Check whether the API is running |
| `POST` | `/api/ai/highlights` | Generate destination highlights |
| `POST` | `/api/ai/compare` | Compare two countries |
| `POST` | `/api/ai/itinerary` | Generate a day-by-day itinerary and estimated budget |

## Tech Stack

### Frontend
- **React 19** – Component-based UI
- **TypeScript** – Static typing
- **Vite** – Development server and build tooling
- **Tailwind CSS v4** – Styling
- **React Router v7** – Client-side routing

### Backend and AI
- **Node.js** – JavaScript runtime
- **Express 5** – API server
- **Google Gemini API** – Destination highlights, country comparison, and itinerary generation
- **Vercel** – Frontend and backend hosting

## Getting Started

### Prerequisites

- Node.js
- npm
- A Google Gemini API key for AI features

### Installation

Clone the repository:

```bash
git clone https://github.com/Pravali07/travel-planner.git
cd travel-planner
```

Install and run the frontend:

```bash
npm install
npm run dev
```

Vite prints the local frontend URL in the terminal.

### Run the backend locally

Open a second terminal:

```bash
cd server
npm install
npm run dev
```

The API runs at `http://localhost:3001` by default.

Create a `server/.env` file for the backend settings:

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_gemini_model
```

Create a `.env.local` file in the repository root for the frontend API URL:

```env
VITE_API_BASE_URL=http://localhost:3001
```

Keep API keys and other secrets in environment files or your hosting provider's environment settings. Do not commit them to Git.

### Build the frontend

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

## Production Deployment

The frontend and backend are separate Vercel projects. Deployments are performed manually through the Vercel CLI; Git pushes do not automatically deploy the frontend.

### Frontend

Run from the repository root, which is linked to the frontend Vercel project:

```bash
vercel --prod
```

Set this production environment variable in the frontend Vercel project:

| Variable | Value |
| --- | --- |
| `VITE_API_BASE_URL` | `https://wanderlist-backend.vercel.app` |

### Backend

Run from the `server` directory, which is linked to the backend Vercel project:

```bash
cd server
vercel --prod
```

Configure these production environment variables in the backend Vercel project:

| Variable | Purpose |
| --- | --- |
| `GEMINI_API_KEY` | Gemini API key; keep this value secret |
| `GEMINI_MODEL` | Gemini model identifier |
| `FRONTEND_URL` | Production frontend origin, used for CORS |

The backend CORS configuration must allow the production frontend origin. After changing environment variables, redeploy the corresponding project for the changes to take effect.

Running `vercel` without `--prod` creates a Preview deployment. Use `vercel --prod` when you are ready to update Production.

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
├── server/
│   ├── index.js       # Express API and Gemini integrations
│   └── package.json   # Backend dependencies and scripts
├── src/
│   ├── components/    # Reusable UI components and modals
│   ├── data/          # Destination data and types
│   ├── hooks/         # Destination, trip, and collection hooks
│   ├── pages/         # Bucket list and trip details pages
│   ├── services/      # Frontend API services
│   ├── types/         # Trip and collection types
│   ├── App.tsx        # Destination discovery page
│   ├── index.css
│   └── main.tsx       # App entry point and routes
├── index.html
├── package.json
├── vercel.json
└── vite.config.ts
```

## What's Next

Planned enhancements include:

- Backend database, user authentication, and cloud sync
- Subscription and payment features

## License

No open-source license has been selected for this project yet.
