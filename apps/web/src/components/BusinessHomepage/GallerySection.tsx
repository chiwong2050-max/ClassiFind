// @ts-nocheck
export function GallerySection({ photos }) {
  if (!photos || photos.length === 0) return null;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 mb-8 border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Gallery</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {photos.map((photo, index) => (
          <img
            key={index}
            src={photo}
            alt={`Service photo ${index + 1}`}
            className="w-full h-48 object-cover rounded-lg shadow-md"
          />
        ))}
      </div>
    </div>
  );
}
