import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  MapPin,
  BedDouble,
  Bath,
  Layers,
  Calendar,
  Phone,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import axiosInstance from "../api/axiosInstance";
import useAuth from "../hooks/useAuth";
import Loader from "../components/ui/Loader";

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [visitDate, setVisitDate] = useState("");
  const [tenantPhone, setTenantPhone] = useState("");
  const [message, setMessage] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const res = await axiosInstance.get(`/listings/${id}`);
        setProperty(res.data.listing || res.data.data || res.data);
      } catch (err) {
        console.error("Error fetching property details:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!user) {
      alert("Please login first to book a visit!");
      navigate("/auth/login");
      return;
    }

    setBookingLoading(true);
    try {
      await axiosInstance.post("/bookings", {
        listing: property._id,
        listingId: property._id,
        propertyTitle: property.title,
        location: property.location,
        moveInDate: visitDate,
        visitDate: visitDate,
        phone: tenantPhone,
        tenantPhone: tenantPhone,
        tenantName: user.fullName || user.name,
        message,
      });
      alert("Visit request sent! You can track its status in your Dashboard.");
      navigate("/dashboard/my-bookings");
    } catch (err) {
      console.error("Booking failed:", err);
      alert(err.response?.data?.message || "Failed to send booking request.");
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) return <Loader />;
  if (!property) {
    return <p className="text-center py-16 text-gray-500">Property not found.</p>;
  }

  const currentUserId = user?.id || user?._id;
  const ownerId = typeof property.owner === "object" ? property.owner?._id : property.owner;
  const isOwnPost = Boolean(currentUserId && ownerId && currentUserId === ownerId);

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 my-6 space-y-6">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-blue-600 cursor-pointer"
      >
        <ArrowLeft size={16} /> Back to Properties
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: Property Image & Full Details */}
        <div className="lg:col-span-2 space-y-6 bg-white p-6 rounded-2xl border border-gray-200 shadow-xs">
          <div className="relative h-72 sm:h-96 rounded-xl overflow-hidden bg-gray-100">
            <img
              src={property.image}
              alt={property.title}
              className="w-full h-full object-cover"
            />
            <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg">
              {property.type}
            </span>
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">{property.title}</h1>
              <p className="text-2xl font-extrabold text-blue-600">
                ৳ {property.rent} <span className="text-xs font-normal text-gray-500">/ month</span>
              </p>
            </div>
            <p className="text-gray-500 flex items-center gap-1.5 text-sm">
              <MapPin size={16} className="text-blue-600" /> {property.location}
            </p>
          </div>

          {/* Key Specs */}
          <div className="grid grid-cols-3 gap-4 py-4 border-y border-gray-100 text-sm">
            <div className="flex items-center gap-2 text-gray-700">
              <BedDouble size={18} className="text-blue-600" />
              <span>{property.beds || 1} Bedrooms</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <Bath size={18} className="text-blue-600" />
              <span>{property.baths || 1} Bathrooms</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <Layers size={18} className="text-blue-600" />
              <span>{property.floor || "Ground Floor"}</span>
            </div>
          </div>

          {/* Amenities */}
          {property.amenities?.length > 0 && (
            <div>
              <h3 className="font-bold text-gray-800 mb-2">Facilities & Amenities</h3>
              <div className="flex flex-wrap gap-2">
                {property.amenities.map((item, idx) => (
                  <span
                    key={idx}
                    className="bg-blue-50 text-blue-700 text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-1"
                  >
                    <CheckCircle2 size={14} /> {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Description */}
          <div>
            <h3 className="font-bold text-gray-800 mb-1">Description</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {property.description || "No additional description provided by the owner."}
            </p>
          </div>
        </div>

        {/* Right Side: Owner Info & Request Visit Booking Form */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs space-y-4">
            <h3 className="text-lg font-bold text-gray-800">Owner Contact</h3>
            <div className="p-3.5 bg-blue-50/60 rounded-xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center">
                <Phone size={18} />
              </div>
              <div>
                <p className="text-xs text-gray-500">Direct Phone</p>
                <p className="font-bold text-gray-800">{property.contactPhone}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Calendar size={18} className="text-blue-600" /> Request a Visit / Book
            </h3>

            {isOwnPost ? (
              <p className="text-sm text-amber-700 bg-amber-50 p-3.5 rounded-xl">
                This is your own property post. Other users can send visit requests here.
              </p>
            ) : (
              <form onSubmit={handleBooking} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">
                    Preferred Visit Date
                  </label>
                  <input
                    type="date"
                    required
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="w-full p-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">
                    Your Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 017XXXXXXXX"
                    value={tenantPhone}
                    onChange={(e) => setTenantPhone(e.target.value)}
                    className="w-full p-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">
                    Message (Optional)
                  </label>
                  <textarea
                    rows="2"
                    placeholder="e.g. I want to visit around 4 PM..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full p-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={bookingLoading}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-xl text-sm transition cursor-pointer"
                >
                  {bookingLoading ? "Sending Request..." : "Confirm Visit Booking"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
