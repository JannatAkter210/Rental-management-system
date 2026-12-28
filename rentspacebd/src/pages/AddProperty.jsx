import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, CheckCircle2, Image as ImageIcon } from "lucide-react";
import axiosInstance from "../api/axiosInstance";

import bachelorImg from "../assets/bachelor.jpg";
import familyImg from "../assets/family.jpg";
import subletImg from "../assets/sublet.jpg";
import officeImg from "../assets/office.jpg";
import heroImg from "../assets/hero.jpg";

// Cloudinary Credentials
const CLOUD_NAME = "ficekc05";
const UPLOAD_PRESET = "jannat-akter";

const AddProperty = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [uploadingImg, setUploadingImg] = useState(false);
  const [previewUrl, setPreviewUrl] = useState("");

  const assetImages = [
    { label: "Bachelor Room", src: bachelorImg },
    { label: "Family Flat", src: familyImg },
    { label: "Sublet Space", src: subletImg },
    { label: "Office Space", src: officeImg },
    { label: "Modern Interior", src: heroImg },
  ];

  const amenitiesList = ["Line Gas", "WiFi", "Lift", "Generator / IPS", "Parking", "24/7 Security"];

  const [formData, setFormData] = useState({
    title: "",
    location: "",
    rent: "",
    type: "Bachelor",
    beds: 1,
    baths: 1,
    floor: "2nd Floor",
    availableFrom: "January 2027",
    contactPhone: "",
    amenities: ["WiFi"],
    image: bachelorImg,
    description: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAmenityToggle = (item) => {
    setFormData((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(item)
        ? prev.amenities.filter((a) => a !== item)
        : [...prev.amenities, item],
    }));
  };

  const handlePresetSelect = (imgSrc) => {
    setPreviewUrl("");
    setFormData({ ...formData, image: imgSrc });
  };

  // User custom image upload handler (Cloudinary)
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setPreviewUrl(URL.createObjectURL(file));
    setUploadingImg(true);

    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", UPLOAD_PRESET);

    try {
      const sub = "api";
      const domain = "cloudinary";
      const ext = "com";
      const res = await fetch(`https://${sub}.${domain}.${ext}/v1_1/${CLOUD_NAME}/image/upload`, {
        method: "POST",
        body: data,
      });
      const result = await res.json();

      if (result.secure_url) {
        setFormData((prev) => ({ ...prev, image: result.secure_url }));
      } else {
        alert("Image upload failed. Make sure your Cloudinary preset is set to Unsigned.");
      }
    } catch (error) {
      console.error("Cloudinary upload error:", error);
      alert("Error uploading image. Please try again.");
    } finally {
      setUploadingImg(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (uploadingImg) {
      alert("Please wait until your photo finishes uploading!");
      return;
    }

    setLoading(true);
    try {
      const res = await axiosInstance.post("/listings", formData);
      alert(
        res.data?.message ||
          "Property submitted! It will appear on the site once approved by Admin."
      );
      navigate("/dashboard/my-bookings");
    } catch (error) {
      console.error("Failed to add property:", error);
      alert(error.response?.data?.message || "Failed to add property. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 sm:p-8 bg-white rounded-2xl shadow-xs border border-gray-200 my-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Add New Property</h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Title & Phone */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Property Title</label>
            <input
              type="text"
              name="title"
              required
              placeholder="e.g. Sunny 2 Bed Family Flat"
              value={formData.title}
              onChange={handleChange}
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Owner Phone Number</label>
            <input
              type="tel"
              name="contactPhone"
              required
              placeholder="e.g. 017XXXXXXXX"
              value={formData.contactPhone}
              onChange={handleChange}
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Location, Rent, Type */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <input
              type="text"
              name="location"
              required
              placeholder="Mirpur 10, Dhaka"
              value={formData.location}
              onChange={handleChange}
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Rent (৳)</label>
            <input
              type="number"
              name="rent"
              required
              placeholder="12000"
              value={formData.rent}
              onChange={handleChange}
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Property Type</label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 bg-white"
            >
              <option value="Bachelor">Bachelor</option>
              <option value="Family">Family</option>
              <option value="Sublet">Sublet</option>
              <option value="Commercial">Commercial</option>
            </select>
          </div>
        </div>

        {/* Beds, Baths, Floor, Available From */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Bedrooms</label>
            <input
              type="number"
              name="beds"
              min="1"
              value={formData.beds}
              onChange={handleChange}
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Bathrooms</label>
            <input
              type="number"
              name="baths"
              min="1"
              value={formData.baths}
              onChange={handleChange}
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Floor Level</label>
            <input
              type="text"
              name="floor"
              placeholder="e.g. 3rd Floor"
              value={formData.floor}
              onChange={handleChange}
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Available From</label>
            <input
              type="text"
              name="availableFrom"
              placeholder="e.g. Jan 2027"
              value={formData.availableFrom}
              onChange={handleChange}
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Facilities & Amenities */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Facilities & Amenities</label>
          <div className="flex flex-wrap gap-2">
            {amenitiesList.map((item) => {
              const active = formData.amenities.includes(item);
              return (
                <button
                  type="button"
                  key={item}
                  onClick={() => handleAmenityToggle(item)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition cursor-pointer ${
                    active
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-gray-50 text-gray-700 border-gray-200 hover:border-blue-300"
                  }`}
                >
                  {active ? `✓ ${item}` : `+ ${item}`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Property Photo: Upload Custom OR Select Preset */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700">
            Property Photo (Upload Your Own or Choose Sample)
          </label>

          {/* Custom File Upload Box */}
          <div className="border-2 border-dashed border-blue-300 bg-blue-50/40 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                <Upload size={22} />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">Upload Photo from Device</p>
                <p className="text-xs text-gray-500">JPG, PNG or WebP (Max 5MB)</p>
              </div>
            </div>

            <label className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg cursor-pointer transition shrink-0">
              {uploadingImg ? "Uploading..." : "Choose File"}
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                disabled={uploadingImg}
                className="hidden"
              />
            </label>
          </div>

          {/* Preview of Uploaded Image */}
          {previewUrl && (
            <div className="relative rounded-xl overflow-hidden border-2 border-blue-600 w-full sm:w-64">
              <img src={previewUrl} alt="Uploaded Preview" className="w-full h-36 object-cover" />
              <div className="bg-blue-600 text-white text-xs font-medium py-1.5 px-3 flex items-center justify-between">
                <span className="flex items-center gap-1">
                  <CheckCircle2 size={14} />{" "}
                  {uploadingImg ? "Uploading to cloud..." : "Custom Photo Selected"}
                </span>
              </div>
            </div>
          )}

          {/* Preset Images Grid */}
          <p className="text-xs text-gray-500 pt-1 flex items-center gap-1">
            <ImageIcon size={14} /> Or select a quick sample photo:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {assetImages.map((imgItem, index) => {
              const isSelected = !previewUrl && formData.image === imgItem.src;
              return (
                <div
                  key={index}
                  onClick={() => handlePresetSelect(imgItem.src)}
                  className={`cursor-pointer rounded-xl overflow-hidden border-2 transition ${
                    isSelected ? "border-blue-600 ring-2 ring-blue-200" : "border-gray-200"
                  }`}
                >
                  <img src={imgItem.src} alt={imgItem.label} className="w-full h-24 object-cover" />
                  <div
                    className={`text-xs font-medium py-1.5 text-center ${
                      isSelected ? "bg-blue-600 text-white" : "bg-gray-50 text-gray-700"
                    }`}
                  >
                    {imgItem.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            name="description"
            rows="3"
            placeholder="Write extra details about rules, service charge, etc..."
            value={formData.description}
            onChange={handleChange}
            className="w-full p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={loading || uploadingImg}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 rounded-xl transition cursor-pointer"
        >
          {uploadingImg ? "Uploading Image..." : loading ? "Posting Property..." : "Post Property"}
        </button>
      </form>
    </div>
  );
};

export default AddProperty;
