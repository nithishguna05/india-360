import React, { useEffect, useState, useMemo } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import {
  CalendarDays,
  MapPin,
  Users,
  IndianRupee,
  FileText,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { jsPDF } from "jspdf";

import { destinations } from "../data/destination";
import packages from "../data/packages";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openId, setOpenId] = useState(null);
  const [filter, setFilter] = useState("all"); // 👈 NEW

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  /* ================= FETCH ================= */
  useEffect(() => {
    if (!token) {
      toast.error("Please login to view bookings");
      navigate("/login");
      return;
    }

    const fetchBookings = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/bookings/my", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (!res.ok) throw new Error();
        setBookings(data);
      } catch {
        toast.error("Failed to load bookings");
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [token, navigate]);

  /* ================= STATS ================= */
  const stats = useMemo(() => {
    const total = bookings.length;
    const confirmed = bookings.filter(b => b.status?.toLowerCase() === "confirmed").length;
    const cancelled = bookings.filter(b => b.status?.toLowerCase() === "cancelled").length;
    const completed = bookings.filter(b => b.status?.toLowerCase() === "completed").length;
    return { total, confirmed, cancelled, completed };
  }, [bookings]);

  /* ================= FILTER ================= */
  const filteredBookings = useMemo(() => {
    if (filter === "all") return bookings;
    return bookings.filter(
      (b) => b.status?.toLowerCase() === filter
    );
  }, [bookings, filter]);

  /* ================= IMAGE ================= */
  const getImage = (b) => {
    const pkg = packages.find(
      (p) =>
        p.location?.toLowerCase() === b.destination?.toLowerCase() ||
        p.title?.toLowerCase() === b.destination?.toLowerCase()
    );

    if (pkg?.image) return pkg.image;
    if (pkg?.heroPoster) return pkg.heroPoster;

    const dest = destinations.find(
      (d) => d.title?.toLowerCase() === b.destination?.toLowerCase()
    );

    return dest?.heroPoster || "/placeholder.jpg";
  };

  /* ================= STATUS STYLE ================= */
  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "cancelled":
        return "bg-red-500/15 text-red-400";
      case "completed":
        return "bg-blue-500/15 text-blue-400";
      default:
        return "bg-green-500/15 text-green-400";
    }
  };

  /* ================= INVOICE ================= */
  const downloadInvoice = (b) => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Travel Booking Invoice", 20, 20);
    doc.setFontSize(12);
    doc.text(`Destination: ${b.destination}`, 20, 40);
    doc.text(`Dates: ${b.checkIn} → ${b.checkOut}`, 20, 50);
    doc.text(`Guests: ${b.adults} Adults, ${b.kids} Kids`, 20, 60);
    doc.text(`Amount Paid: ₹${b.totalPrice}`, 20, 70);
    doc.text(`Status: ${b.status}`, 20, 80);
    doc.save(`Invoice-${b.destination}.pdf`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#020617]">
        <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] py-20 px-4">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold text-emerald-400 mb-10">
          My Bookings
        </h1>

        {/* ================= STATS (CLICKABLE) ================= */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-14">
          <StatCard title="Total" value={stats.total} active={filter==="all"} onClick={()=>setFilter("all")} />
          <StatCard title="Confirmed" value={stats.confirmed} color="emerald" active={filter==="confirmed"} onClick={()=>setFilter("confirmed")} />
          <StatCard title="Cancelled" value={stats.cancelled} color="red" active={filter==="cancelled"} onClick={()=>setFilter("cancelled")} />
          <StatCard title="Completed" value={stats.completed} color="blue" active={filter==="completed"} onClick={()=>setFilter("completed")} />
        </div>

        {/* ================= BOOKINGS ================= */}
        {filteredBookings.length === 0 ? (
          <p className="text-center text-gray-400 py-20">
            No bookings found for this filter
          </p>
        ) : (
          <div className="space-y-10">
            {filteredBookings.map((b) => (
              <div
                key={b._id}
                className="bg-gradient-to-br from-[#0b1220] to-[#020617]
                rounded-3xl overflow-hidden shadow-xl hover:translate-y-[-2px] transition"
              >
                <div className="flex flex-col lg:flex-row">
                  <img
                    src={getImage(b)}
                    alt={b.destination}
                    className="w-full lg:w-[420px] h-72 object-cover"
                  />

                  <div className="flex-1 p-8 text-gray-300 space-y-6">
                    <div className="flex justify-between items-start">
                      <h2 className="text-2xl font-semibold text-white flex items-center gap-2">
                        <MapPin size={20} className="text-emerald-400" />
                        {b.destination}
                      </h2>

                      <span className={`px-4 py-1 rounded-full text-xs font-semibold ${getStatusStyle(b.status)}`}>
                        {b.status}
                      </span>
                    </div>

                    <p className="flex items-center gap-2 text-sm">
                      <CalendarDays size={15} />
                      {b.checkIn} → {b.checkOut}
                    </p>

                    <p className="flex items-center gap-2 text-sm">
                      <Users size={15} />
                      {b.adults} Adults, {b.kids} Kids
                    </p>

                    <p className="text-3xl font-bold text-emerald-400 flex items-center gap-1">
                      <IndianRupee size={22} />
                      {b.totalPrice}
                    </p>

                    <div className="flex gap-8 pt-4">
                      <button
                        onClick={() => setOpenId(openId === b._id ? null : b._id)}
                        className="flex items-center gap-1 text-sm"
                      >
                        Details {openId === b._id ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      </button>

                      <button
                        onClick={() => downloadInvoice(b)}
                        className="flex items-center gap-1 text-sm text-emerald-400"
                      >
                        <FileText size={14} /> Invoice
                      </button>
                    </div>
                  </div>
                </div>

                {openId === b._id && (
                  <div className="border-t border-white/10 px-8 py-6 text-sm text-gray-400">
                    <p><strong className="text-white">Destination:</strong> {b.destination}</p>
                    <p><strong className="text-white">Guests:</strong> {b.adults} Adults, {b.kids} Kids</p>
                    <p><strong className="text-white">Paid:</strong> ₹{b.totalPrice}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ================= STAT CARD ================= */
function StatCard({ title, value, color="emerald", active, onClick }) {
  const colors = {
    emerald: "text-emerald-400",
    red: "text-red-400",
    blue: "text-blue-400",
  };

  return (
    <button
      onClick={onClick}
      className={`bg-gradient-to-br from-[#0b1220] to-[#020617]
      rounded-2xl p-6 shadow-lg text-left transition
      ${active ? "ring-2 ring-emerald-500" : "hover:scale-[1.02]"}`}
    >
      <p className="text-sm text-gray-400">{title}</p>
      <p className={`text-3xl font-bold mt-2 ${colors[color]}`}>
        {value}
      </p>
    </button>
  );
}
