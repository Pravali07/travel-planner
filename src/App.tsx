import DestinationCard from "./components/DestinationCard";

function App() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">
          Explore destinations
        </h1>
        <DestinationCard />
      </div>
    </main>
  );
}

export default App;
