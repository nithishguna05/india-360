import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const slides = [
  {
    title: "India-360",
    subtitle: "Discover India from every angle — culture,nature, and adventure.",
    video: "/assets/hero/India-360.mp4",
    poster: "/public/cover.jpg",
    path: "/",
  },
  {
    title: "Adventure",
    subtitle: "Feel the rush of mountains, rivers, and untamed trails.",
    video: "/assets/hero/Adventure.mp4",
    poster: "/assets/hero/adventure.jpg",
    path: "/adventure",
  },
  {
    title: "Nature",
    subtitle: "Breathe in lush landscapes and timeless natural beauty.",
    video: "/assets/hero/Nature.mp4",
    poster: "/assets/hero/nature.jpg",
    path: "/nature",
  },
  {
    title: "Wildlife",
    subtitle: "Witness rare wildlife in their purest natural habitats.",
    video: "/assets/hero/Wildlife.mp4",
    poster: "/assets/hero/wildlife.jpg",
    path: "/wildlife",
  },
  {
    title: "Heritage",
    subtitle: "Walk through centuries of history, art, and tradition.",
    video: "/assets/hero/Heritage.mp4",
    poster: "/assets/hero/Heritage.jpg",
    path: "/heritage",
  },
  {
    title: "Spiritual",
    subtitle: "Find peace, devotion, and soulful journeys across India.",
    video: "/assets/hero/Spiritual.mp4",
    poster: "/assets/hero/Spiritual.jpg",
    path: "/spiritual",
  },
];


export default function HeroHeader() {
  const [active, setActive] = useState(0);
  const [fadeKey, setFadeKey] = useState(0);
  const videoRefs = useRef([]);
  const startX = useRef(0);
  const navigate = useNavigate();

  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  /* 🔁 AUTO SLIDE (LIGHTWEIGHT) */
  useEffect(() => {
    const timer = setInterval(() => {
      setActive((p) => (p + 1) % slides.length);
      setFadeKey((k) => k + 1);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  /* ▶️ PLAY ONLY ACTIVE VIDEO */
  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i === active) {
        v.currentTime = 0;
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
  }, [active]);

  /* 📱 SWIPE */
  const onTouchStart = (e) => (startX.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    const diff = startX.current - e.changedTouches[0].clientX;
    if (diff > 50) setActive((p) => (p + 1) % slides.length);
    if (diff < -50) setActive((p) => (p - 1 + slides.length) % slides.length);
  };

  return (
    <section
      className="relative h-[90svh] bg-black overflow-hidden"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* SEO PRIMARY HEADING (ONCE) */}
      <h1 className="sr-only">India 360 – Discover the Beauty of India</h1>

      {/* VIDEOS */}
      {slides.map((s, i) => (
        <video
          key={i}
          ref={(el) => (videoRefs.current[i] = el)}
          src={s.video}
          poster={s.poster}
          muted
          playsInline
          preload="metadata"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
            i === active ? "opacity-100 z-10" : "opacity-0"
          }`}
        />
      ))}

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/45 z-20" />

      {/* LEFT NUMBER NAV */}
      <div className="absolute left-4 md:left-10 top-1/2 -translate-y-1/2 z-40 flex gap-3">
        <div className="w-[1px] h-56 bg-white/30" />
        <div className="flex flex-col justify-between h-56">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setActive(i);
                setFadeKey((k) => k + 1);
              }}
              className={`text-[11px] tracking-widest transition ${
                i === active ? "text-white font-semibold" : "text-white/40"
              }`}
            >
              {String(i + 1).padStart(2, "0")}
            </button>
          ))}
        </div>
      </div>

      {/* CONTENT */}
      <div className="relative z-40 h-full flex items-center px-6 md:px-24 left-9">
        <div className="max-w-md md:max-w-xl text-white text-center md:text-left">

          {/* FADE TEXT */}
          <div
            key={fadeKey}
            className="animate-fadeInUp"
          >
            <h2 className="text-1xl md:text-2xl font-semibold mb-2 he">
              {slides[active].title}
            </h2>

            <p className="text-sm md:text-base text-gray-200 mb-6 su">
              {slides[active].subtitle}
            </p>
          </div>

          {/* CTA */}
          <div className="flex justify-center md:justify-start gap-3">
            <button
              onClick={() => navigate("/book")}
              className="bg-yellow-400 px-6 md:px-8 py-2.5 rounded-full text-black text-sm font-semibold shadow active:scale-95"
            >
              Book Now
            </button>
            <button
              onClick={() => navigate("/destinations")}
              className="border border-white/60 px-6 md:px-8 py-2.5 rounded-full text-sm hover:bg-white/10"
            >
              Explore
            </button>
          </div>
        </div>
      </div>

      {/* DESKTOP THUMBS */}
      {/* <div className="hidden md:flex absolute bottom-20 right-16 z-40 gap-4">
        {slides.map((s, i) => (
          <div
            key={i}
            onClick={() => {
              setActive(i);
              setFadeKey((k) => k + 1);
            }}
            className={`cursor-pointer transition-all ${
              i === active ? "w-32 h-28 scale-105" : "w-24 h-20 opacity-60"
            }`}
          >
            <img src={s.poster} className="w-full h-full object-cover rounded-xl" />
            <p className="mt-1 text-xs text-white text-center">{s.title}</p>
          </div>
        ))}
      </div> */}

      {/* DESKTOP ARROWS */}
      <div className="hidden md:flex absolute bottom-3 right-16 z-40 gap-3">
        <button
          onClick={() => setActive((p) => (p - 1 + slides.length) % slides.length)}
          className="p-2 bg-white/20 rounded-full"
        >
          <ChevronLeft className="text-white" />
        </button>
        <button
          onClick={() => setActive((p) => (p + 1) % slides.length)}
          className="p-2 bg-white/20 rounded-full"
        >
          <ChevronRight className="text-white" />
        </button>
      </div>
    </section>
  );
}
