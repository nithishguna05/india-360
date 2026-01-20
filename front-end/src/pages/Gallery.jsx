import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

export default function LesserKnownWonders() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const destinations = [
    { title: "Kanthalloor", subtitle: "Kashmir of Kerala", location: "Kerala", image: "/assets/gallery/kanthalloor.jpg" },
    { title: "Ziro Valley", subtitle: "Hidden gem of Arunachal", location: "Arunachal", image: "/assets/gallery/Ziro-Valley.webp" },
    { title: "Gokarna", subtitle: "Tranquil beaches of Karnataka", location: "Karnataka", image: "/assets/gallery/gokarana.jpg" },
    { title: "Majuli", subtitle: "World's largest river island", location: "Assam", image: "/assets/gallery/Majuli.jpg" },
    { title: "Chopta", subtitle: "Mini Switzerland of India", location: "Uttarakhand", image: "/assets/gallery/Chopta.webp" },
    { title: "Mandarmani", subtitle: "Golden beach of Bengal", location: "West Bengal", image: "/assets/gallery/mandarmani.jpg" },
    { title: "Spiti Valley", subtitle: "The middle land", location: "Himachal Pradesh", image: "/assets/gallery/spilti.jpg" },
    { title: "Lonar Lake", subtitle: "Meteor lake of Maharashtra", location: "Maharashtra", image: "/assets/gallery/lonar.jpg" },
    { title: "Tawang", subtitle: "Monasteries & mountains", location: "Arunachal Pradesh", image: "/assets/gallery/wangTawang.jpg" },
    { title: "Dzukou Valley", subtitle: "Valley of flowers", location: "Nagaland", image: "/assets/gallery/dzuko.jpg" },
    { title: "Dhanushkodi", subtitle: "End Of India", location: "Tamil Nadu", image: "/assets/gallery/Dhanushkodi.avif" },
  ];

  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  useEffect(() => {
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          setCurrentIndex((c) => (c + 1) % destinations.length);
          return 0;
        }
        return p + 2;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [currentIndex, destinations.length]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % destinations.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + destinations.length) % destinations.length);
    setProgress(0);
  };

  const getIndex = (index) => (index + destinations.length) % destinations.length;

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      {/* Header */}
      <h3 className="text-gray-400 tracking-wide mb-2">
        Uncover India's
      </h3>
      <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-gray-700 mb-10">
        LESSER KNOWN WONDERS
      </h1>

      {/* Carousel */}
      <div className="relative flex items-center justify-center w-full max-w-6xl">
        {/* Left Slide */}
        <div className="hidden lg:block w-1/3 px-2 opacity-60">
          <img
            src={destinations[getIndex(currentIndex - 1)].image}
            alt=""
            className="rounded-2xl h-[250px] lg:h-[350px] w-full object-cover"
          />
        </div>

        {/* Center Slide */}
        <div className="w-full sm:w-2/3 lg:w-1/3 px-2">
          <div className="relative group overflow-hidden rounded-2xl shadow-2xl">
            {/* IMAGE */}
            <img
              src={destinations[currentIndex].image}
              alt=""
              className="h-[220px] sm:h-[300px] lg:h-[400px] w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent group-hover:from-black/80 transition" />

            {/* TEXT */}
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <h2 className="text-lg sm:text-2xl lg:text-3xl font-bold text-green-400">
                {destinations[currentIndex].title}
              </h2>
              <p className="text-xs sm:text-sm lg:text-base text-gray-200">
                {destinations[currentIndex].subtitle}
              </p>
            </div>

            {/* LOCATION */}
            <div className="absolute bottom-4 right-4 text-xs sm:text-sm text-white bg-black/40 px-3 py-1 rounded-full backdrop-blur">
              {destinations[currentIndex].location}
            </div>
          </div>
        </div>

        {/* Right Slide */}
        <div className="hidden sm:block w-1/3 px-2 opacity-60">
          <img
            src={destinations[getIndex(currentIndex + 1)].image}
            alt=""
            className="rounded-2xl h-[200px] lg:h-[350px] w-full object-cover"
          />
        </div>
      </div>

      {/* Arrows */}
      <div className="flex justify-center gap-6 mt-6">
        <button
          onClick={handlePrev}
          className="p-3 rounded-full bg-white shadow hover:bg-gray-200 transition"
        >
          <FaArrowLeft className="text-gray-600" />
        </button>
        <button
          onClick={handleNext}
          className="p-3 rounded-full bg-white shadow hover:bg-gray-200 transition"
        >
          <FaArrowRight className="text-gray-600" />
        </button>
      </div>

      {/* Dots */}
      <div className="flex justify-center mt-8 gap-3">
        {destinations.map((_, idx) => {
          const isActive = idx === currentIndex;
          return (
            <button
              key={idx}
              onClick={() => { setCurrentIndex(idx); setProgress(0); }}
              className={`relative h-2 rounded-full transition-all ${
                isActive ? "w-10 bg-green-200" : "w-3 bg-gray-300"
              }`}
            >
              {isActive && (
                <span
                  className="absolute left-0 top-0 h-full bg-green-600 rounded-full"
                  style={{ width: `${progress}%` }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
