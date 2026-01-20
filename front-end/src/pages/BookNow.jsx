import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  Minus,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import packages from "../data/packages";
import toast from "react-hot-toast";

/* ================= DATA ================= */

const places = [
  "Tamil Nadu","Kerala","Goa","Delhi","Mumbai","Ladakh","Jaipur","Agra",
  "Sikkim","Manali","Kolkata","Pondicherry","Andhra Pradesh","Telangana",
  "Karnataka","Maharashtra","Gujarat","Rajasthan","Punjab","Haryana",
  "Uttar Pradesh","Madhya Pradesh","Bihar","Jharkhand","Odisha","Chhattisgarh",
  "West Bengal","Assam","Meghalaya","Manipur","Tripura","Mizoram","Nagaland",
  "Arunachal Pradesh","Uttarakhand","Himachal Pradesh"
];

const coupons = {
  TRAVEL10: 10,
  NEWUSER20: 20,
};

const daysShort = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

/* ================= COMPONENT ================= */

export default function BookNow() {
  const { state } = useLocation();
  const navigate = useNavigate();

  // ✅ JWT TOKEN (NEW SYSTEM)
  const token = localStorage.getItem("token");

  /* -------- BASIC STATES -------- */
  const [mode, setMode] = useState(state?.type || "Place");
  const [search, setSearch] = useState(state?.name || "");
  const [selected, setSelected] = useState(state || null);
  const [suggestions, setSuggestions] = useState([]);
  const [adults, setAdults] = useState(1);
  const [kids, setKids] = useState(0);
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  /* -------- CALENDAR -------- */
  const [openCalendar, setOpenCalendar] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  /* -------- SEARCH LIST -------- */
  const list =
    mode === "Place"
      ? places.map((p) => ({ name: p }))
      : packages.map((p) => ({ name: p.title, price: p.price }));

  const handleSearch = (v) => {
    setSearch(v);
    setSelected(null);
    if (!v) return setSuggestions([]);
    setSuggestions(
      list.filter((i) =>
        i.name.toLowerCase().includes(v.toLowerCase())
      )
    );
  };

  /* -------- DATE LOGIC -------- */
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const selectDate = (day) => {
    const date = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    openCalendar === "checkin" ? setCheckIn(date) : setCheckOut(date);
    setOpenCalendar(null);
  };

  /* -------- PRICE CALC -------- */
  const days =
    checkIn && checkOut
      ? Math.max(1, Math.ceil((new Date(checkOut) - new Date(checkIn)) / 86400000))
      : 0;

  const basePrice = selected?.price || 6000;
  const subtotal =
    days * adults * basePrice +
    days * kids * basePrice * 0.5;

  const totalPrice = subtotal - (subtotal * discount) / 100;

  const applyCoupon = () => {
    const code = coupon.toUpperCase();
    coupons[code]
      ? (setDiscount(coupons[code]), toast.success(`${coupons[code]}% coupon applied`))
      : toast.error("Invalid coupon");
  };

  /* ================= SAVE BOOKING (FIXED) ================= */
  const confirmBooking = async () => {
    if (!token) {
      toast.error("Please login to confirm booking");
      navigate("/login", { state: { redirectTo: "/book" } });
      return;
    }

    try {
      const res = await fetch("http://localhost:8000/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // ✅ REQUIRED
        },
        body: JSON.stringify({
          destination: search,
          checkIn,
          checkOut,
          days,
          adults,
          kids,
          totalPrice,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      toast.success("Booking confirmed 🎉");
      setShowPopup(false);
      navigate("/payment", { state: data.booking });
    } catch (err) {
      console.error(err);
      toast.error("Booking failed");
    }
  };
  /* ================= UI ================= */

  return (
  <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-white dark:from-gray-900 dark:to-gray-950 py-10 px-4">
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

      {/* ================= LEFT : BOOKING FORM ================= */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!search || !selected)
            return toast.error(`Please select a valid ${mode}`);
          if (!checkIn || !checkOut)
            return toast.error("Please select dates");
          setShowPopup(true);
        }}
        className="lg:col-span-2 bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-6 space-y-6"
      >
        <h1 className="text-2xl font-bold text-emerald-600">
          Plan Your Trip
        </h1>

        {/* SEARCH */}
        <div>
          <label className="text-sm font-semibold mb-1 block">
            Destination / Package
          </label>
          <div className="relative">
            <input
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder={`Search ${mode}`}
              className="tw-input border border-emerald-400"
            />
            {suggestions.length > 0 && (
              <div className="absolute w-full bg-white dark:bg-gray-800 rounded-xl shadow-lg mt-2 z-20 overflow-hidden">
                {suggestions.map((s, i) => (
                  <div
                    key={i}
                    onClick={() => {
                      setSearch(s.name);
                      setSelected(s);
                      setSuggestions([]);
                    }}
                    className="px-4 py-3 hover:bg-emerald-50 dark:hover:bg-gray-700 cursor-pointer"
                  >
                    {s.name}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* DATES */}
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: "Check In", key: "checkin", value: checkIn },
            { label: "Check Out", key: "checkout", value: checkOut },
          ].map((d) => (
            <div
              key={d.key}
              onClick={() => setOpenCalendar(d.key)}
              className="p-4 rounded-2xl bg-gray-100 dark:bg-gray-800 cursor-pointer hover:ring-2 ring-emerald-400"
            >
              <p className="text-xs opacity-70">{d.label}</p>
              <p className="font-semibold">
                {d.value || "Select date"}
              </p>
            </div>
          ))}
        </div>

        {/* GUESTS */}
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: "Adults", value: adults, set: setAdults, min: 1 },
            { label: "Kids", value: kids, set: setKids, min: 0 },
          ].map((g) => (
            <div key={g.label}>
              <label className="text-sm font-semibold">
                {g.label}
              </label>
              <div className="flex items-center justify-between mt-2 bg-gray-100 dark:bg-gray-800 rounded-xl px-3 py-2">
                <button
                  type="button"
                  onClick={() => g.set(Math.max(g.min, g.value - 1))}
                >
                  <Minus />
                </button>
                <span className="font-bold">{g.value}</span>
                <button
                  type="button"
                  onClick={() => g.set(g.value + 1)}
                >
                  <Plus />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* COUPON */}
        <div className="flex gap-3">
          <input
            value={coupon}
            onChange={(e) => setCoupon(e.target.value)}
            placeholder="Coupon code"
            className="tw-input border border-emerald-400"
          />
          <button
            type="button"
            onClick={applyCoupon}
            className="px-5 rounded-xl bg-emerald-500 text-black font-semibold"
          >
            Apply
          </button>
        </div>

        <button
          type="submit"
          className="w-full py-4 rounded-2xl bg-emerald-500 text-black font-bold text-lg"
        >
          Continue
        </button>
      </form>

      {/* ================= RIGHT : SUMMARY ================= */}
     {/* ================= RIGHT : SUMMARY (BIGGER) ================= */}
<div className="
  bg-white dark:bg-gray-900 
  rounded-3xl shadow-2xl 
  p-8 
  h-fit 
  sticky top-6 
  space-y-6
  lg:col-span-1
">
  <h2 className="text-xl font-bold tracking-wide">
    Trip Summary
  </h2>

  <div className="space-y-2 text-base opacity-90">
    <p>
      <span className="opacity-70">Destination:</span><br />
      <b className="text-lg">{search || "-"}</b>
    </p>

    <p>
      <span className="opacity-70">Travel Days:</span>{" "}
      <b>{days || 0}</b>
    </p>

    <p>
      <span className="opacity-70">Guests:</span>{" "}
      <b>{adults} Adults</b>
      {kids > 0 && <> · <b>{kids} Kids</b></>}
    </p>

    {discount > 0 && (
      <p className="text-emerald-500 font-semibold">
        Discount Applied: {discount}%
      </p>
    )}
  </div>

  <div className="border-t pt-6 space-y-2">
    <p className="text-sm uppercase tracking-wide opacity-70">
      Total Price
    </p>
    <p className="text-4xl font-extrabold text-emerald-500">
      ₹{totalPrice}
    </p>
  </div>

  {/* Optional CTA for desktop */}
  <div className="hidden lg:block pt-4">
    <p className="text-xs opacity-60">
      Taxes included · Secure booking
    </p>
  </div>
</div>


      {/* ================= CONFIRM MODAL ================= */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 w-[90%] max-w-md relative">
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-4"
            >
              <X />
            </button>

            <h3 className="text-xl font-bold text-emerald-500 mb-4">
              Confirm Booking
            </h3>

            <p><b>{search}</b></p>
            <p>{checkIn} → {checkOut}</p>

            <p className="mt-3 text-lg font-bold text-emerald-500">
              ₹{totalPrice}
            </p>

            <button
              onClick={confirmBooking}
              className="mt-6 w-full py-3 rounded-2xl bg-emerald-500 text-black font-bold"
            >
              Confirm & Pay
            </button>
          </div>
        </div>
      )}

      {/* ================= CALENDAR (UNCHANGED LOGIC) ================= */}
      {openCalendar && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-gray-900 text-white rounded-3xl w-[320px] p-5">
            <div className="flex justify-between mb-4">
              <h3 className="font-bold">
                {currentMonth.toLocaleString("default", { month: "long" })} {year}
              </h3>
              <div className="flex gap-2">
                <button onClick={() => setCurrentMonth(new Date(year, month - 1, 1))}>
                  <ChevronLeft />
                </button>
                <button onClick={() => setCurrentMonth(new Date(year, month + 1, 1))}>
                  <ChevronRight />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 text-center text-sm mb-2">
              {daysShort.map((d) => <div key={d}>{d}</div>)}
            </div>

            <div className="grid grid-cols-7 gap-2">
              {[...Array(firstDay)].map((_, i) => <div key={i} />)}
              {[...Array(daysInMonth)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => selectDate(i + 1)}
                  className="h-9 w-9 rounded-full hover:bg-emerald-500 hover:text-black"
                >
                  {i + 1}
                </button>
              ))}
            </div>

            <button
              onClick={() => setOpenCalendar(null)}
              className="mt-6 w-full py-2 rounded-xl bg-emerald-500 text-black font-semibold"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  </div>
);

}
