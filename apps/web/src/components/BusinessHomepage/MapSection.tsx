// @ts-nocheck
export function MapSection({ business }) {
  const country = business.country || "Australia";
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-8 border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Location</h2>
      <div
        className="bg-gray-100 rounded-lg overflow-hidden"
        style={{ height: "300px" }}
      >
        <iframe
          width="100%"
          height="100%"
          frameBorder="0"
          style={{ border: 0 }}
          src={`https://www.google.com/maps/embed/v1/place?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&q=${encodeURIComponent(business.city + ", " + country)}`}
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}
