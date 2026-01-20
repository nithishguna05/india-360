import React from "react";
import { createRoot } from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import App from "./App";
import "./index.css";

import AOS from "aos";
import "aos/dist/aos.css";

import { HelmetProvider } from "react-helmet-async";
import { WishlistProvider } from "./context/WishlistContext";
import { AuthProvider } from "./context/AuthContext";
import { Toaster } from "react-hot-toast";

AOS.init({ duration: 800, once: true });

const router = createBrowserRouter(
  [
    {
      path: "/*",
      element: (
        <AuthProvider>
          <WishlistProvider>
            <Toaster position="top-right" />
            <App />
          </WishlistProvider>
        </AuthProvider>
      ),
    },
  ],
  {
    future: {
      v7_startTransition: true,
      v7_relativeSplatPath: true,
    },
  }
);

createRoot(document.getElementById("root")).render(
  <HelmetProvider>
    <RouterProvider router={router} />
  </HelmetProvider>
);
