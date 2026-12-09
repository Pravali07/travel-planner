import DestinationCard from "./components/DestinationCard";

function App() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">
          Explore destinations
        </h1>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <DestinationCard
            city="Paris"
            country="France"
            imageUrl="/images/paris.png"
          />

          <DestinationCard
            city="Tokyo"
            country="Japan"
            imageUrl="/images/tokyo.png"
          />

          <DestinationCard
            city="New York"
            country="USA"
            imageUrl="/images/new-york.png"
          />
        </div>
      </div>
    </main>
  );
}

export default App;
