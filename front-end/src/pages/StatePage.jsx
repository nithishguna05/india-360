import React, { useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { destinations } from "../data/destination";
import { Helmet } from "react-helmet-async";
import {
  FaClock,
  FaWallet,
  FaCalendarAlt,
  FaChevronLeft,
  FaChevronRight,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function StatePage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const carouselRef = useRef(null);

  const state = destinations.find((s) => s.slug === slug);
  const similarStates = state
    ? destinations.filter((s) => s.region === state.region && s.slug !== slug)
    : [];

  /* Apple-style scroll reveal */
  useEffect(() => {
    window.scrollTo(0, 0);
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach(
          (e) => e.isIntersecting && e.target.classList.add("show")
        );
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const getPriceFromRange = (range) => {
    if (!range) return 0;
    const nums = range.replace(/[₹,]/g, "").match(/\d+/g);
    if (!nums) return 0;
    return Math.round((+nums[0] + +nums[1]) / 2);
  };

  const price = state ? getPriceFromRange(state.budgetRange) : 0;

  const scrollCarousel = (dir) => {
    carouselRef.current?.scrollBy({
      left: dir === "left" ? -340 : 340,
      behavior: "smooth",
    });
  };

  return (
    <div className="bg-white dark:bg-[#020617] text-gray-900 dark:text-gray-200">
      {!state ? null : (
        <>
          {/* SEO */}
          <Helmet>
            <title>{state.seo?.title}</title>
            <meta name="description" content={state.seo?.description} />
          </Helmet>

          {/* ================= HERO ================= */}
          <section className="relative h-screen">
            {state.heroVideo ? (
              <video
                src={state.heroVideo}
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <img
                src={state.heroPoster}
                alt={state.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-black/50 to-black/20" />

            <div className="relative h-full flex items-end">
              <div className="max-w-7xl mx-auto px-6 pb-28 w-full">
                <span className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-emerald-400 mb-4">
                  <FaMapMarkerAlt /> {state.region}
                </span>

                <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
                  {state.title}
                </h1>

                <p className="max-w-2xl mt-6 text-gray-300 text-lg leading-relaxed">
                  {state.description}
                </p>
              </div>
            </div>
          </section>

          {/* ================= QUICK INFO ================= */}
          <section className="relative -mt-24 z-10 reveal">
            <div className="max-w-6xl mx-auto px-6">
              <div className="grid md:grid-cols-3 gap-6 bg-white/90 dark:bg-[#020617]/90 backdrop-blur-xl
              border border-gray-200 dark:border-slate-800 rounded-3xl p-8 shadow-xl">
                <Info icon={<FaClock />} label="Best Time" value={state.bestTime} />
                <Info icon={<FaCalendarAlt />} label="Ideal Days" value={state.idealDays} />
                <Info icon={<FaWallet />} label="Budget" value={state.budgetRange} />
              </div>
            </div>
          </section>

          {/* ================= WHY VISIT ================= */}
          <section className="max-w-5xl mx-auto px-6 py-28 text-center reveal">
            <h2 className="text-4xl font-bold mb-8">
              Why visit <span className="text-emerald-400">{state.title}</span>?
            </h2>

            <p className="text-gray-500 dark:text-gray-400 text-lg">
              {state.description}
            </p>

            <div className="flex flex-wrap justify-center gap-3 mt-12">
              {state.experiences.map((e, i) => (
                <span
                  key={i}
                  className="px-6 py-2 rounded-full border border-gray-300 dark:border-slate-700
                  hover:bg-emerald-500 hover:text-black transition text-sm"
                >
                  {e}
                </span>
              ))}
            </div>
          </section>

          {/* ================= TOP ATTRACTIONS ================= */}
          <section className="max-w-7xl mx-auto px-6 py-24 reveal">
            <h2 className="text-4xl font-bold text-center mb-16">
              Top Attractions
            </h2>

            <div className="space-y-20">
              {state.attractions.map((a, i) => (
                <div key={i} className="flex flex-col md:flex-row gap-10 items-center">
                  
                  {/* IMAGE (WIDTH REDUCED ONLY) */}
                  <div className="relative rounded-3xl overflow-hidden h-[280px] w-full md:w-[420px]">
                    <img
                      src={a.img}
                      alt={a.name}
                      className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition"
                    />
                  </div>

                  {/* CONTENT */}
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-4">{a.name}</h3>
                    <p className="text-gray-500 dark:text-gray-400 text-lg">
                      {a.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ================= SIMILAR STATES ================= */}
          <section className="max-w-7xl mx-auto px-6 py-28 reveal">
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-4xl font-bold">
                Explore more in {state.region}
              </h2>

              <div className="flex gap-2">
                <button onClick={() => scrollCarousel("left")} className="p-3 rounded-full border">
                  <FaChevronLeft />
                </button>
                <button onClick={() => scrollCarousel("right")} className="p-3 rounded-full border">
                  <FaChevronRight />
                </button>
              </div>
            </div>

            <div ref={carouselRef} className="flex gap-6 overflow-x-auto no-scrollbar">
              {similarStates.map((s) => (
                <div
                  key={s.slug}
                  onClick={() => navigate(`/state/${s.slug}`)}
                  className="min-w-[300px] group cursor-pointer"
                >
                  <div className="relative h-[360px] rounded-3xl overflow-hidden">
                    <img
                      src={s.heroPoster}
                      alt={s.title}
                      className="absolute inset-0 w-full h-full object-cover
                      group-hover:scale-110 transition"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <h3 className="absolute bottom-6 left-6 text-2xl font-bold text-white">
                      {s.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ================= CTA ================= */}
          <section className="relative max-w-7xl mx-auto px-6 pb-32">
            <div className="relative rounded-[3.5rem] overflow-hidden h-[420px]">
              <img
                src={state.heroPoster}
                alt={state.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/70" />

              <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
                <h3 className="text-4xl md:text-5xl font-extrabold mb-6">
                  Start your journey to {state.title}
                </h3>

                <p className="text-gray-300 mb-4">Packages starting from</p>

                <p className="text-5xl font-extrabold text-emerald-400 mb-10">
                  ₹{price.toLocaleString()}
                </p>

                <button
                  onClick={() =>
                    navigate("/book", {
                      state: { type: "Place", name: state.title, price },
                    })
                  }
                  className="px-6 py-5 rounded-full bg-emerald-500 text-black
                  text-lg font-semibold hover:bg-emerald-400 hover:scale-105 transition"
                >
                  Plan Your Trip
                </button>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}

/* helper */
function Info({ icon, label, value }) {
  return (
    <div className="flex items-center gap-4">
      <span className="text-emerald-500 text-xl">{icon}</span>
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="font-semibold">{value}</p>
      </div>
    </div>
  );
}
