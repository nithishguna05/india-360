import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaGlobeAsia,
  FaRoute,
  FaUsers,
  FaShieldAlt,
  FaMapMarkedAlt,
  FaHandshake,
  FaStar,
} from "react-icons/fa";

export default function About() {
  const navigate = useNavigate();

  return (
    <section className="bg-gray-50 dark:bg-gray-900 py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">

        {/* ================= HERO ================= */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-28">
          <div>
            <span className="inline-block mb-4 text-sm font-semibold text-green-600 tracking-wide">
              ABOUT INDIA 360
            </span>

            <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
              Curating journeys that <br />
              <span className="text-green-600">feel real & unforgettable</span>
            </h1>

            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-xl">
              India 360 is a professional travel company focused on authentic
              experiences, smart planning, and seamless journeys across India.
            </p>

            {/* RUNNING STATS */}
            <div className="mt-10 flex flex-wrap gap-10">
              <Stat value={100} label="Destinations Covered" />
              <Stat value={5} label="Happy Travelers" suffix="K+" />
              <Stat value={10} label="Years of Expertise" />
            </div>
          </div>

          <div className="relative">
            <img
              src="/about.jpg"
              alt="India 360"
              className="rounded-3xl w-full h-[800px] object-cover shadow-xl"
            />

            <div className="absolute -bottom-8 -left-8 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hidden md:block">
              <div className="flex items-center gap-3">
                <FaStar className="text-green-600 text-2xl" />
                <p className="font-semibold text-gray-800 dark:text-gray-200">
                  Trusted by thousands of travelers
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ================= STORY ================= */}
        <div className="grid lg:grid-cols-3 gap-14 mb-32">
          <StoryCard
            title="Who We Are"
            text="India 360 is built by travel professionals who understand that great journeys require more than destinations."
          />
          <StoryCard
            title="Our Philosophy"
            text="We focus on balance — comfort, timing, authenticity, and safety in every journey."
          />
          <StoryCard
            title="What We Do"
            text="From heritage trails to nature escapes and adventure travel, we deliver reliable experiences."
          />
        </div>

        {/* ================= CORE VALUES ================= */}
        <div className="mb-32">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-14">
            Our Core Values
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <ValueCard
              icon={<FaGlobeAsia />}
              title="Authentic Travel"
              text="Experiences rooted in real culture and local communities."
            />
            <ValueCard
              icon={<FaRoute />}
              title="Smart Planning"
              text="Well-structured itineraries with comfort and balance."
            />
            <ValueCard
              icon={<FaUsers />}
              title="Expert Team"
              text="Professional guides and trusted partners."
            />
            <ValueCard
              icon={<FaShieldAlt />}
              title="Trust & Safety"
              text="Safety-first operations and reliable support."
            />
          </div>
        </div>

        {/* ================= WHY CHOOSE US ================= */}
        <div className="mb-32">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-14">
            Why Choose India 360
          </h2>

          <div className="grid md:grid-cols-3 gap-12">
            <FeatureCard
              icon={<FaMapMarkedAlt />}
              title="Pan-India Coverage"
              text="Curated destinations across every region of India."
            />
            <FeatureCard
              icon={<FaHandshake />}
              title="Personalized Service"
              text="Trips designed around your interests and pace."
            />
            <FeatureCard
              icon={<FaUsers />}
              title="End-to-End Support"
              text="Complete assistance before, during, and after travel."
            />
          </div>
        </div>

        {/* ================= CTA (NEW STYLE) ================= */}
        <div className="border border-gray-200 dark:border-gray-700 rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="relative pl-6">
            <span className="absolute left-0 top-1 w-1 h-full bg-green-600 rounded-full" />

            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              Ready to explore India the right way?
            </h3>

            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-xl">
              Let our travel experts design a journey tailored just for you —
              comfortable, authentic, and unforgettable.
            </p>
          </div>

          <button
            onClick={() => navigate("/contact")}
            className="px-5 py-4 rounded-full font-sm text-white bg-green-600 hover:bg-green-700 transition shadow-md"
          >
            Talk to a Travel Expert
          </button>
        </div>

      </div>
    </section>
  );
}

/* ================= COMPONENTS ================= */

function Stat({ value, label, suffix = "+" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const increment = Math.max(Math.floor(duration / value), 20);

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === value) clearInterval(timer);
    }, increment);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <div>
      <p className="text-4xl font-bold text-gray-900 dark:text-white">
        {count}{suffix}
      </p>
      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
        {label}
      </p>
    </div>
  );
}

function StoryCard({ title, text }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl border border-gray-100 dark:border-gray-700">
      <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
        {title}
      </h4>
      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
        {text}
      </p>
    </div>
  );
}

function ValueCard({ icon, title, text }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl border border-gray-100 dark:border-gray-700 hover:shadow-lg transition">
      <div className="text-green-600 text-3xl mb-5">{icon}</div>
      <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
        {title}
      </h4>
      <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
        {text}
      </p>
    </div>
  );
}

function FeatureCard({ icon, title, text }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-10 rounded-2xl border border-gray-100 dark:border-gray-700 hover:-translate-y-1 transition">
      <div className="text-green-600 text-4xl mb-6">{icon}</div>
      <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
        {title}
      </h4>
      <p className="mt-4 text-gray-600 dark:text-gray-400 leading-relaxed">
        {text}
      </p>
    </div>
  );
}
