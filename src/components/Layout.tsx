import { NavLink } from "react-router-dom";
import { useState } from "react";

export default function Layout({ children }: any) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 overflow-hidden">

      {/* ================= NAVBAR (FIXED) ================= */}
      <nav className="h-14 sm:h-16 shrink-0 bg-gray-200 border-b shadow-sm flex items-center px-3 sm:px-4 md:px-6">
        <div className="flex items-center justify-between w-full">

          <h1 className="text-base sm:text-lg md:text-xl font-bold text-gray-800 tracking-tight">
            Admin Dashboard
          </h1>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-4 lg:gap-8 text-sm font-medium">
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
            className="md:hidden text-2xl text-gray-600 hover:text-indigo-600 transition p-2"
            aria-label="Toggle menu"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* ================= MOBILE MENU ================= */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b shadow-lg">
          <div className="flex flex-col p-4 space-y-3">
            <NavLink
              to="/dashboard"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? "text-indigo-600 font-semibold py-2 px-3 bg-indigo-50 rounded-lg"
                  : "text-gray-600 hover:text-indigo-600 hover:bg-gray-50 transition py-2 px-3 rounded-lg"
              }
            >
              Dashboard
            </NavLink>

            <NavLink
              to="/vendors"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? "text-indigo-600 font-semibold py-2 px-3 bg-indigo-50 rounded-lg"
                  : "text-gray-600 hover:text-indigo-600 hover:bg-gray-50 transition py-2 px-3 rounded-lg"
              }
            >
              Vendors
            </NavLink>
          </div>
        </div>
      )}

      {/* ================= SCROLLABLE CONTENT AREA ================= */}
      <main className="flex-1 min-h-0 overflow-hidden">
        {children}
      </main>

    </div>
  );
}
