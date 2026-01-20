import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollToTopButton from "../components/ScrollToTopButton";
import ScrollToTop from "../pages/ScrollToTop";
import { Outlet } from "react-router-dom";

export default function ProtectedLayout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main className="flex-1 pt-20">
        <Outlet />
      </main>
      <Footer />
      <ScrollToTopButton />
    </>
  );
}
