import { destinations } from "../data/destinations";
function DestinationCard() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {destinations.map((destination) => (
        <article
          key={destination.title}
          className="overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <img
            src={destination.imageUrl}
            alt={destination.title}
            className="h-52 w-full object-cover"
          />

          <div className="p-5">
            <h2 className="text-xl font-bold text-gray-900">
              {destination.title}
            </h2>
            <p className="mt-2 text-gray-600">{destination.country}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export default DestinationCard;
