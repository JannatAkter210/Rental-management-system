import mongoose from "mongoose";

const listingSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    location: { type: String, required: true },
    rent: { type: Number, required: true },
    type: { type: String, default: "Bachelor" },
    beds: { type: Number, default: 1 },
    baths: { type: Number, default: 1 },
    floor: { type: String, default: "Ground Floor" },
    availableFrom: { type: String, default: "Immediate" },
    contactPhone: { type: String, required: true },
    amenities: [{ type: String }], // e.g. ["Gas", "WiFi", "Lift", "Parking"]
    image: { type: String, required: true },
    description: { type: String },
    status: {
      type: String,
      enum: ["pending", "approved"],
      default: "pending",
    },
    owner: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
},

  },
  { timestamps: true }
);

const Listing = mongoose.model("Listing", listingSchema);
export default Listing;
