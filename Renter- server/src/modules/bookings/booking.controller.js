import Booking from "./booking.model.js";
import "../listings/listing.model.js"; 

export const createBooking = async (req, res, next) => {
  try {
    const { listingId, moveInDate, phone } = req.body;
    const booking = await Booking.create({
      listing: listingId,
      tenant: req.user._id,
      moveInDate,
      phone,
    });
    res.status(201).json({ success: true, data: booking, booking });
  } catch (error) {
    res.status(400);
    next(error);
  }
};

export const getMyBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ tenant: req.user._id })
      .populate("listing", "title location rent image")
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: bookings, bookings });
  } catch (error) {
    next(error);
  }
};

export const deleteBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      res.status(404);
      throw new Error("Booking not found");
    }
    await booking.deleteOne();
    res.status(200).json({ success: true, message: "Booking cancelled" });
  } catch (error) {
    next(error);
  }
};
