import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from "react-confetti";
import {
  CheckCircle,
  Download,
  Home,
  MapPin,
  Copy,
  Share2,
} from "lucide-react";
import { generateInvoice } from "/utils/invoice.js";

export default function ThankYou() {
  const location = useLocation();
  const navigate = useNavigate();

  const state =
    location.state ||
    JSON.parse(localStorage.getItem("bookingData"));

  const [showDetails, setShowDetails] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showConfetti, setShowConfetti] = useState(true);

  // ✅ Generate booking ID once
  const bookingId = useMemo(
    () => `IND360-${Math.floor(100000 + Math.random() * 900000)}`,
    []
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowDetails(true);
      setShowConfetti(false);
    }, 2200);

    // cleanup storage after success
    return () => {
      clearTimeout(timer);
      localStorage.removeItem("bookingData");
    };
  }, []);

  if (!state) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        No booking data found
      </div>
    );
  }

  const {
    destination,
    checkIn,
    checkOut,
    days,
    adults,
    kids,
    totalPrice,
  } = state;

  const copyBookingId = () => {
    navigator.clipboard.writeText(bookingId);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const shareWhatsapp = () => {
    const text = `🎉 Booking Confirmed!\n\nBooking ID: ${bookingId}\nDestination: ${destination}\nDates: ${checkIn} to ${checkOut}\nTotal Paid: ₹${totalPrice}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white px-4 py-10 flex items-center justify-center">
      {showConfetti && <Confetti recycle={false} numberOfPieces={250} />}

      <div className="max-w-5xl w-full">

        {/* ================= SUCCESS ANIMATION ================= */}
        <AnimatePresence>
          {!showDetails && (
            <motion.div
              className="flex flex-col items-center justify-center text-center py-24"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring" }}
              >
                <CheckCircle size={96} className="text-emerald-500" />
              </motion.div>

              <h1 className="text-3xl font-bold mt-6">
                Payment Successful
              </h1>
              <p className="text-gray-400 mt-2">
                Your booking has been confirmed
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ================= DETAILS ================= */}
        <AnimatePresence>
          {showDetails && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* HEADER */}
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold">
                  Trip Confirmed 🎉
                </h2>
                <p className="text-gray-400 mt-1">
                  Destination:{" "}
                  <span className="text-white font-semibold">
                    {destination}
                  </span>
                </p>
              </div>

              {/* MAIN GRID */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* DETAILS */}
                <div className="md:col-span-2 border border-gray-800 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-emerald-400 mb-4">
                    Booking Details
                  </h3>

                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-300">
                    <p>Booking ID</p>
                    <div className="flex items-center gap-2">
                      <span className="text-white">{bookingId}</span>
                      <button onClick={copyBookingId}>
                        <Copy size={14} />
                      </button>
                      {copied && (
                        <span className="text-xs text-emerald-400">
                          Copied
                        </span>
                      )}
                    </div>

                    <p>Check-in</p>
                    <p className="text-white">{checkIn}</p>

                    <p>Check-out</p>
                    <p className="text-white">{checkOut}</p>

                    <p>Duration</p>
                    <p className="text-white">{days} days</p>

                    <p>Guests</p>
                    <p className="text-white">
                      {adults} Adults · {kids} Kids
                    </p>
                  </div>
                </div>

                {/* PAYMENT */}
                <div className="border border-gray-800 rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    <p className="text-sm text-gray-400">
                      Total Paid
                    </p>
                    <p className="text-3xl font-bold text-emerald-500">
                      ₹{totalPrice}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <button
                      onClick={() =>
                        generateInvoice({
                          ...state,
                          bookingId,
                        })
                      }
                      className="w-full py-3 rounded-xl bg-emerald-500 text-black font-semibold"
                    >
                      <Download size={16} className="inline mr-2" />
                      Download Invoice
                    </button>

                    <button
                      onClick={shareWhatsapp}
                      className="w-full py-3 rounded-xl border border-gray-700"
                    >
                      <Share2 size={16} className="inline mr-2" />
                      Share on WhatsApp
                    </button>
                  </div>
                </div>
              </div>

              {/* ACTIONS */}
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate("/")}
                  className="flex-1 py-3 rounded-xl border border-gray-700"
                >
                  <Home size={16} className="inline mr-2" />
                  Back to Home
                </button>

                <button
                  onClick={() => navigate("/tours")}
                  className="flex-1 py-3 rounded-xl bg-gray-900"
                >
                  <MapPin size={16} className="inline mr-2" />
                  Explore More Trips
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
