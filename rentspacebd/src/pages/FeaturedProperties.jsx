import { Link } from "react-router-dom";
import { Sparkles, CheckCircle2, ArrowRight } from "lucide-react";

import familyImg from "../assets/family.jpg";
import bachelorImg from "../assets/bachelor.jpg";
import subletImg from "../assets/sublet.jpg";

const featuredList = [
  {
    id: "demo-1",
    title: "Luxury 3 Bed Family Apartment",
    location: "Dhanmondi 27, Dhaka",
    rent: 32000,
    type: "Family",
    badge: "Top Rated",
    beds: 3,
    baths: 3,
    size: 1450,
    highlights: ["24/7 Lift & Generator", "South Facing", "Dedicated Parking"],
    image: familyImg,
  },
  {
    id: "demo-2",
    title: "Modern Bachelor Flat (2 Seats Available)",
    location: "Mirpur-10, Dhaka",
    rent: 6500,
    type: "Bachelor",
    badge: "Best Value",
    beds: 2,
    baths: 2,
    size: 950,
    highlights: ["Near Metro Station", "Wi-Fi & Maid Included", "No Restrictions"],
    image: bachelorImg,
  },
  {
    id: "demo-3",
    title: "Sunny Sublet Room with Attached Bath",
    location: "Uttara Sector 7, Dhaka",
    rent: 11000,
    type: "Sublet",
    badge: "Owner Verified",
    beds: 1,
    baths: 1,
    size: 500,
    highlights: ["Attached Balcony", "Quiet Environment", "All Bills Included"],
    image: subletImg,
  },
];

const FeaturedProperties = () => {
  return (
    <div className="space-y-10">
      {/* Premium Dark Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 text-white p-8 md:p-12 rounded-3xl shadow-md">
        <span className="inline-flex items-center gap-1.5 bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider mb-4">
          <Sparkles size={14} /> Editor's Choice
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold">Featured & Verified Spaces</h1>
        <p className="text-blue-100 mt-2 max-w-2xl text-sm md:text-base">
          Handpicked properties verified by our team for quality, security, and transparent pricing—with zero broker fees.
        </p>
      </div>

      {/* Horizontal Showcase Cards */}
      <div className="space-y-6">
        {featuredList.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition overflow-hidden flex flex-col md:flex-row"
          >
            <div className="md:w-2/5 relative h-64 md:h-auto">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              <span className="absolute top-4 left-4 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                ★ {item.badge}
              </span>
            </div>

            <div className="p-6 md:p-8 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                  <div>
                    <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">
                      {item.type} • 📍 {item.location}
                    </span>
                    <h2 className="text-2xl font-bold text-gray-900 mt-1">{item.title}</h2>
                  </div>
                  <p className="text-2xl font-extrabold text-blue-600 shrink-0">
                    ৳ {item.rent.toLocaleString()}
                    <span className="text-xs text-gray-500 font-normal">/mo</span>
                  </p>
                </div>

                {/* Highlights */}
                <div className="flex flex-wrap gap-2.5 mt-4">
                  {item.highlights.map((tag, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 text-xs bg-green-50 text-green-700 px-3 py-1 rounded-full font-medium"
                    >
                      <CheckCircle2 size={13} /> {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 flex flex-wrap justify-between items-center gap-4">
                <div className="text-sm text-gray-600 space-x-4">
                  <span>🛏️ {item.beds} Beds</span>
                  <span>🚿 {item.baths} Baths</span>
                  <span>📐 {item.size} sqft</span>
                </div>
                <Link
                  to={`/property/${item.id}`}
                  className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition inline-flex items-center gap-2 text-sm"
                >
                  Inspect Property <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedProperties;
