import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HeartOff, ArrowRight } from "lucide-react";
import packages from "../data/packages";
import { useWishlist } from "../context/WishlistContext";
import { useNavigate } from "react-router-dom";

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const navigate = useNavigate();

  const items = packages.filter((pkg) => wishlist.includes(pkg.id));

  return (
    <div className="min-h-screen bg-[#020617] px-4 py-20">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="mb-14 text-center">
          <h2 className="text-4xl font-bold text-white">
            Your Wishlist
          </h2>
          <p className="text-gray-400 mt-2">
            Trips you love — ready to book
          </p>

          {items.length > 0 && (
            <span
              className="
                inline-block mt-4 px-5 py-1.5 rounded-full
                bg-emerald-500/10 text-emerald-400
                text-sm font-medium
              "
            >
              {items.length} saved trips
            </span>
          )}
        </div>

        {/* EMPTY STATE */}
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
              ❤️
            </div>
            <p className="text-xl text-gray-300">
              Your wishlist is empty
            </p>
            <p className="text-gray-500 mt-2 max-w-sm">
              Browse packages and tap the heart icon to save trips
            </p>
          </div>
        ) : (
          <motion.div
            layout
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            <AnimatePresence>
              {items.map((pkg) => (
                <motion.div
                  key={pkg.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="
                    rounded-3xl overflow-hidden
                    bg-[#0b1220]
                    border border-white/10
                    hover:border-emerald-400/40
                    hover:shadow-xl
                    transition
                  "
                >
                  {/* IMAGE */}
                  <div className="relative h-64">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="
                        h-full w-full object-cover
                        transition duration-300
                        hover:brightness-95
                      "
                    />

                    {/* BADGES */}
                    <div className="absolute top-4 left-4 flex gap-2">
                      {pkg.duration && (
                        <span className="px-3 py-1 rounded-full text-xs bg-black/60 text-white">
                          {pkg.duration}
                        </span>
                      )}
                      {pkg.price && (
                        <span className="px-3 py-1 rounded-full text-xs bg-emerald-600 text-white">
                          ₹{pkg.price}
                        </span>
                      )}
                    </div>

                    {/* REMOVE ICON */}
                    <button
                      onClick={() => removeFromWishlist(pkg.id)}
                      className="
                        absolute top-4 right-4
                        bg-white p-2 rounded-full
                        text-red-600
                        hover:bg-red-500 hover:text-white
                        transition
                      "
                      title="Remove from wishlist"
                    >
                      <HeartOff size={16} />
                    </button>

                    {/* TITLE */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white text-lg font-semibold">
                        {pkg.title}
                      </h3>
                      <p className="text-gray-300 text-sm">
                        {pkg.location}
                      </p>
                    </div>
                  </div>

                  {/* CONTENT */}
                  <div className="p-5 space-y-4">
                    <p className="text-sm text-gray-400">
                      A premium travel experience crafted just for you.
                    </p>

                    {/* ACTIONS */}
                    <div className="flex flex-col gap-3">
                      {/* ✅ BOOK NOW – YOUR LOGIC */}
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
                          text-white font-semibold
                          transition
                        "
                      >
                        Book Now
                      </button>

                      {/* VIEW PACKAGE */}
                      <button
                        onClick={() => navigate(`/package/${pkg.id}`)}
                        className="
                          w-full flex items-center justify-center gap-2
                          py-2.5 rounded-xl
                          bg-white/5 text-gray-200
                          text-sm hover:bg-white/10
                          transition
                        "
                      >
                        View Package
                        <ArrowRight size={16} />
                      </button>

                      {/* REMOVE */}
                      <button
                        onClick={() => removeFromWishlist(pkg.id)}
                        className="
                          w-full py-2 rounded-xl
                          text-sm text-red-400
                          hover:text-red-300
                          transition
                        "
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}
