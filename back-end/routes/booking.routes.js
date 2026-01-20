const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth.middleware");
const { createBooking } = require("../controllers/booking.controller");
const Booking = require("../models/Booking");

router.post("/", auth, createBooking);

router.get("/my", auth, async (req, res) => {
  const bookings = await Booking.find({
    userEmail: req.user.email,
  }).sort({ createdAt: -1 });

  res.json(bookings);
});

module.exports = router;
