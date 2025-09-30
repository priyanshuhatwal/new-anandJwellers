import React, { useState } from "react";
import products from "../../public/products";

// Unique categories
const categories = ["All", ...new Set(products.map((p) => p.category))];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [modalProduct, setModalProduct] = useState(null);
  const [visibleCount, setVisibleCount] = useState(10); // initially show 10 products

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  const handleShowMore = () => {
    if (visibleCount >= filteredProducts.length) {
      // If all products are visible, reset to initial 10
      setVisibleCount(10);
    } else {
      // Otherwise, load 10 more
      setVisibleCount((prev) => prev + 10);
    }
  };

  return (
    <div className="pt-32 md:pt-36 bg-amber-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-yellow-600 text-center mb-6 drop-shadow-md">
          Our Products
        </h1>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setVisibleCount(10); // reset visible count on category change
              }}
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

        {/* Products Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {visibleProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-transform duration-300 hover:scale-105 overflow-hidden relative cursor-pointer"
            >
              <img
                src={product.img}
                alt={product.name}
                className="w-full h-40 sm:h-48 object-cover"
                onClick={() => setModalProduct(product)}
              />
              <div className="p-4 text-center">
                <h2 className="text-lg sm:text-xl font-semibold text-gray-800">
                  {product.name}
                </h2>
                <p className="mt-2 text-yellow-600 font-bold">
                  {product.price}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Show More / Show Less Button */}
        {filteredProducts.length > 10 && (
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

      {/* Modal / Lightbox */}
      {modalProduct && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setModalProduct(null)}
        >
          <div
            className="bg-white rounded-xl shadow-2xl p-6 relative max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={modalProduct.img}
              alt={modalProduct.name}
              className="w-full h-64 sm:h-80 object-cover rounded-lg"
            />
            <h2 className="text-2xl font-bold mt-4 text-gray-800">
              {modalProduct.name}
            </h2>
            <p className="text-yellow-600 font-bold mt-2">
              {modalProduct.price}
            </p>
            <button
              onClick={() => setModalProduct(null)}
              className="absolute top-3 right-3 text-gray-600 hover:text-gray-800 transition"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
