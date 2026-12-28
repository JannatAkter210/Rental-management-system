import { useState, useEffect } from "react";
import {
  Building2,
  CalendarCheck,
  Trash2,
  CheckCircle2,
  XCircle,
  ShieldAlert,
  MapPin,
} from "lucide-react";
import axiosInstance from "../api/axiosInstance";
import Loader from "../components/ui/Loader";

const AdminDashboard = () => {
  const [properties, setProperties] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [activeTab, setActiveTab] = useState("properties");
  const [filterStatus, setFilterStatus] = useState("all"); // 'all' | 'pending'
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminData = async () => {
      setLoading(true);
      try {
        const [listingsResult, bookingsResult] = await Promise.allSettled([
          axiosInstance.get("/listings?all=true"),
          axiosInstance.get("/bookings"),
        ]);

        if (listingsResult.status === "fulfilled") {
          const data = listingsResult.value.data;
          setProperties(data.listings || data.data || []);
        } else {
          console.error("Listings fetch error:", listingsResult.reason);
        }

        if (bookingsResult.status === "fulfilled") {
          const bData = bookingsResult.value.data;
          setBookings(bData.bookings || bData.data || (Array.isArray(bData) ? bData : []));
        } else {
          console.error("Bookings fetch error:", bookingsResult.reason);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, []);

  // Approve Property Post
  const handleApproveProperty = async (id) => {
    try {
      await axiosInstance.patch(`/listings/${id}`, { status: "approved" });
      setProperties((prev) =>
        prev.map((item) => (item._id === id ? { ...item, status: "approved" } : item))
      );
      alert("Property approved and published live!");
    } catch (err) {
      console.error("Approve failed:", err);
      alert("Failed to approve property.");
    }
  };

  // Delete any property
  const handleDeleteProperty = async (id) => {
    if (!window.confirm("Are you sure you want to delete this property?")) return;
    try {
      await axiosInstance.delete(`/listings/${id}`);
      setProperties((prev) => prev.filter((item) => item._id !== id));
      alert("Property removed by Admin!");
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete property.");
    }
  };

  // Approve or Reject Booking Request
  const handleBookingStatus = async (id, status) => {
    try {
      await axiosInstance.patch(`/bookings/${id}`, { status });
      setBookings((prev) =>
        prev.map((b) => (b._id === id ? { ...b, status } : b))
      );
      alert(`Booking marked as ${status}!`);
    } catch (err) {
      console.error("Status update failed:", err);
      alert("Could not update booking status.");
    }
  };

  if (loading) return <Loader />;

  const displayedProperties =
    filterStatus === "pending"
      ? properties.filter((p) => p.status === "pending")
      : properties;

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-8 my-4">
      {/* Admin Header */}
      <div className="bg-gradient-to-r from-indigo-900 via-blue-900 to-slate-900 text-white p-6 sm:p-8 rounded-2xl shadow-md">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider bg-amber-400/20 text-amber-300 px-3 py-1 rounded-full">
          <ShieldAlert size={14} /> Admin Control Panel
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold mt-2">
          RentSpace BD Admin Dashboard
        </h1>
        <p className="text-blue-200 text-sm mt-1">
          Approve user property posts before they go live and manage tenant visit requests.
        </p>
      </div>

      {/* Clickable Overview Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div
          onClick={() => {
            setActiveTab("properties");
            setFilterStatus("all");
          }}
          className={`bg-white p-6 rounded-2xl border shadow-xs flex items-center gap-4 cursor-pointer transition hover:shadow-md ${
            activeTab === "properties" && filterStatus === "all"
              ? "border-blue-500 ring-2 ring-blue-100"
              : "border-gray-200"
          }`}
        >
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
            <Building2 size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Properties</p>
            <h3 className="text-2xl font-extrabold text-gray-800">{properties.length}</h3>
          </div>
        </div>

        <div
          onClick={() => {
            setActiveTab("properties");
            setFilterStatus("pending");
          }}
          className={`bg-white p-6 rounded-2xl border shadow-xs flex items-center gap-4 cursor-pointer transition hover:shadow-md ${
            activeTab === "properties" && filterStatus === "pending"
              ? "border-amber-500 ring-2 ring-amber-100"
              : "border-gray-200"
          }`}
        >
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Pending Property Posts</p>
            <h3 className="text-2xl font-extrabold text-gray-800">
              {properties.filter((p) => p.status === "pending").length}
            </h3>
          </div>
        </div>

        <div
          onClick={() => setActiveTab("bookings")}
          className={`bg-white p-6 rounded-2xl border shadow-xs flex items-center gap-4 cursor-pointer transition hover:shadow-md ${
            activeTab === "bookings"
              ? "border-purple-500 ring-2 ring-purple-100"
              : "border-gray-200"
          }`}
        >
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <CalendarCheck size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Booking Requests</p>
            <h3 className="text-2xl font-extrabold text-gray-800">{bookings.length}</h3>
          </div>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="flex flex-wrap gap-3 border-b border-gray-200 pb-3">
        <button
          onClick={() => {
            setActiveTab("properties");
            setFilterStatus("all");
          }}
          className={`px-5 py-2 rounded-xl text-sm font-semibold transition cursor-pointer ${
            activeTab === "properties" && filterStatus === "all"
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          All Properties ({properties.length})
        </button>

        <button
          onClick={() => {
            setActiveTab("properties");
            setFilterStatus("pending");
          }}
          className={`px-5 py-2 rounded-xl text-sm font-semibold transition cursor-pointer ${
            activeTab === "properties" && filterStatus === "pending"
              ? "bg-amber-500 text-white"
              : "bg-amber-50 text-amber-700 hover:bg-amber-100"
          }`}
        >
          Pending Approval ({properties.filter((p) => p.status === "pending").length})
        </button>

        <button
          onClick={() => setActiveTab("bookings")}
          className={`px-5 py-2 rounded-xl text-sm font-semibold transition cursor-pointer ${
            activeTab === "bookings"
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          Manage Bookings ({bookings.length})
        </button>
      </div>

      {/* Tab 1: Manage Properties Table */}
      {activeTab === "properties" && (
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500">
                  <th className="p-4">Property</th>
                  <th className="p-4">Rent</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {displayedProperties.map((item) => (
                  <tr key={item._id} className="hover:bg-gray-50/70">
                    <td className="p-4 flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-12 h-12 rounded-lg object-cover bg-gray-100 shrink-0"
                      />
                      <div>
                        <p className="font-bold text-gray-800">{item.title}</p>
                        <p className="text-xs text-gray-500 flex items-center gap-1">
                          <MapPin size={12} /> {item.location} • {item.type}
                        </p>
                      </div>
                    </td>
                    <td className="p-4 font-bold text-gray-800">৳ {item.rent}</td>
                    <td className="p-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${
                          item.status === "pending"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {item.status || "approved"}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      {item.status === "pending" && (
                        <button
                          onClick={() => handleApproveProperty(item._id)}
                          className="bg-green-50 text-green-700 hover:bg-green-600 hover:text-white border border-green-200 px-3 py-1.5 rounded-lg transition inline-flex items-center gap-1 text-xs font-semibold cursor-pointer"
                        >
                          <CheckCircle2 size={14} /> Approve
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteProperty(item._id)}
                        className="bg-red-50 text-red-600 hover:bg-red-600 hover:text-white border border-red-200 px-3 py-1.5 rounded-lg transition inline-flex items-center gap-1 text-xs font-semibold cursor-pointer"
                      >
                        <Trash2 size={14} /> Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {displayedProperties.length === 0 && (
            <p className="text-center py-10 text-gray-500">
              No properties found in this tab.
            </p>
          )}
        </div>
      )}

      {/* Tab 2: Manage Bookings Table */}
      {activeTab === "bookings" && (
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500">
                  <th className="p-4">Property</th>
                  <th className="p-4">Visit Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {bookings.map((b) => (
                  <tr key={b._id} className="hover:bg-gray-50/70">
                    <td className="p-4">
                      <p className="font-bold text-gray-800">{b.propertyTitle || "Property Visit"}</p>
                      <p className="text-xs text-gray-500">{b.location}</p>
                    </td>
                    <td className="p-4 text-gray-600">
                      {b.visitDate ? new Date(b.visitDate).toLocaleDateString() : "N/A"}
                    </td>
                    <td className="p-4">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                          b.status === "Approved"
                            ? "bg-green-100 text-green-700"
                            : b.status === "Rejected"
                            ? "bg-red-100 text-red-700"
                            : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {b.status || "Pending"}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => handleBookingStatus(b._id, "Approved")}
                        className="bg-green-50 text-green-700 hover:bg-green-600 hover:text-white border border-green-200 px-3 py-1 rounded-lg text-xs font-semibold transition inline-flex items-center gap-1 cursor-pointer"
                      >
                        <CheckCircle2 size={14} /> Approve
                      </button>
                      <button
                        onClick={() => handleBookingStatus(b._id, "Rejected")}
                        className="bg-red-50 text-red-600 hover:bg-red-600 hover:text-white border border-red-200 px-3 py-1 rounded-lg text-xs font-semibold transition inline-flex items-center gap-1 cursor-pointer"
                      >
                        <XCircle size={14} /> Reject
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {bookings.length === 0 && (
            <p className="text-center py-10 text-gray-500">No booking requests yet.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
