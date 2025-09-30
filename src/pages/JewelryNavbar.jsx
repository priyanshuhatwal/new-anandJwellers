import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function LuxuryNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerRef = useRef(null);

  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="backdrop-blur-md bg-gradient-to-b from-white/60 via-amber-50/40 to-white/30 border-b border-amber-200/30 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              {/* Logo */}
              <div className="flex items-center gap-4">
                <Link to={"/"} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden transform hover:scale-105 transition">
                    <img
                      src={logo}
                      alt="New Anand Jwellers"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="select-none">
                    <div
                      className="text-lg sm:text-xl font-extrabold tracking-wide leading-tight"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#FFD700] via-[#E6B800] to-[#E6B800]">
                        New Anand Jwellers
                      </span>
                    </div>
                    <div className="text-xs text-black tracking-wider">
                      Fine Jewellery & Heirlooms
                    </div>
                  </div>
                </Link>
              </div>

              {/* Desktop Nav */}
              <nav className="hidden lg:flex items-center gap-6">
                <Link to="/" className="navLink">
                  Home
                </Link>

                <Link to="/products" className="navLink">
                  Products
                </Link>

                <Link to="/about" className="navLink">
                  About Us
                </Link>

                <Link to="/contact" className="navLink">
                  Contact
                </Link>

                {/* Store Locator Button */}
                <Link
                  to="/location"
                  className="ml-4 px-4 py-2 bg-amber-100/80 text-amber-900 font-semibold rounded-full hover:bg-amber-200 transition"
                >
                  Store Locator
                </Link>
              </nav>

              {/* Mobile Hamburger */}
              <div className="flex items-center gap-4">
                <button
                  className="lg:hidden p-2 rounded-md focus:outline-none"
                  onClick={() => setMobileOpen(true)}
                  aria-label="Open menu"
                >
                  <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M4 7h16M4 12h16M4 17h16"
                      stroke="#5a3f00"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-60 transition-opacity ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0"
          onClick={() => setMobileOpen(false)}
        />

        <aside
          ref={drawerRef}
          className={`fixed inset-y-0 right-0 w-full max-w-md lg:hidden transform transition-transform ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="h-full bg-gradient-to-b from-amber-50/80 to-white/60 backdrop-blur-2xl border-l border-amber-200/30 shadow-2xl overflow-hidden relative">
            <div className="p-6 pt-12">
              <div className="flex items-center justify-between">
                {/* Mobile Logo */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden">
                    <img
                      src={logo}
                      alt="New Anand Jwellers"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <div
                      className="font-extrabold text-lg"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      New Anand Jwellers
                    </div>
                    <div className="text-xs text-amber-700/70">
                      Fine Jewellery
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-md"
                >
                  ✕
                </button>
              </div>

              <nav className="mt-8 space-y-4">
                <Link
                  to="/"
                  className="block text-lg font-semibold navLinkMobile"
                  onClick={() => setMobileOpen(false)}
                >
                  Home
                </Link>

                <Link
                  to="/products"
                  className="block text-lg font-semibold navLinkMobile"
                  onClick={() => setMobileOpen(false)}
                >
                  Products
                </Link>

                <Link
                  to="/about"
                  className="block text-lg font-semibold navLinkMobile"
                  onClick={() => setMobileOpen(false)}
                >
                  About Us
                </Link>

                <Link
                  to="/contact"
                  className="block text-lg font-semibold navLinkMobile"
                  onClick={() => setMobileOpen(false)}
                >
                  Contact
                </Link>

                {/* Store Locator Mobile */}
                <Link
                  to="/location"
                  className="block mt-2 px-4 py-2 bg-amber-100/80 text-amber-900 font-semibold rounded-full hover:bg-amber-200 transition"
                  onClick={() => setMobileOpen(false)}
                >
                  Store Locator
                </Link>
              </nav>

              <div className="mt-8"></div>
            </div>
          </div>
        </aside>
      </div>

      {/* Scoped Styles */}
      <style>{`
        .navLink { position: relative; color: #5a3f00; padding: 6px 8px; font-weight: 600; letter-spacing: 0.4px; transition: all 250ms ease; }
        .navLink::after { content: ''; position: absolute; left: 0; bottom: -6px; width: 0; height: 2px; background: linear-gradient(90deg, #FFD700, #E6B800, #FFECB3); border-radius: 99px; transition: width 220ms ease; box-shadow: 0 4px 10px rgba(230,184,0,0.18); }
        .navLink:hover::after, .navLink:focus::after { width: 100%; }
        .navLink:hover { transform: translateY(-3px); background: linear-gradient(90deg, rgba(255,215,0,0.06), rgba(230,184,0,0.03)); }
        .navLinkMobile { color: #5a3f00; }
        .navLinkMobile:hover { text-decoration: underline; }
      `}</style>
    </>
  );
}
