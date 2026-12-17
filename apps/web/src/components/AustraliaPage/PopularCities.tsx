// @ts-nocheck
export function PopularCities({ cities }) {
  return (
    <div className="bg-white rounded-xl shadow-xs p-8 border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Popular Cities in Australia
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {cities.map((city) => (
          <a
            key={city}
            href={`/australia/${city.toLowerCase()}`}
            className="text-blue-600 hover:text-blue-800 hover:underline text-center p-3 rounded-lg hover:bg-blue-50 transition-colors"
          >
            {city}
          </a>
        ))}
      </div>
    </div>
  );
}
