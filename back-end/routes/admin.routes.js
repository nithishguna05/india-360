const express = require("express");
const router = express.Router();

const Booking = require("../models/Booking");
const User = require("../models/User");
const adminAuth = require("../middleware/admin.middleware");

/* ================= ADMIN DASHBOARD ================= */
router.get("/dashboard", adminAuth, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();

    const bookings = await Booking.find();
    const totalBookings = bookings.length;

    const totalRevenue = bookings.reduce(
      (sum, b) => sum + (b.totalPrice || 0),
      0
    );

    res.json({
      totalUsers,
      totalBookings,
      totalRevenue,
    });
  } catch (err) {
    res.status(500).json({ message: "Admin dashboard error" });
  }
});

/* ================= ADMIN BOOKINGS TABLE ================= */
router.get("/bookings", adminAuth, async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
});



/* ================= UPDATE BOOKING STATUS ================= */
router.put("/bookings/:id/status", adminAuth, async (req, res) => {
  try {
    const { status } = req.body;

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: "Failed to update status" });
  }
});




/* ================= DELETE BOOKING ================= */
router.delete("/bookings/:id", adminAuth, async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.json({ message: "Booking deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete booking" });
  }
});



/* ================= ADMIN USERS LIST ================= */
router.get("/users", adminAuth, async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch users" });
  }
});

/* ================= DELETE USER ================= */
router.delete("/users/:id", adminAuth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.isAdmin) {
      return res.status(403).json({ message: "Cannot delete admin user" });
    }

    await user.deleteOne();
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete user" });
  }
});

/* ================= PROMOTE USER TO ADMIN ================= */
router.put("/users/:id/promote", adminAuth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.isAdmin) {
      return res.status(400).json({ message: "User is already admin" });
    }

    user.isAdmin = true;
    await user.save();

    res.json({ message: "User promoted to admin" });
  } catch (err) {
    res.status(500).json({ message: "Failed to promote user" });
  }
});

/* ================= DEMOTE ADMIN TO USER ================= */
router.put("/users/:id/demote", adminAuth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!user.isAdmin) {
      return res.status(400).json({ message: "User is not an admin" });
    }

    user.isAdmin = false;
    await user.save();

    res.json({ message: "Admin demoted to user" });
  } catch (err) {
    res.status(500).json({ message: "Failed to demote admin" });
  }
});



/* ================= ADMIN ANALYTICS ================= */
// router.get("/analytics", adminAuth, async (req, res) => {
//   try {
//     const bookings = await Booking.find();

//     const stats = {};

//     bookings.forEach((b) => {
//       const date = new Date(b.createdAt).toISOString().split("T")[0];

//       if (!stats[date]) {
//         stats[date] = { date, bookings: 0, revenue: 0 };
//       }

//       stats[date].bookings += 1;
//       stats[date].revenue += b.totalPrice || 0;
//     });

//     res.json(Object.values(stats));
//   } catch (err) {
//     res.status(500).json({ message: "Analytics error" });
//   }
// });
/* =================  ================= */
router.get("/analytics", adminAuth, async (req, res) => {
  try {
    const { from, to } = req.query;

    const query = {};
    if (from && to) {
      query.createdAt = {
        $gte: new Date(from),
        $lte: new Date(to),
      };
    }

    const bookings = await Booking.find(query);

    const stats = {};

    bookings.forEach((b) => {
      const date = new Date(b.createdAt).toISOString().split("T")[0];

      if (!stats[date]) {
        stats[date] = { date, bookings: 0, revenue: 0 };
      }

      stats[date].bookings += 1;
      stats[date].revenue += b.totalPrice || 0;
    });

    res.json(Object.values(stats));
  } catch (err) {
    res.status(500).json({ message: "Analytics error" });
  }
});

/* ================= ADMIN MONTHLY ANALYTICS ================= */
router.get("/analytics/monthly", adminAuth, async (req, res) => {
  try {
    const bookings = await Booking.find();

    const stats = {};

    bookings.forEach((b) => {
      const d = new Date(b.createdAt);

      // YYYY-MM format
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;

      if (!stats[key]) {
        stats[key] = {
          date: key,
          bookings: 0,
          revenue: 0,
        };
      }

      stats[key].bookings += 1;
      stats[key].revenue += b.totalPrice || 0;
    });

    // convert object → sorted array
    const result = Object.values(stats).sort(
      (a, b) => new Date(a.date) - new Date(b.date)
    );

    res.json(result);
  } catch (err) {
    res.status(500).json({ message: "Monthly analytics error" });
  }
});






module.exports = router;
