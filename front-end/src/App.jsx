import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";

/* LAYOUT */
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

/* PAGES */
import Home from "./pages/Home";
import Destinations from "./pages/Destinations";
import StatePage from "./pages/StatePage";
import Tours from "./pages/Tours";
import PackagePage from "./pages/PackagePage";
import BookNow from "./pages/BookNow";
import Gallery from "./pages/Gallery";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Wishlist from "./pages/Wishlist";
import Payment from "./pages/Payment";
import ThankYou from "./pages/ThankYou";
import MyBookings from "./pages/MyBookings";
import Profile from "./pages/Profile";

/* ADMIN */
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProtectedRoute from "./routes/AdminProtectedRoute";
import AdminBookings from "./pages/admin/AdminBookings";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminCharts from "./pages/admin/AdminCharts";
import AdminProfile from "./pages/admin/AdminProfile";





/* UTILS */
import ScrollToTopButton from "./components/ScrollToTopButton";
import ScrollToTop from "./pages/ScrollToTop";

export default function App() {
  const location = useLocation();

  // 🔐 Hide Navbar & Footer for auth + admin
  const hideLayout =
    location.pathname === "/login" ||
    location.pathname === "/signup" ||
    location.pathname.startsWith("/admin");

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100">
      <ScrollToTop />

      {!hideLayout && <Navbar />}

      <main className={`flex-1 ${!hideLayout ? "pt-20" : ""}`}>
        <Routes>
          {/* AUTH */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* USER SITE */}
          <Route path="/" element={<Home />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/state/:slug" element={<StatePage />} />
          <Route path="/tours" element={<Tours />} />
          <Route path="/package/:id" element={<PackagePage />} />
          <Route path="/book" element={<BookNow />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/profile" element={<Profile />} />


          {/* 🔐 ADMIN */}
          <Route
            path="/admin/dashboard"
            element={
              <AdminProtectedRoute>
                <AdminDashboard />
              </AdminProtectedRoute>
            }


          />

          <Route
            path="/admin/bookings"
            element={
              <AdminProtectedRoute>
                <AdminBookings />
              </AdminProtectedRoute>
            }
          />

          <Route
            path="/admin/users"
            element={
              <AdminProtectedRoute>
                <AdminUsers />
              </AdminProtectedRoute>
            }
          />

          <Route
            path="/admin/charts"
            element={
              <AdminProtectedRoute>
                <AdminCharts />
              </AdminProtectedRoute>
            }
          />

          <Route
  path="/admin/profile"
  element={
    <AdminProtectedRoute>
      <AdminProfile />
    </AdminProtectedRoute>
  }
/>




        </Routes>
      </main>

      {!hideLayout && <Footer />}
      {!hideLayout && <ScrollToTopButton />}
    </div>
  );
}
