import React, { useState, useEffect } from "react";
import products from "../../public/products";

// Unique categories
const categories = ["All", ...new Set(products.map((p) => p.category))];

// Shuffle function (used only once on mount)
const shuffleArray = (array) =>
  array
    .map((a) => [Math.random(), a])
    .sort((a, b) => a[0] - b[0])
    .map((a) => a[1]);

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [modalProduct, setModalProduct] = useState(null);
  const [visibleCount, setVisibleCount] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [start, setStart] = useState({ x: 0, y: 0 });
  const [shuffledProducts, setShuffledProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ Shuffle products once when the page first loads
  useEffect(() => {
    setShuffledProducts(shuffleArray(products));
  }, []);

  // ✅ Filter by category
  const filteredByCategory =
    selectedCategory === "All"
      ? shuffledProducts
      : shuffledProducts.filter((p) => p.category === selectedCategory);

  // ✅ Filter by search (on category or name)
  const filteredProducts = filteredByCategory.filter(
    (p) =>
      p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.name && p.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // ✅ Visible products (for pagination)
  const visibleProducts = filteredProducts.slice(0, visibleCount);

  // ✅ Handle Show More button with loading animation
  const handleShowMore = () => {
    if (visibleCount >= filteredProducts.length) {
      setVisibleCount(10);
    } else {
      setLoading(true);
      setTimeout(() => {
        setVisibleCount((prev) => prev + 10);
        setLoading(false);
      }, 1400); // loading duration for next batch
    }
  };

  // ✅ Disable page scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = modalProduct ? "hidden" : "auto";
  }, [modalProduct]);

  // ✅ Zoom handling
  const handleWheelZoom = (e) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.2 : -0.2;
    setZoom((prev) => {
      const newZoom = Math.min(Math.max(prev + delta, 1), 3);
      if (newZoom === 1) setOffset({ x: 0, y: 0 });
      return newZoom;
    });
  };

  // ✅ Drag handling for zoomed images
  const handleMouseDown = (e) => {
    if (zoom > 1) {
      setDragging(true);
      setStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
    }
  };

  const handleMouseMove = (e) => {
    if (!dragging) return;
    requestAnimationFrame(() => {
      setOffset({
        x: e.clientX - start.x,
        y: e.clientY - start.y,
      });
    });
  };

  const handleMouseUp = () => {
    setDragging(false);
  };

  // ✅ Handle category click with loading for first 10 products
  const handleCategoryClick = (cat) => {
    if (cat === selectedCategory) return;
    setLoading(true);
    setSelectedCategory(cat);
    setVisibleCount(10);

    const productsToLoad =
      cat === "All"
        ? shuffledProducts
        : shuffledProducts.filter((p) => p.category === cat);

    let loadedCount = 0;
    const batch = productsToLoad.slice(0, 10);
    if (batch.length === 0) {
      setLoading(false);
      return;
    }

    batch.forEach((p) => {
      const img = new Image();
      img.src = p.img;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === batch.length) setLoading(false);
      };
      img.onerror = () => {
        loadedCount++;
        if (loadedCount === batch.length) setLoading(false);
      };
    });
  };

  return (
    <div className="pt-32 md:pt-36 bg-amber-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-yellow-600 text-center mb-6 drop-shadow-md">
          Our Products
        </h1>

        {/* 🔍 Search Input */}
        <div className="relative flex justify-center mb-6 w-full max-w-md mx-auto">
          <input
            type="text"
            placeholder="Search categories or names..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setVisibleCount(10);
            }}
            className="w-full px-4 py-2 rounded-full border border-yellow-300 focus:outline-none focus:ring-2 focus:ring-yellow-500 pr-10"
          />
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery("");
                setVisibleCount(10);
              }}
              className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600"
            >
              Clear
            </button>
          )}
        </div>

        {/* 🏷 Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className={`px-4 py-2 rounded-full font-medium transition ${
                selectedCategory === cat
                  ? "bg-yellow-500 text-white shadow-lg"
                  : "bg-white text-yellow-700 border border-yellow-300 hover:bg-yellow-100 hover:border-yellow-500 hover:text-yellow-900"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 🖼 Products Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {loading ? (
            <div className="col-span-full flex flex-col items-center justify-center py-20">
              {/* Gold rotating ring */}
              <div className="relative w-24 h-24 mb-8">
                <div className="absolute inset-0 rounded-full border-4 border-yellow-500 border-t-transparent animate-spin-slow shadow-lg"></div>
                <div className="absolute inset-6 rounded-full bg-yellow-200 opacity-50"></div>
                <div className="absolute inset-0 flex items-center justify-center text-yellow-600 font-bold text-lg">
                  💍
                </div>
              </div>

              {/* Shimmer text */}
              <h2 className="relative text-2xl md:text-3xl font-bold text-yellow-700 mb-4 overflow-hidden">
                <span className="bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600 bg-clip-text text-transparent animate-shimmer">
                  Loading Precious Jewels...
                </span>
              </h2>

              {/* Sparkling dots */}
              <div className="flex gap-2 mt-3">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="w-3 h-3 bg-yellow-400 rounded-full animate-bounce"
                    style={{ animationDelay: `${i * 0.2}s` }}
                  ></div>
                ))}
              </div>

              {/* Inline keyframes */}
              <style>{`
                @keyframes spin-slow {
                  0% { transform: rotate(0deg); }
                  100% { transform: rotate(360deg); }
                }
                .animate-spin-slow {
                  animation: spin-slow 3s linear infinite;
                }
                @keyframes shimmer {
                  0% { background-position: -200% center; }
                  100% { background-position: 200% center; }
                }
                .animate-shimmer {
                  background-size: 200% auto;
                  animation: shimmer 2s linear infinite;
                }
              `}</style>
            </div>
          ) : visibleProducts.length > 0 ? (
            visibleProducts.map((product, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-transform duration-300 hover:scale-105 overflow-hidden relative cursor-pointer flex flex-col"
              >
                <img
                  src={product.img}
                  alt={product.name}
                  className="w-full h-40 sm:h-48 object-cover"
                  onClick={() => {
                    setModalProduct(product);
                    setZoom(1);
                    setOffset({ x: 0, y: 0 });
                  }}
                />
                {product.name && (
                  <p className="text-center mt-2 text-yellow-700 font-bold text-sm sm:text-base md:text-lg px-3 py-1 bg-yellow-100 shadow-sm hover:shadow-lg transition-all select-none">
                    {product.name}
                  </p>
                )}
              </div>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500 text-lg mt-6 animate-pulse">
              Oops! No products found for this category or search.
            </p>
          )}
        </div>

        {/* 📍 Show More / Less Button */}
        {filteredProducts.length > 10 && !loading && (
          <div className="flex justify-center mt-8">
            <button
              onClick={handleShowMore}
              className="px-6 py-2 rounded-full bg-yellow-500 text-white font-bold shadow-lg hover:bg-yellow-600 transition"
            >
              {visibleCount >= filteredProducts.length
                ? "Show Less"
                : "Show More"}
            </button>
          </div>
        )}
      </div>

      {/* 🔎 Modal / Lightbox */}
      {modalProduct && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
          onClick={() => setModalProduct(null)}
        >
          <div
            className="bg-white rounded-xl shadow-2xl relative w-full max-w-5xl p-4 md:p-6 flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="overflow-hidden flex justify-center items-center w-full"
              onWheel={handleWheelZoom}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              style={{
                cursor: zoom > 1 ? (dragging ? "grabbing" : "grab") : "zoom-in",
                height: "70vh",
                maxHeight: "80vh",
                width: "100%",
              }}
            >
              <img
                src={modalProduct.img}
                alt={modalProduct.name}
                draggable={false}
                className="rounded-lg select-none transition-transform ease-linear duration-75"
                style={{
                  transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
                  width: "100%",
                  height: "100%",
                  maxHeight: "100%",
                  objectFit: "contain",
                }}
              />
            </div>

            {/* Zoom controls */}
            <div className="hidden md:flex justify-center gap-4 mt-4">
              <button
                onClick={() => setZoom((prev) => Math.min(prev + 0.2, 3))}
                className="px-4 py-2 bg-yellow-500 text-white rounded-full font-semibold shadow hover:bg-yellow-600 transition"
              >
                Zoom In +
              </button>
              <button
                onClick={() => {
                  const z = Math.max(zoom - 0.2, 1);
                  if (z === 1) setOffset({ x: 0, y: 0 });
                  setZoom(z);
                }}
                className="px-4 py-2 bg-yellow-500 text-white rounded-full font-semibold shadow hover:bg-yellow-600 transition"
              >
                Zoom Out −
              </button>
            </div>

            <button
              onClick={() => setModalProduct(null)}
              className="absolute top-3 right-3 text-gray-600 hover:text-gray-800 text-2xl font-bold transition"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
