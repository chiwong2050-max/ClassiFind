// @ts-nocheck
import { BusinessListItem } from "./BusinessListItem";

export function BusinessList({
  loading,
  filteredBusinesses,
  businesses,
  expandedBusiness,
  setExpandedBusiness,
  actionLoading,
  handleVerify,
  handleFeature,
  handleDelete,
}) {
  if (loading) {
    return (
      <div className="text-center py-12 bg-white rounded-xl shadow-sm">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p className="mt-4 text-gray-600">Loading businesses...</p>
      </div>
    );
  }

  if (filteredBusinesses.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-xl shadow-sm">
        <p className="text-gray-600">No businesses found</p>
      </div>
    );
  }

  return (
    <>
      <div className="mb-4">
        <p className="text-gray-600">
          Showing{" "}
          <span className="font-bold text-gray-900">
            {filteredBusinesses.length}
          </span>{" "}
          of {businesses.length} businesses
        </p>
      </div>

      <div className="space-y-4">
        {filteredBusinesses.map((business) => (
          <BusinessListItem
            key={business.id}
            business={business}
            expandedBusiness={expandedBusiness}
            setExpandedBusiness={setExpandedBusiness}
            actionLoading={actionLoading}
            handleVerify={handleVerify}
            handleFeature={handleFeature}
            handleDelete={handleDelete}
          />
        ))}
      </div>
    </>
  );
}
