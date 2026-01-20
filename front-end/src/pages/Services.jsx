import React, { useEffect, useState, useRef } from "react";
import {
  FaPlane,
  FaHotel,
  FaUserTie,
  FaUtensils,
  FaHiking,
  FaBus,
  FaStar,
  FaRegStar,
} from "react-icons/fa";
import { motion, AnimatePresence, useInView } from "framer-motion";

/* ---------------- DATA ---------------- */

const services = [
  { title: "Flight Booking", desc: "Best routes at the right price.", icon: FaPlane },
  { title: "Premium Stays", desc: "Verified hotels & resorts.", icon: FaHotel },
  { title: "Local Guides", desc: "Certified destination experts.", icon: FaUserTie },
  { title: "Food Experiences", desc: "Authentic local cuisines.", icon: FaUtensils },
  { title: "Adventure Tours", desc: "Trekking, rafting & more.", icon: FaHiking },
  { title: "Local Transport", desc: "Safe & comfortable travel.", icon: FaBus },
];

const reviews = [
  { name: "Asha", text: "Wonderful experience from start to end!", rating: 5 },
  { name: "Ravi", text: "Excellent planning and great guides.", rating: 4 },
  { name: "Meera", text: "Everything was smooth and stress-free.", rating: 5 },
  { name: "Karan", text: "Hotels and transport were perfect.", rating: 4 },
];

const stats = [
  { label: "Happy Travelers", value: 1200 },
  { label: "Destinations Covered", value: 30 },
  { label: "Tours Completed", value: 640 },
  { label: "5★ Reviews", value: 980 },
];

/* ---------------- MAIN COMPONENT ---------------- */

export default function Services() {
  const [index, setIndex] = useState(0);
  const [pause, setPause] = useState(false);

  useEffect(() => {
    if (pause) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % reviews.length),
      4000
    );
    return () => clearInterval(timer);
  }, [pause]);

  return (
    <section className="bg-gray-50 dark:bg-gray-900 py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">

        {/* ================= HEADER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
            Our Services
          </h2>
          <p className="mt-5 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Everything you need for a seamless, safe, and unforgettable journey
            across India.
          </p>
        </motion.div>

        {/* ================= SERVICES GRID ================= */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-28">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-white dark:bg-gray-800 rounded-3xl p-8 border border-gray-100 dark:border-gray-700 hover:shadow-xl transition"
              >
                <div className="w-14 h-14 mb-6 flex items-center justify-center rounded-2xl bg-green-100 text-green-600 text-2xl">
                  <Icon />
                </div>

                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {s.title}
                </h3>
                <p className="mt-3 text-gray-600 dark:text-gray-400">
                  {s.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* ================= STATS (RUNNING NUMBERS) ================= */}
        <StatsSection />

        {/* ================= REVIEWS ================= */}
        <div
          className="mt-32 text-center"
          onMouseEnter={() => setPause(true)}
          onMouseLeave={() => setPause(false)}
        >
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-14">
            What Our Travelers Say
          </h3>

          <div className="max-w-xl mx-auto relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(e, info) => {
                  if (info.offset.x < -80)
                    setIndex((index + 1) % reviews.length);
                  if (info.offset.x > 80)
                    setIndex((index - 1 + reviews.length) % reviews.length);
                }}
                className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-green-600 text-white flex items-center justify-center font-bold">
                      {reviews[index].name[0]}
                    </div>
                    <strong className="text-gray-900 dark:text-white">
                      {reviews[index].name}
                    </strong>
                  </div>

                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) =>
                      i < reviews[index].rating ? (
                        <FaStar key={i} />
                      ) : (
                        <FaRegStar key={i} />
                      )
                    )}
                  </div>
                </div>

                <p className="text-gray-600 dark:text-gray-400 italic">
                  “{reviews[index].text}”
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center gap-2 mt-6">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`w-3 h-3 rounded-full transition ${
                    i === index ? "bg-green-600" : "bg-green-200"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ================= VIDEO ================= */}
        <div className="mt-32 text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-12">
            Experience Our Services
          </h3>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-gray-200 dark:border-gray-800"
          >
            <div className="relative aspect-video">
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/Scxs7L0vhZ4"
                title="Tourism Services"
                frameBorder="0"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </motion.div>

          <p className="mt-6 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            From planning to execution, we ensure comfort, authenticity,
            and unforgettable memories.
          </p>
        </div>

      </div>
    </section>
  );
}

/* ---------------- STATS COMPONENT ---------------- */

function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div
      ref={ref}
      className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mt-28"
    >
      {stats.map((s, i) => (
        <StatCard key={i} label={s.label} value={s.value} start={isInView} />
      ))}
    </div>
  );
}

function StatCard({ value, label, start }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let current = 0;
    const duration = 1800;
    const step = Math.max(Math.floor(duration / value), 20);

    const timer = setInterval(() => {
      current += 1;
      setCount(current);
      if (current === value) clearInterval(timer);
    }, step);

    return () => clearInterval(timer);
  }, [start, value]);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 text-center border border-gray-100 dark:border-gray-700">
      <p className="text-4xl font-bold text-green-600">
        {count}+
      </p>
      <p className="mt-2 text-gray-600 dark:text-gray-400">
        {label}
      </p>
    </div>
  );
}
