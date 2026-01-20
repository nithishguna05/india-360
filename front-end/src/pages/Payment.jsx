import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  CreditCard,
  Landmark,
  Smartphone,
  ShieldCheck,
  ChevronDown,
  CheckCircle,
} from "lucide-react";

export default function Payment() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [method, setMethod] = useState("upi");
  const [upiId, setUpiId] = useState("");
  const [loading, setLoading] = useState(false);
  const [openSummary, setOpenSummary] = useState(false);

  if (!state) {
    navigate("/");
    return null;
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

  const handlePay = () => {
    if (method === "upi" && !upiId) {
      toast.error("Please enter UPI ID");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const bookingData = {
        destination,
        checkIn,
        checkOut,
        days,
        adults,
        kids,
        totalPrice,
      };

      // ✅ SAVE DATA
      localStorage.setItem(
        "bookingData",
        JSON.stringify(bookingData)
      );

      toast.success("Payment successful 💳");

      // ✅ PASS STATE
      navigate("/thank-you", {
        state: bookingData,
      });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black px-3 sm:px-6 py-6">
      <div className="max-w-6xl mx-auto">

        {/* STEP INDICATOR */}
        <div className="flex items-center justify-between mb-6 text-xs sm:text-sm">
          <Step active label="Booking" />
          <Line />
          <Step active label="Payment" />
          <Line />
          <Step label="Done" />
        </div>

        {/* MOBILE SUMMARY */}
        <div className="lg:hidden bg-white dark:bg-gray-900 rounded-2xl shadow mb-4">
          <button
            onClick={() => setOpenSummary(!openSummary)}
            className="w-full flex justify-between items-center p-4"
          >
            <div>
              <p className="text-xs text-gray-500">Total Payable</p>
              <p className="text-lg font-bold text-emerald-600">
                ₹{totalPrice}
              </p>
            </div>
            <ChevronDown
              className={`transition ${openSummary ? "rotate-180" : ""}`}
            />
          </button>

          {openSummary && (
            <div className="px-4 pb-4 text-sm space-y-1">
              <p><b>Destination:</b> {destination}</p>
              <p><b>Check-in:</b> {checkIn}</p>
              <p><b>Check-out:</b> {checkOut}</p>
              <p><b>Guests:</b> {adults} Adults · {kids} Kids</p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* PAYMENT */}
          <div className="lg:col-span-7 bg-white dark:bg-gray-900 rounded-2xl shadow p-4 sm:p-6">
            <h2 className="text-lg sm:text-xl font-bold mb-5">
              Choose Payment Method
            </h2>

            {/* PAYMENT METHOD PILLS */}
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-3 mb-6">
              {[
                { key: "upi", label: "UPI", icon: Smartphone },
                { key: "card", label: "Card", icon: CreditCard },
                { key: "net", label: "Net Banking", icon: Landmark },
              ].map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  onClick={() => setMethod(key)}
                  className={`min-w-[120px] px-4 py-3 rounded-xl border flex items-center gap-2 shrink-0
                    ${
                      method === key
                        ? "border-emerald-500 bg-emerald-50 dark:bg-gray-800"
                        : "border-gray-200 dark:border-gray-700"
                    }`}
                >
                  <Icon size={18} />
                  <span className="text-sm font-semibold">{label}</span>
                </button>
              ))}
            </div>

            {/* ================= UPI (RESTORED) ================= */}
            {method === "upi" && (
              <div className="space-y-4">
                <p className="font-semibold text-sm">Pay using UPI</p>

                <div className="flex gap-4">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/f/f2/Google_Pay_Logo.svg"
                    className="h-8"
                    alt="Google Pay"
                  />
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/0/09/PhonePe_Logo.svg"
                    className="h-8"
                    alt="PhonePe"
                  />
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/5/55/Paytm_Logo.svg"
                    className="h-8"
                    alt="Paytm"
                  />
                </div>

                <input
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="example@upi"
                  className="tw-input w-full border border-emerald-500"
                />
              </div>
            )}

            {/* ================= CARD (RESTORED) ================= */}
            {method === "card" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input className="tw-input w-full" placeholder="Card Number" />
                <input className="tw-input w-full" placeholder="Card Holder Name" />
                <input className="tw-input w-full" placeholder="MM / YY" />
                <input className="tw-input w-full" placeholder="CVV" />
              </div>
            )}

            {/* ================= NET BANKING (RESTORED) ================= */}
            {method === "net" && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  "SBI",
                  "HDFC",
                  "ICICI",
                  "AXIS",
                  "KOTAK",
                  "PNB",
                  "YES",
                  "IOB",
                  "CUB",
                ].map((bank) => (
                  <button
                    key={bank}
                    className="p-3 rounded-xl border hover:border-emerald-500 text-sm font-semibold"
                  >
                    {bank}
                  </button>
                ))}
              </div>
            )}

            {/* PAY BUTTON */}
            <button
              onClick={handlePay}
              disabled={loading}
              className="mt-8 w-full py-4 rounded-xl bg-emerald-500 text-black font-bold text-lg"
            >
              {loading ? "Processing..." : `Pay ₹${totalPrice}`}
            </button>
          </div>

          {/* DESKTOP SUMMARY */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow p-6 sticky top-24">
              <h3 className="text-lg font-bold mb-4 text-emerald-600">
                Booking Summary
              </h3>

              <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                <p><b>Destination:</b> {destination}</p>
                <p><b>Check-in:</b> {checkIn}</p>
                <p><b>Check-out:</b> {checkOut}</p>
                <p><b>Duration:</b> {days} days</p>
                <p><b>Guests:</b> {adults} Adults · {kids} Kids</p>
              </div>

              <div className="mt-6 p-4 rounded-xl bg-emerald-50 dark:bg-gray-800">
                <p className="text-sm text-gray-500">Total Payable</p>
                <p className="text-2xl font-bold text-emerald-600">
                  ₹{totalPrice}
                </p>
              </div>

              <div className="mt-3 flex items-center gap-2 text-xs text-gray-500">
                <ShieldCheck size={14} /> Secure Payment
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

function Step({ label, active }) {
  return (
    <div className="flex items-center gap-1">
      {active ? (
        <CheckCircle size={16} className="text-emerald-500" />
      ) : (
        <div className="w-4 h-4 rounded-full border" />
      )}
      <span className={active ? "font-semibold" : "text-gray-400"}>
        {label}
      </span>
    </div>
  );
}

function Line() {
  return <div className="flex-1 h-px bg-gray-300 mx-2" />;
}
