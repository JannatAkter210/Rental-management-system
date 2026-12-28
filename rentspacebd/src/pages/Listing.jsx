import { useState, useEffect } from "react";
import axiosInstance from "../api/axiosInstance";
import PropertyCard from "../components/PropertyCard";
import Loader from "../components/ui/Loader";

const Listing = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("All");

  useEffect(() => {
    const fetchListings = async () => {
      setLoading(true);
      try {
        const res = await axiosInstance.get("/listings", {
          params: { search, type: selectedType },
        });
        setProperties(res.data.listings || []);
      } catch (err) {
        console.error("Failed to fetch listings:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchListings();
  }, [search, selectedType]);

  // Delete Property Function (Backend + State)
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Is this room rented out? Do you want to delete it?");
    if (!confirmDelete) return;

    try {
      await axiosInstance.delete(`/listings/${id}`);
      // Remove from UI immediately
      setProperties((prev) => prev.filter((item) => item._id !== id));
      alert("Property deleted successfully!");
    } catch (err) {
      console.error("Failed to delete property:", err);
      alert("Failed to delete property. Please try again.");
    }
  };

  return (
    <div className="space-y-8">
      {/* Header & Filter Bar */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Explore All Properties</h1>
          <p className="text-sm text-gray-500">Showing {properties.length} available spaces from database</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <input
            type="text"
            placeholder="Search location (e.g. Mirpur)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 px-4 py-2 rounded-lg focus:outline-none focus:border-blue-500 w-full sm:w-64"
          />
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="border border-gray-300 px-4 py-2 rounded-lg focus:outline-none focus:border-blue-500 bg-white"
          >
            <option value="All">All Categories</option>
            <option value="Family">Family</option>
            <option value="Bachelor">Bachelor</option>
            <option value="Sublet">Sublet</option>
            <option value="Commercial">Commercial</option>
          </select>
        </div>
      </div>

      {/* Property Grid */}
      {loading ? (
        <Loader />
      ) : properties.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {properties.map((property) => (
            <PropertyCard
              key={property._id}
              property={property}
              onDelete={handleDelete}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-xl border">
          <p className="text-gray-500 text-lg">No properties found. Try adding one from Dashboard!</p>
        </div>
      )}
    </div>
  );
};

export default Listing;
