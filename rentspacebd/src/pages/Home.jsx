import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  Building2,
  ShieldCheck,
  Users,
  MapPin,
  ArrowRight,
  CheckCircle2,
  PlusCircle,
} from "lucide-react";
import axiosInstance from "../api/axiosInstance";
import PropertyCard from "../components/PropertyCard";
import Loader from "../components/ui/Loader";

// Importing local images from src/assets
import heroImg from "../assets/hero.jpg";
import familyImg from "../assets/family.jpg";
import bachelorImg from "../assets/bachelor.jpg";
import subletImg from "../assets/sublet.jpg";
import officeImg from "../assets/office.jpg";

const Home = () => {
  const [featuredProperties, setFeaturedProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const categories = [
    { name: "Family", label: "Family Apartments", image: familyImg, desc: "Spacious 2-4 BHK flats for families" },
    { name: "Bachelor", label: "Bachelor Rooms", image: bachelorImg, desc: "Affordable seats & shared flats" },
    { name: "Sublet", label: "Sublet Spaces", image: subletImg, desc: "Single rooms with attached bath" },
    { name: "Commercial", label: "Office & Commercial", image: officeImg, desc: "Ready office & shop spaces" },
  ];

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await axiosInstance.get("/listings");
        const allListings = res.data.listings || [];
        setFeaturedProperties(allListings.slice(0, 3));
      } catch (err) {
        console.error("Error fetching featured properties:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/listings?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate("/listings");
    }
  };

  return (
    <div className="space-y-16 pb-12">
      {/* 1. Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 text-white rounded-3xl overflow-hidden shadow-lg">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <span className="inline-block bg-blue-500/30 border border-blue-400/40 text-blue-100 text-xs font-semibold px-3.5 py-1.5 rounded-full">
              #1 House & Room Rental Platform in Bangladesh
            </span>

            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">
              Find Your Perfect Home, Flat or Sublet Effortlessly
            </h1>

            <p className="text-blue-100 text-base sm:text-lg max-w-xl">
              Discover verified family apartments, bachelor rooms, sublets, and commercial spaces across Dhaka and all over Bangladesh with zero hassle.
            </p>

            {/* Quick Search Bar */}
            <form
              onSubmit={handleSearch}
              className="bg-white p-2 rounded-2xl shadow-md flex flex-col sm:flex-row gap-2 max-w-lg"
            >
              <div className="flex items-center gap-2 px-3 py-2 flex-1 text-gray-700">
                <MapPin size={20} className="text-blue-600 shrink-0" />
                <input
                  type="text"
                  placeholder="Enter area (e.g. Mirpur, Dhanmondi, Uttara)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full focus:outline-none text-sm"
                />
              </div>
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Search size={18} /> Search
              </button>
            </form>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/listings"
                className="bg-white text-blue-700 hover:bg-blue-50 font-semibold px-5 py-2.5 rounded-xl transition flex items-center gap-2 text-sm"
              >
                Explore All Properties <ArrowRight size={16} />
              </Link>
              <Link
                to="/dashboard/add-property"
                className="bg-blue-800/50 hover:bg-blue-800 text-white border border-blue-400/40 font-semibold px-5 py-2.5 rounded-xl transition flex items-center gap-2 text-sm"
              >
                <PlusCircle size={16} /> Post Your Ad
              </Link>
            </div>
          </div>

          {/* Right Side Hero Image Card */}
          <div className="hidden lg:block">
            <div className="relative rounded-2xl overflow-hidden border-4 border-white/20 shadow-2xl">
              <img
                src={heroImg}
                alt="Modern Apartment Interior"
                className="w-full h-[380px] object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-xs text-gray-800 p-4 rounded-xl shadow-md flex items-center justify-between">
                <div>
                  <p className="font-bold text-sm">Verified Listings Daily</p>
                  <p className="text-xs text-gray-500">Direct owner contact • No broker fee</p>
                </div>
                <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
                  100% Trusted
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Browse by Category */}
      <section className="space-y-6">
        <div>
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            Property Types
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mt-1">
            Browse by Category
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to="/listings"
              className="group bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-md transition"
            >
              <div className="h-44 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-800 group-hover:text-blue-600 transition">
                  {cat.label}
                </h3>
                <p className="text-sm text-gray-500 mt-1">{cat.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Stats Section */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs text-center">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mx-auto mb-3">
            <Building2 size={24} />
          </div>
          <h3 className="text-2xl font-extrabold text-gray-800">1,200+</h3>
          <p className="text-sm text-gray-500 mt-1">Listed Properties</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs text-center">
          <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center mx-auto mb-3">
            <ShieldCheck size={24} />
          </div>
          <h3 className="text-2xl font-extrabold text-gray-800">850+</h3>
          <p className="text-sm text-gray-500 mt-1">Verified Landlords</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs text-center">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-3">
            <Users size={24} />
          </div>
          <h3 className="text-2xl font-extrabold text-gray-800">5,000+</h3>
          <p className="text-sm text-gray-500 mt-1">Happy Tenants</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs text-center">
          <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center mx-auto mb-3">
            <MapPin size={24} />
          </div>
          <h3 className="text-2xl font-extrabold text-gray-800">64</h3>
          <p className="text-sm text-gray-500 mt-1">Districts Covered</p>
        </div>
      </section>

      {/* 4. Featured Properties Section */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
              Latest Spaces
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mt-1">
              Featured Properties
            </h2>
          </div>

          <Link
            to="/listings"
            className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1.5 text-sm"
          >
            View All Properties <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <Loader />
        ) : featuredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <PropertyCard key={property._id} property={property} />
            ))}
          </div>
        ) : (
          <div className="bg-white p-12 rounded-2xl border border-dashed border-gray-300 text-center">
            <p className="text-gray-500 mb-4">
              No properties available in the database yet.
            </p>
            <Link
              to="/dashboard/add-property"
              className="inline-block bg-blue-600 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-blue-700"
            >
              + Add Your First Property
            </Link>
          </div>
        )}
      </section>

      {/* 5. Why Choose Us / CTA Banner */}
      <section className="bg-white rounded-3xl p-8 md:p-12 border border-gray-100 shadow-xs grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
            Have a Vacant Room or Flat to Rent Out?
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            List your property on RentSpace BD in minutes and connect directly with genuine tenants. Manage or remove your listing anytime once it gets rented.
          </p>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-green-600" /> Free & instant property listing
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-green-600" /> Easy one-click delete when rented out
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-green-600" /> Direct communication with tenants
            </li>
          </ul>
        </div>

        <div className="flex md:justify-end">
          <Link
            to="/dashboard/add-property"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-7 py-4 rounded-2xl shadow-sm transition flex items-center gap-2"
          >
            List Your Property Now <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
