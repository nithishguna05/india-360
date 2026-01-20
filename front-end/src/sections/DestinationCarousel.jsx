import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { destinations } from "../data/destination";
import "./Dc.css";

const regions = [
  {
    name: "South India",
    icon: "/assets/icon/south.png",
    color: "#22c55e",
  },
  {
    name: "North India",
    icon: "/assets/icon/north.png",
    color: "#3b82f6",
  },
  {
    name: "East India",
    icon: "/assets/icon/east.png",
    color: "#f97316",
  },
  {
    name: "West India",
    icon: "/assets/icon/west.png",
    color: "#8b5cf6",
  },
  {
    name: "Northeast India",
    icon: "/assets/icon/northeast.png",
    color: "#14b8a6",
  },
  {
    name: "Central India",
    icon: "/assets/icon/central.png",
    color: "#ef4444",
  },
];

export default function CenteredCarousel() {
  const navigate = useNavigate();
  const [activeRegion, setActiveRegion] = useState("South India");
  const [index, setIndex] = useState(0);

  const activeColor =
    regions.find((r) => r.name === activeRegion)?.color || "#ff7a00";

  const states = useMemo(
    () => destinations.filter((d) => d.region === activeRegion),
    [activeRegion]
  );

  const prev = () =>
    setIndex((i) => (i === 0 ? states.length - 1 : i - 1));
  const next = () =>
    setIndex((i) => (i + 1) % states.length);

  return (
    <section className="region-wrapper">
      {/* LEFT */}
      <motion.div
        className="region-left"
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
      >
        {regions.map(({ name, icon, color }) => {
          const active = name === activeRegion;
          return (
            <motion.button
              key={name}
              className={`region-item ${active ? "active" : ""}`}
              style={{ color: active ? color : "#9a9a9a" }}
              onClick={() => {
                setActiveRegion(name);
                setIndex(0);
              }}
              variants={{
                hidden: { opacity: 0, y: -30 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ x: 6 }}
            >
              <span
                className="region-icon-img"
                style={{
                  maskImage: `url(${icon})`,
                  WebkitMaskImage: `url(${icon})`,
                  backgroundColor: active ? color : "#9a9a9a",
                }}
              ></span>

              {name}
            </motion.button>
          );
        })}
      </motion.div>

      {/* RIGHT */}
      <div className="region-right">
        <AnimatePresence mode="wait">
          
          <motion.div
            key={activeRegion}
            className="carousel-container cheetah-style"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.6, ease: "easeOut" }}

            
          >
            {/* IMAGE STACK */}
            <motion.div
              className="image-stack"
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 120 }}
            >
              {[0, 1, 2].map((i) => {
                const idx = (index + i) % states.length;
                return (
                  <motion.img
                    key={states[idx].slug + i}
                    src={states[idx].heroPoster}
                    className={`stack-img stack-${i}`}
                    whileHover={i === 0 ? { scale: 1.05, y: -6 } : {}}
                  />
                );
              })}
            </motion.div>

            {/* CONTENT */}
            {states.length > 0 && (
              <motion.div
                className="state-info"
                initial="hidden"
                animate="visible"
                variants={{
                  visible: { transition: { staggerChildren: 0.15 } },
                }}
              >
                <motion.div className="counter">
                  {index + 1} / {states.length}
                </motion.div>

                <motion.h2 style={{ color: activeColor }}>
                  {states[index].title}
                </motion.h2>

                <motion.p>{states[index].description}</motion.p>

                <motion.button
                  style={{ background: activeColor }}
                  onClick={() =>
                    navigate(`/state/${states[index].slug}`)
                  }
                >
                  Explore
                </motion.button>

                {/* ARROWS */}
                <div className="arrow-group">
                  <motion.button
                    style={{ color: activeColor }}
                    whileHover={{ rotate: -10, scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={prev}
                  >
                    <FaArrowLeft />
                  </motion.button>

                  <motion.button
                    style={{ color: activeColor }}
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={next}
                  >
                    <FaArrowRight />
                  </motion.button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
