const Booking = require("../models/Booking");

exports.createBooking = async (req, res) => {
  try {
    const booking = await Booking.create({
      ...req.body,
      userEmail: req.user.email,
    });

    res.status(201).json({
      message: "Booking confirmed",
      booking,
    });
  } catch {
    res.status(500).json({ message: "Booking failed" });
  }
};
