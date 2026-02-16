import { NavLink } from "react-router-dom";
import { useState } from "react";
import Footer from "./Footer";

export default function Layout({ children }: any) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 overflow-hidden">

      {/* ================= NAVBAR (FIXED HEIGHT) ================= */}
      <nav className="h-16 shrink-0 bg-gray-200 border-b shadow-sm flex items-center px-6">
        <div className="flex items-center justify-between w-full">

          <h1 className="text-lg sm:text-xl font-bold text-gray-800 tracking-tight">
            Admin Dashboard
          </h1>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                isActive
                  ? "text-indigo-600 font-semibold"
                  : "text-gray-600 hover:text-indigo-600 transition"
              }
            >
              Dashboard
            </NavLink>

            <NavLink
              to="/vendors"
              className={({ isActive }) =>
                isActive
                  ? "text-indigo-600 font-semibold"
                  : "text-gray-600 hover:text-indigo-600 transition"
              }
            >
              Vendors
            </NavLink>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-gray-600 hover:text-indigo-600 transition"
          >
            ☰
          </button>
        </div>
      </nav>

      {/* ================= SCROLLABLE CONTENT ================= */}
      <main className="flex-1 overflow-y-auto">
        <div className="px-6 py-6 min-h-full">
          {children}
        </div>
      </main>

      {/* ================= FOOTER (FIXED) ================= */}
      <footer className="shrink-0">
        <Footer />
      </footer>

    </div>
  );
}
