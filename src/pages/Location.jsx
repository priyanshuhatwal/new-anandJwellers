import React, { useState } from "react";

export default function StoreLocatorPage() {
  const [selectedStore, setSelectedStore] = useState(null);

  return (
    <div className="min-h-screen bg-yellow-50 py-20 px-4 sm:px-6 md:px-10">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-yellow-600 text-center mb-12 drop-shadow-md">
        Store Locator
      </h1>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
        {/* Store 1 */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col">
          <img
            src="../public/assets/shop.jpg"
            alt="New Anand Jewellers - Main"
            className="w-full h-auto max-h-96 md:max-h-[32rem] object-contain"
          />
          <div className="p-6 flex flex-col gap-3">
            <h2 className="text-2xl font-bold text-yellow-600">
              New Anand Jewellers - Main
            </h2>
            <p className="text-gray-700">
              <span className="font-semibold">Address:</span> Near J.K. Modi
              School Chouraha, Between Road No. 2 and 3, Gudha Moad, Jhunjhunu
            </p>
            <p className="text-gray-700">
              <span className="font-semibold">Phone:</span> +91 98290 32110
            </p>
            <button
              onClick={() =>
                setSelectedStore({
                  name: "New Anand Jewellers - Main",
                  mapLink:
                    "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d1277.6119333815773!2d75.40043990772777!3d28.117112164230548!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2s!5e1!3m2!1sen!2sin!4v1759989357504!5m2!1sen!2sin",
                })
              }
              className="mt-3 px-6 py-2 bg-yellow-500 text-white font-bold rounded-xl hover:bg-yellow-600 transition"
            >
              View on Map
            </button>
          </div>
        </div>

        {/* Store 2 */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col">
          <img
            src="../public/assets/aj.png"
            alt="New Anand Jewellers - City Center"
            className="w-full h-auto max-h-96 md:max-h-[32rem] object-contain"
          />
          <div className="p-6 flex flex-col gap-3">
            <h2 className="text-2xl font-bold text-yellow-600">
              New Anand Jewellers - City Center
            </h2>
            <p className="text-gray-700">
              <span className="font-semibold">Address:</span> Nehru Market,
              JhunJhunu
            </p>
            <p className="text-gray-700">
              <span className="font-semibold">Phone:</span> +91 94607 34557
            </p>
            <button
              onClick={() =>
                setSelectedStore({
                  name: "New Anand Jewellers - City Center",
                  mapLink:
                    "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d1277.6119333815773!2d75.40043990772777!3d28.117112164230548!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2s!5e1!3m2!1sen!2sin!4v1759989357504!5m2!1sen!2sin",
                })
              }
              className="mt-3 px-6 py-2 bg-yellow-500 text-white font-bold rounded-xl hover:bg-yellow-600 transition"
            >
              View on Map
            </button>
          </div>
        </div>
      </div>

      {/* Modal for Map */}
      {selectedStore && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
          <div className="bg-white rounded-3xl overflow-hidden max-w-3xl w-full shadow-2xl relative">
            <button
              onClick={() => setSelectedStore(null)}
              className="absolute top-4 right-4 text-gray-700 text-2xl font-bold hover:text-red-500 transition"
            >
              &times;
            </button>
            <h3 className="text-2xl font-bold text-yellow-600 text-center p-4">
              {selectedStore.name}
            </h3>
            <div className="w-full h-96">
              <iframe
                src={selectedStore.mapLink}
                title={selectedStore.name}
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
