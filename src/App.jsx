import React, { useState, useEffect } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import Approuter from "./router/Approuter";

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleLoad = () => setTimeout(() => setLoading(false), 1400); // faster fade timing
    if (document.readyState === "complete") handleLoad();
    else window.addEventListener("load", handleLoad);
    return () => window.removeEventListener("load", handleLoad);
  }, []);

  return (
    <>
      {loading && (
        <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gradient-to-br from-[#fff8e7] via-[#ffecd1] to-[#fff0c2] overflow-hidden transition-opacity duration-500">
          {/* ✨ Floating Sparkle Particles */}
          {[...Array(25)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-yellow-400 rounded-full opacity-70 animate-twinkle"
              style={{
                width: `${Math.random() * 4 + 2}px`,
                height: `${Math.random() * 4 + 2}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
              }}
            ></div>
          ))}

          {/* 💍 Golden Circle Animation */}
          <div className="relative w-44 h-44 flex items-center justify-center mb-8">
            <div className="absolute inset-0 rounded-full border-4 border-yellow-500/80 blur-[1px] animate-ringPulse"></div>
            <div className="absolute inset-4 rounded-full border-[6px] border-yellow-400 border-t-transparent animate-spin-slow shadow-[0_0_30px_10px_rgba(255,200,0,0.3)]"></div>
            <div className="absolute inset-0 flex items-center justify-center text-yellow-600 text-5xl drop-shadow-[0_0_20px_gold] animate-gemPulse">
              💎
            </div>
          </div>

          {/* ✨ Royal Text Animation */}
          <h2 className="text-3xl md:text-4xl font-extrabold text-center bg-gradient-to-r from-yellow-700 via-yellow-400 to-yellow-700 bg-clip-text text-transparent animate-shine uppercase tracking-widest drop-shadow">
            Loading Please Wait...
          </h2>

          {/* 🌟 Shimmer Line */}
          <div className="relative w-40 h-[3px] bg-gradient-to-r from-yellow-400 via-yellow-600 to-yellow-400 mt-4 rounded-full overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/80 to-transparent animate-lightMove"></div>
          </div>

          {/* 💫 CSS Animations */}
          <style>{`
            @keyframes spin-slow {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
            .animate-spin-slow {
              animation: spin-slow 3s linear infinite;
            }

            @keyframes twinkle {
              0%, 100% { opacity: 0; transform: scale(0.8); }
              50% { opacity: 1; transform: scale(1); }
            }
            .animate-twinkle {
              animation: twinkle linear infinite;
            }

            @keyframes ringPulse {
              0%, 100% { transform: scale(1); opacity: 0.8; }
              50% { transform: scale(1.1); opacity: 1; }
            }
            .animate-ringPulse {
              animation: ringPulse 2s ease-in-out infinite;
            }

            @keyframes gemPulse {
              0%, 100% { transform: scale(1); opacity: 1; }
              50% { transform: scale(1.1); opacity: 0.95; }
            }
            .animate-gemPulse {
              animation: gemPulse 2s ease-in-out infinite;
            }

            @keyframes shine {
              0% { background-position: -200% center; }
              100% { background-position: 200% center; }
            }
            .animate-shine {
              background-size: 200% auto;
              animation: shine 2.5s linear infinite;
            }

            @keyframes lightMove {
              0% { transform: translateX(-100%); }
              100% { transform: translateX(100%); }
            }
            .animate-lightMove {
              animation: lightMove 1.6s linear infinite;
            }

            /* 🧷 Prevent scroll jump */
            body {
              overflow: hidden;
            }
          `}</style>
        </div>
      )}

      {/* 🏆 Actual Website Content */}
      <div
        className={`transition-opacity duration-400 ease-out ${
          loading ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
        style={{
          position: "relative",
          zIndex: loading ? 0 : 1,
          overflowX: "hidden",
        }}
      >
        <Router>
          <Approuter />
        </Router>
      </div>
    </>
  );
};

export default App;
