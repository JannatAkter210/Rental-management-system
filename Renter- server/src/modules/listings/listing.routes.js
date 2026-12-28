import express from "express";
import Listing from "./listing.model.js";
import { protect } from "../../middlewares/auth.middleware.js";

const router = express.Router();

// 1. GET all listings (Public ONLY gets strictly "approved", Admin gets all with ?all=true)
router.get("/", async (req, res) => {
  try {
    const { search, type, all } = req.query;
    let query = {};

    if (all !== "true") {
      query.status = "approved";
    }

    if (search) {
      query.$or = [
        { location: { $regex: search, $options: "i" } },
        { title: { $regex: search, $options: "i" } },
      ];
    }
    if (type && type !== "All") {
      query.type = type;
    }

    const listings = await Listing.find(query).sort({ createdAt: -1 });
    res.status(200).json({ listings });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch listings", error: error.message });
  }
});

// 2. GET logged-in user's own posted properties (both pending & approved)
router.get("/my-posts", protect, async (req, res) => {
  try {
    const myListings = await Listing.find({ owner: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({ listings: myListings });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch your posts", error: error.message });
  }
});

// 3. GET single listing
router.get("/:id", async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ message: "Property not found" });
    res.status(200).json(listing);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// 4. POST new listing (User posts ALWAYS start as "pending")
router.post("/", protect, async (req, res) => {
  try {
    const isAdmin = req.user?.role === "admin";
    const newListing = new Listing({
      ...req.body,
      owner: req.user._id,
      status: isAdmin ? "approved" : "pending",
    });
    const savedListing = await newListing.save();
    res.status(201).json({
      message: isAdmin
        ? "Property published live!"
        : "Property submitted! Waiting for Admin approval.",
      listing: savedListing,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to add property", error: error.message });
  }
});

// 5. PATCH listing status (Admin Approve)
router.patch("/:id", protect, async (req, res) => {
  try {
    if (req.user?.role !== "admin") {
      return res.status(403).json({ message: "Only admin can approve properties" });
    }
    const updatedListing = await Listing.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.status(200).json({ message: "Status updated", listing: updatedListing });
  } catch (error) {
    res.status(500).json({ message: "Failed to update status", error: error.message });
  }
});

// 6. DELETE listing (Only Owner or Admin)
router.delete("/:id", protect, async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) {
      return res.status(404).json({ message: "Property not found" });
    }

    const isOwner = listing.owner && listing.owner.toString() === req.user._id.toString();
    const isAdmin = req.user?.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: "You are not authorized to delete this post!" });
    }

    await Listing.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Property deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete property", error: error.message });
  }
});

export default router;
