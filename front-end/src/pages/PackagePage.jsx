import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import packages from "../data/packages";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FaCheckCircle,
  FaStar,
  FaClock,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function PackagePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const pkg = packages.find(p => String(p.id) === id) || packages[0];
  const [activeTab, setActiveTab] = useState("overview");
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 700, once: true });
  }, []);

  const similarTours = packages.filter(p => p.id !== pkg.id).slice(0, 4);

  const faqs = [
    { q: "Is this tour family friendly?", a: "Yes, suitable for all age groups." },
    { q: "Are meals included?", a: "Breakfast is included." },
    { q: "Can I customize this tour?", a: "Yes, full customization available." },
    { q: "Cancellation policy?", a: "Free cancellation up to 48 hours." },
  ];

  const reviews = [
    { name: "Arjun Kumar", rating: 5, text: "Outstanding experience!" },
    { name: "Sneha Patel", rating: 4, text: "Great hotels and planning." },
    { name: "Rahul Verma", rating: 5, text: "Worth every rupee." },
  ];

  return (
    <div className="bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100">

      {/* ================= HERO ================= */}
      <section
        className="
          relative overflow-hidden
          h-[75vh] sm:h-[80vh] md:h-[85vh] lg:h-[90vh]
        "
      >
        {pkg.heroVideo ? (
          <video
            src={pkg.heroVideo}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <img
            src={pkg.heroPoster}
            alt={pkg.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {/* ===== CINEMATIC LAYERS (IMPORTANT) ===== */}
        <div className="absolute inset-0">
          {/* <div className="absolute inset-0 bg-black/50" /> */}
          {/* <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" /> */}
          {/* <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-transparent" /> */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />
        </div>

        {/* HERO CONTENT */}
        <div className="relative z-10 h-full flex items-end">
          <div
            className="
              max-w-7xl mx-auto w-full
              px-4 sm:px-6 lg:px-8
              pb-8 sm:pb-10 md:pb-14
            "
          >
            <h1
              className="
                text-2xl sm:text-2xl md:text-4xl lg:text-5xl
                font-extrabold leading-tight text-white
              "
            >
              {pkg.title}
            </h1>

            <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-200">
              <span className="flex items-center gap-2">
                <FaClock /> {pkg.duration}
              </span>
              <span className="flex items-center gap-2">
                <FaMapMarkerAlt /> {pkg.category}
              </span>
            </div>

            <p className="mt-4 text-2xl font-bold text-emerald-400">
              ₹{pkg.price}
            </p>
          </div>
        </div>
      </section>

      {/* ================= TABS ================= */}
      <div className="sticky top-20 z-30 bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 flex gap-4 py-4 text-sm font-semibold">
          {["overview", "itinerary", "reviews", "faq"].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`uppercase tracking-wide pb-2
                ${
                  activeTab === tab
                    ? "text-emerald-600 border-b-2 border-emerald-600"
                    : "text-gray-500 hover:text-emerald-500"
                }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* ================= MAIN ================= */}
      <section className="max-w-7xl mx-auto px-4 py-14 grid lg:grid-cols-3 gap-10">

        {/* LEFT CONTENT */}
        <div className="lg:col-span-2 space-y-12">

          {/* OVERVIEW */}
          {activeTab === "overview" && (
            <>
              <div>
                <h2 className="text-2xl font-bold mb-3">Overview</h2>
                <p className="text-gray-600 dark:text-gray-400">
                  Explore {pkg.title} with a perfectly crafted itinerary,
                  premium stays, and unforgettable experiences.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {pkg.highlightsList.map((item, i) => (
                  <div
                    key={i}
                    className="
                      flex items-start gap-3
                      bg-white dark:bg-gray-900
                      border border-gray-200 dark:border-gray-800
                      rounded-xl p-4
                    "
                  >
                    <FaCheckCircle className="text-emerald-500 mt-1" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* ITINERARY */}
          {activeTab === "itinerary" && (
            <div className="space-y-6">
              {pkg.tripPlan
                .split("\n")
                .filter(Boolean)
                .map((day, i) => (
                  <div
                    key={i}
                    className="
                      relative pl-10
                      bg-white dark:bg-gray-900
                      border border-gray-200 dark:border-gray-800
                      rounded-xl p-5
                    "
                  >
                    <span className="absolute left-4 top-6 h-3 w-3 rounded-full bg-emerald-500" />
                    <h4 className="font-semibold mb-1">
                      Day {i + 1}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400">
                      {day}
                    </p>
                  </div>
                ))}
            </div>
          )}

          {/* REVIEWS */}
          {activeTab === "reviews" && (
            <div className="space-y-4">
              {reviews.map((r, i) => (
                <div
                  key={i}
                  className="
                    bg-white dark:bg-gray-900
                    border border-gray-200 dark:border-gray-800
                    rounded-xl p-5
                  "
                >
                  <div className="flex justify-between">
                    <h4 className="font-semibold">{r.name}</h4>
                    <div className="flex gap-1 text-emerald-500">
                      {[...Array(r.rating)].map((_, i) => (
                        <FaStar key={i} />
                      ))}
                    </div>
                  </div>
                  <p className="mt-2 text-gray-600 dark:text-gray-400">
                    {r.text}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* FAQ */}
          {activeTab === "faq" && (
            <div className="space-y-3">
              {faqs.map((f, i) => (
                <div
                  key={i}
                  className="
                    bg-white dark:bg-gray-900
                    border border-gray-200 dark:border-gray-800
                    rounded-xl
                  "
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full px-5 py-4 flex justify-between"
                  >
                    <span>{f.q}</span>
                    <span className="text-emerald-500">
                      {openFaq === i ? "-" : "+"}
                    </span>
                  </button>
                  {openFaq === i && (
                    <div className="px-5 pb-4 text-gray-600 dark:text-gray-400">
                      {f.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* SIMILAR PACKAGES */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Similar Packages</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {similarTours.map(t => (
                <div
                  key={t.id}
                  onClick={() => navigate(`/package/${t.id}`)}
                  className="
                    cursor-pointer
                    bg-white dark:bg-gray-900
                    border border-gray-200 dark:border-gray-800
                    rounded-2xl overflow-hidden
                    hover:-translate-y-1 transition
                  "
                >
                  <img
                    src={t.image}
                    alt={t.title}
                    className="h-36 w-full object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold">{t.title}</h3>
                    <p className="text-sm text-gray-500">{t.duration}</p>
                    <p className="mt-2 font-bold text-emerald-600">
                      ₹{t.price}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT BOOK CARD */}
        <aside className="lg:sticky top-28 h-fit">
          <div
            className="
              bg-white dark:bg-gray-900
              border border-gray-200 dark:border-gray-800
              rounded-2xl p-6 shadow-lg
            "
          >
            <p className="text-gray-500">{pkg.duration}</p>
            <h3 className="text-3xl font-bold text-emerald-600 mb-4">
              ₹{pkg.price}
            </h3>

            <button
              onClick={() =>
                navigate("/book", {
                  state: {
                    type: "Package",
                    name: pkg.title,
                    price: pkg.price,
                  },
                })
              }
              className="
                w-full py-3 rounded-xl
                bg-emerald-600 hover:bg-emerald-700
                text-white font-semibold transition
              "
            >
              Book Now
            </button>
          </div>
        </aside>

      </section>
    </div>
  );
}
