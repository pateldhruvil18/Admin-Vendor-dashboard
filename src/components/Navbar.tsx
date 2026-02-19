import { Link } from "@tanstack/react-router";
import { useState } from "react";

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <>
            {/* ================= NAVBAR ================= */}
            <nav className="h-16 shrink-0 bg-white/80 backdrop-blur-md border-b border-gray-200/50 z-50 flex items-center px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between w-full mx-auto">

                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-lg">A</span>
                        </div>
                        <h1 className="text-lg font-bold tracking-tight text-gray-900">
                            Admin Dashboard
                        </h1>
                    </div>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-8 text-sm font-medium">
                        <Link
                            to="/"
                            activeProps={{ className: "text-white px-4 py-2  rounded-lg bg-black" }}
                            inactiveProps={{ className: "text-gray-600 hover:text-gray-900 " }}
                        >
                            Dashboard
                        </Link>

                        <Link
                            to="/vendors"
                            activeProps={{ className: "text-white px-4 py-2 rounded-lg bg-black" }}
                            inactiveProps={{ className: "text-gray-600 hover:text-gray-900" }}
                        >
                            Vendors
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="md:hidden p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-md transition"
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? (
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>
            </nav>

            {/* ================= MOBILE MENU ================= */}
            {mobileOpen && (
                <div className="md:hidden absolute top-16 left-0 w-full bg-white border-b border-gray-100 shadow-lg z-40 animate-in slide-in-from-top-2">
                    <div className="flex flex-col p-4 space-y-1">
                        <Link
                            to="/"
                            onClick={() => setMobileOpen(false)}
                            activeProps={{ className: "bg-gray-50 text-gray-900 font-medium" }}
                            inactiveProps={{ className: "text-gray-500 hover:bg-gray-50 hover:text-gray-900" }}
                            className="px-4 py-3 rounded-lg text-sm transition-colors"
                        >
                            Dashboard
                        </Link>

                        <Link
                            to="/vendors"
                            onClick={() => setMobileOpen(false)}
                            activeProps={{ className: "bg-gray-50 text-gray-900 font-medium" }}
                            inactiveProps={{ className: "text-gray-500 hover:bg-gray-50 hover:text-gray-900" }}
                            className="px-4 py-3 rounded-lg text-sm transition-colors"
                        >
                            Vendors
                        </Link>
                    </div>
                </div>
            )}
        </>
    );
}
