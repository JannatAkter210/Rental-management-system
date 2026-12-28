import Listing from "./listing.model.js";

export const getAllListings = async (req, res, next) => {
  try {
    const { search, type, all } = req.query;
    const query = {};

    // Admin panel (?all=true) বাদে সাধারণ ইউজারদের জন্য শুধু approved পোস্ট দেখাবে
    // (আগের তৈরি করা যেসব পোস্টে status ফিল্ড ছিল না, সেগুলোও যেন দেখা যায় তাই $ne: "pending" ব্যবহার করা হয়েছে)
    if (all !== "true") {
      query.status = { $ne: "pending" };
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { location: { $regex: search, $options: "i" } },
      ];
    }
    if (type && type !== "All") {
      query.type = type;
    }

    const listings = await Listing.find(query)
      .populate("owner", "fullName email")
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: listings, listings });
  } catch (error) {
    next(error);
  }
};

export const getSingleListing = async (req, res, next) => {
  try {
    const listing = await Listing.findById(req.params.id).populate("owner", "fullName email");
    if (!listing) {
      res.status(404);
      throw new Error("Property not found");
    }
    res.status(200).json({ success: true, data: listing, listing });
  } catch (error) {
    next(error);
  }
};

export const createListing = async (req, res, next) => {
  try {
    // অ্যাডমিন পোস্ট করলে সরাসরি approved, আর সাধারণ ইউজার পোস্ট করলে pending হবে
    const initialStatus = req.user?.role === "admin" ? "approved" : "pending";

    const listing = await Listing.create({
      ...req.body,
      owner: req.user._id,
      status: initialStatus,
    });
    res.status(201).json({ success: true, data: listing, listing });
  } catch (error) {
    res.status(400);
    next(error);
  }
};

export const updateListingStatus = async (req, res, next) => {
  try {
    const listing = await Listing.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!listing) {
      res.status(404);
      throw new Error("Property not found");
    }
    res.status(200).json({ success: true, data: listing, listing });
  } catch (error) {
    next(error);
  }
};
