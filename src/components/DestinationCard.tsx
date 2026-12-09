type DestinationCardProps = {
  city: string;
  country: string;
  imageUrl: string;
};

function DestinationCard({ city, country, imageUrl }: DestinationCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <img
        src={imageUrl}
        alt={`${city}, ${country}`}
        className="h-52 w-full object-cover"
      />

      <div className="p-5">
        <h2 className="text-xl font-bold text-gray-900">{city}</h2>

        <p className="mt-1 text-sm text-gray-500">{country}</p>
      </div>
    </article>
  );
}

export default DestinationCard;
