import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function LuxuryNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close on ESC
  useEffect(() => {
    const handleEsc = (e) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  // Prevent scrolling when menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/products", label: "Products" },
    { path: "/about", label: "About Us" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="backdrop-blur-md bg-gradient-to-b from-white/60 via-amber-50/40 to-white/30 border-b border-amber-200/30 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              {/* Logo */}
              <div className="flex items-center gap-4">
                <Link to="/" className="flex items-center gap-3">
                  <div className="w-16 h-16 overflow-hidden transform hover:scale-105 transition duration-300">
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
                        New Anand Jewellers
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
                {navLinks.map((link) => (
                  <Link key={link.label} to={link.path} className="navLink">
                    {link.label}
                  </Link>
                ))}
                <Link
                  to="/location"
                  className="ml-4 px-4 py-2 bg-amber-100/80 text-amber-900 font-semibold rounded-full hover:bg-amber-200 transition"
                >
                  Store Locator
                </Link>
              </nav>

              {/* Mobile Hamburger */}
              <div className="flex items-center gap-4 lg:hidden">
                <button
                  onClick={() => setMobileOpen(true)}
                  className="p-2 rounded-md focus:outline-none hover:bg-amber-100 transition"
                  aria-label="Open Menu"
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

      {/* Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/30 transition-opacity duration-500 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileOpen(false)}
      />

      {/* Mobile Drawer */}
      <aside
        className={`fixed inset-y-0 right-0 w-full max-w-md lg:hidden transform transition-transform duration-500 ease-in-out z-50 ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="h-full bg-gradient-to-b from-amber-50/90 to-white/70 backdrop-blur-2xl border-l border-amber-200/30 shadow-2xl overflow-hidden relative p-6 pt-16">
          {/* Mobile Logo + Close */}
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 ">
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
                <div className="text-xs text-amber-700/70">Fine Jewellery</div>
              </div>
            </div>
            <button
              onClick={() => setMobileOpen(false)}
              className="p-2 rounded-md hover:bg-amber-100 transition"
            >
              ✕
            </button>
          </div>

          {/* Links with staggered animation */}
          <nav className="flex flex-col gap-6">
            {navLinks.map((link, idx) => (
              <Link
                key={link.label}
                to={link.path}
                className={`text-lg font-semibold navLinkMobile transform transition duration-500 ${
                  mobileOpen
                    ? "translate-x-0 opacity-100"
                    : "translate-x-10 opacity-0"
                }`}
                style={{ transitionDelay: `${idx * 100}ms` }}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            <Link
              to="/location"
              className={`mt-4 px-4 py-2 bg-amber-100/80 text-amber-900 font-semibold rounded-full hover:bg-amber-200 transition transform duration-500 ${
                mobileOpen
                  ? "translate-x-0 opacity-100"
                  : "translate-x-10 opacity-0"
              }`}
              style={{ transitionDelay: `${navLinks.length * 100}ms` }}
              onClick={() => setMobileOpen(false)}
            >
              Store Locator
            </Link>
          </nav>
        </div>
      </aside>

      {/* Scoped Styles */}
      <style>{`
        .navLink { 
          position: relative; 
          color: #5a3f00; 
          padding: 6px 8px; 
          font-weight: 600; 
          letter-spacing: 0.4px; 
          transition: all 250ms ease; 
        }
        .navLink::after { 
          content: ''; 
          position: absolute; 
          left: 0; 
          bottom: -6px; 
          width: 0; 
          height: 2px; 
          background: linear-gradient(90deg, #FFD700, #E6B800, #FFECB3); 
          border-radius: 99px; 
          transition: width 220ms ease; 
          box-shadow: 0 4px 10px rgba(230,184,0,0.18); 
        }
        .navLink:hover::after, .navLink:focus::after { width: 100%; }
        .navLink:hover { transform: translateY(-3px); background: linear-gradient(90deg, rgba(255,215,0,0.06), rgba(230,184,0,0.03)); }
        .navLinkMobile { color: #5a3f00; transition: all 500ms ease; }
        .navLinkMobile:hover { text-decoration: underline; }
      `}</style>
    </>
  );
}
