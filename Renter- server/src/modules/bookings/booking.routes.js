import express from "express";
import { createBooking, getMyBookings, deleteBooking } from "./booking.controller.js";
import { protect } from "../../middlewares/auth.middleware.js";
import Booking from "./booking.model.js";

const router = express.Router();

// 1. Create a new visit booking (Logged-in tenant)
router.post("/", protect, createBooking);

// 2. Get logged-in user's own bookings
router.get("/my-bookings", protect, getMyBookings);

// 3. Get ALL bookings (For Admin Dashboard)
router.get("/", protect, async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, bookings });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch all bookings", error: error.message });
  }
});

// 4. Approve or Reject a booking (Admin only)
router.patch("/:id", protect, async (req, res) => {
  try {
    if (req.user?.role !== "admin") {
      return res.status(403).json({ message: "Only admin can update booking status" });
    }
    const updated = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.status(200).json({ success: true, booking: updated });
  } catch (error) {
    res.status(500).json({ message: "Failed to update booking status", error: error.message });
  }
});

// 5. Delete a booking
router.delete("/:id", protect, deleteBooking);

export default router;
