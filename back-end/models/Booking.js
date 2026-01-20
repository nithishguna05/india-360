const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    userEmail: {
      type: String,
      required: true,
    },
    destination: String,
    checkIn: String,
    checkOut: String,
    days: Number,
    adults: Number,
    kids: Number,
    totalPrice: Number,
    status: {
      type: String,
      default: "confirmed",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
