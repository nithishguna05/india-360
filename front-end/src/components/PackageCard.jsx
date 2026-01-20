import { FaHeart, FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { useWishlist } from "../context/WishlistContext";

export default function PackageCard({ p, index }) {
  const nav = useNavigate();
  const { wishlist, toggleWishlist, LIMIT } = useWishlist();
  const isWishlisted = wishlist.includes(p.id);

  const handleWishlist = (e) => {
    e.stopPropagation();

    if (!isWishlisted && wishlist.length >= LIMIT) {
      toast.error(`Wishlist limit (${LIMIT}) reached`);
      return;
    }

    toggleWishlist(p.id);

    toast.success(
      isWishlisted ? "Removed from wishlist" : "Added to wishlist",
      { id: `wishlist-${p.id}` }
    );
  };

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={index * 60}
      className="
        group rounded-3xl overflow-hidden
        bg-white dark:bg-[#0f172a]
        shadow-md hover:shadow-xl
        transition-all duration-500
        hover:-translate-y-1
      "
    >
      {/* IMAGE */}
      <div className="relative h-60 overflow-hidden">
        <img
          src={p.image}
          alt={p.title}
          className="
            w-full h-full object-cover
            transition-transform duration-700
            group-hover:scale-105
          "
        />

        {/* WISHLIST */}
        <motion.button
          whileTap={{ scale: 0.8 }}
          animate={isWishlisted ? { scale: [1, 1.3, 1] } : {}}
          onClick={handleWishlist}
          className="
            absolute top-4 right-4
            w-9 h-9 rounded-full
            bg-white/80 backdrop-blur
            flex items-center justify-center
            transition hover:scale-110
          "
        >
          <FaHeart
            className={`${
              isWishlisted ? "text-rose-500" : "text-gray-400"
            }`}
          />
        </motion.button>
      </div>

      {/* CONTENT */}
      <div className="p-5 space-y-3">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">{p.title}</h3>
          <div className="flex items-center gap-1 text-amber-500 text-sm">
            <FaStar /> {p.rating || "4.7"}
          </div>
        </div>

        <p className="text-sm text-gray-500">
          {p.location} • {p.duration}
        </p>

        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
          {p.highlightsList.join(" • ")}
        </p>

        <div className="flex items-center justify-between pt-3">
          <span className="text-lg font-semibold text-emerald-600">
            ₹{p.price}
          </span>

          <button
            onClick={() => nav(`/package/${p.id}`)}
            className="
              px-5 py-2 rounded-xl
              text-sm font-semibold text-white
              bg-gradient-to-r from-teal-500 to-emerald-600
              hover:scale-105 transition
            "
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}
