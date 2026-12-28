import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Calendar, MapPin, Clock, Trash2, Building2, PlusCircle } from "lucide-react";
import axiosInstance from "../api/axiosInstance";
import Loader from "../components/ui/Loader";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [myPosts, setMyPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [bookingsResult, postsResult] = await Promise.allSettled([
          axiosInstance.get("/bookings/my-bookings"),
          axiosInstance.get("/listings/my-posts"),
        ]);

        if (bookingsResult.status === "fulfilled") {
          const bData = bookingsResult.value.data;
          setBookings(bData.bookings || bData.data || (Array.isArray(bData) ? bData : []));
        }

        if (postsResult.status === "fulfilled") {
          const pData = postsResult.value.data;
          setMyPosts(pData.listings || pData.data || []);
        }
      } catch (err) {
        console.error("Failed to load dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const handleDeleteMyPost = async (id) => {
    if (!window.confirm("Are you sure you want to delete your property post?")) return;
    try {
      await axiosInstance.delete(`/listings/${id}`);
      setMyPosts((prev) => prev.filter((item) => item._id !== id));
      alert("Your property post has been deleted.");
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete post.");
    }
  };

  const handleCancelBooking = async (id) => {
    if (!window.confirm("Cancel this visit booking request?")) return;
    try {
      await axiosInstance.delete(`/bookings/${id}`);
      setBookings((prev) => prev.filter((b) => b._id !== id));
      alert("Booking request cancelled.");
    } catch (err) {
      console.error("Cancel booking failed:", err);
      alert("Failed to cancel booking.");
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-10">
      {/* Section 1: User's Own Posted Properties (Pending / Approved Status) */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <Building2 className="text-blue-600" size={24} /> My Posted Properties
            </h2>
            <p className="text-sm text-gray-500">
              Your submitted ads remain <span className="font-semibold text-amber-600">Pending</span> until verified and approved by Admin.
            </p>
          </div>
          <Link
            to="/dashboard/add-property"
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl inline-flex items-center gap-1.5 w-fit transition"
          >
            <PlusCircle size={16} /> Post New Property
          </Link>
        </div>

        {myPosts.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl border border-dashed border-gray-300 text-center text-gray-500 text-sm">
            You haven't posted any property yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {myPosts.map((post) => (
              <div
                key={post._id}
                className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-16 h-16 rounded-xl object-cover bg-gray-100 shrink-0"
                  />
                  <div className="min-w-0">
                    <h4 className="font-bold text-gray-800 truncate">{post.title}</h4>
                    <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5 truncate">
                      <MapPin size={12} /> {post.location} • ৳ {post.rent}
                    </p>
                    <div className="mt-2">
                      <span
                        className={`text-xs font-semibold px-2.5 py-0.5 rounded-full capitalize ${
                          post.status === "approved"
                            ? "bg-green-100 text-green-700"
                            : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {post.status === "approved" ? "✓ Approved (Live)" : "⏳ Pending Approval"}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleDeleteMyPost(post._id)}
                  title="Delete My Post"
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition shrink-0 cursor-pointer"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <hr className="border-gray-200" />

      {/* Section 2: Tenant Visit Bookings */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-gray-800">My Visit Bookings</h2>

        {bookings.length === 0 ? (
          <div className="bg-white p-10 rounded-2xl border border-gray-200 text-center text-gray-500">
            You haven't requested any property visits yet.
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div
                key={booking._id}
                className="bg-white p-5 rounded-2xl border border-gray-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <h3 className="font-bold text-lg text-gray-800">
                    {booking.propertyTitle || booking.listing?.title || "Property Visit Request"}
                  </h3>
                  <p className="text-sm text-gray-500 flex items-center gap-1.5">
                    <MapPin size={14} className="text-blue-600" />
                    {booking.location || booking.listing?.location || "Dhaka"}
                  </p>
                  <p className="text-xs text-gray-500 flex items-center gap-1.5 pt-1">
                    <Calendar size={14} /> Visit Date:{" "}
                    {booking.visitDate
                      ? new Date(booking.visitDate).toLocaleDateString()
                      : "Pending Schedule"}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 w-fit ${
                      booking.status === "Approved"
                        ? "bg-green-100 text-green-700"
                        : booking.status === "Rejected"
                        ? "bg-red-100 text-red-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    <Clock size={14} /> {booking.status || "Pending"}
                  </span>

                  <button
                    onClick={() => handleCancelBooking(booking._id)}
                    title="Cancel Booking"
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition cursor-pointer"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;
