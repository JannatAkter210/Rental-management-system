import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Trash2, ArrowRight, BedDouble, Bath, Layers, Heart } from "lucide-react";
import useAuth from "../hooks/useAuth";

const PropertyCard = ({ property, onDelete }) => {
  const { _id, title, location, rent, type, image, beds, baths, floor, owner } = property;
  const { user } = useAuth();

  // চেক করা হচ্ছে লগইন করা ইউজার এই পোস্টের মালিক অথবা Admin কি না
  const currentUserId = user?.id || user?._id;
  const ownerId = typeof owner === "object" ? owner?._id : owner;
  const canDelete =
    Boolean(onDelete) &&
    Boolean(user) &&
    (user.role === "admin" || (ownerId && currentUserId && ownerId === currentUserId));

  const [saved, setSaved] = useState(() => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    return wishlist.includes(_id);
  });

  const toggleWishlist = () => {
    const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
    let updated;
    if (wishlist.includes(_id)) {
      updated = wishlist.filter((item) => item !== _id);
      setSaved(false);
    } else {
      updated = [...wishlist, _id];
      setSaved(true);
    }
    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between">
      <div>
        <div className="relative h-52 bg-gray-100">
          <img
            src={image || "https://placehold.co"}
            alt={title}
            className="w-full h-full object-cover"
          />
          {type && (
            <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-md">
              {type}
            </span>
          )}

          {/* Wishlist Heart Button */}
          <button
            onClick={toggleWishlist}
            title={saved ? "Remove from Saved" : "Save Property"}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-xs transition cursor-pointer"
          >
            <Heart
              size={18}
              className={saved ? "fill-red-500 text-red-500" : "text-gray-600"}
            />
          </button>
        </div>

        <div className="p-5">
          <h3 className="font-bold text-lg text-gray-800 line-clamp-1">{title}</h3>

          <p className="text-sm text-gray-500 flex items-center gap-1.5 mt-1">
            <MapPin size={15} className="text-blue-600 shrink-0" />
            <span className="line-clamp-1">{location}</span>
          </p>

          {/* Room Quick Specs */}
          <div className="flex items-center gap-4 text-xs text-gray-600 mt-4 pt-3 border-t border-gray-100">
            <span className="flex items-center gap-1">
              <BedDouble size={15} className="text-blue-600" /> {beds || 1} Bed
            </span>
            <span className="flex items-center gap-1">
              <Bath size={15} className="text-blue-600" /> {baths || 1} Bath
            </span>
            {floor && (
              <span className="flex items-center gap-1">
                <Layers size={15} className="text-blue-600" /> {floor}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Rent & Actions */}
      <div className="px-5 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between gap-2">
        <p className="text-lg font-bold text-blue-600">
          ৳ {rent} <span className="text-xs font-normal text-gray-500">/ month</span>
        </p>

        <div className="flex items-center gap-2">
          <Link
            to={`/listings/${_id}`}
            className="bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white border border-blue-200 px-3 py-1.5 rounded-lg transition flex items-center gap-1 text-sm font-medium"
          >
            Details <ArrowRight size={14} />
          </Link>

          {canDelete && (
            <button
              onClick={() => onDelete(_id)}
              className="bg-red-50 text-red-600 hover:bg-red-600 hover:text-white border border-red-200 px-3 py-1.5 rounded-lg transition flex items-center gap-1 text-sm font-medium cursor-pointer"
            >
              <Trash2 size={15} /> Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
