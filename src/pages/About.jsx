import React from "react";

export default function AboutPage() {
  return (
    <div className="w-full bg-yellow-50">
      {/* Hero Section */}
      <section
        className="relative w-full h-screen bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://content.jdmagicbox.com/comp/jhunjhunu/p2/9999p1592.1592.210904233404.r5p2/catalogue/new-anand-jewellers-milap-nagar-jhunjhunu-jewellery-showrooms-lreomao20y.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center px-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-yellow-400 drop-shadow-lg">
            About New Anand Jewellers
          </h1>
          <p className="mt-4 text-white text-lg sm:text-xl md:text-2xl drop-shadow-sm">
            Crafting Timeless Elegance Since 1976
          </p>
        </div>
      </section>

      {/* Owner Section */}
      <section className="max-w-7xl mx-auto mt-16 px-4 sm:px-6 md:px-10 flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2">
          <img
            src="https://www.adgully.com/img/800/202403/anand-pandit.jpg"
            alt="Owner"
            className="rounded-2xl shadow-2xl w-full h-auto object-cover"
          />
        </div>
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl font-bold text-yellow-600">
            Mr. Anand Kumar
          </h2>
          <p className="mt-4 text-gray-700 text-lg sm:text-xl">
            A passionate jeweller with over 25 years of experience crafting
            exquisite gold, diamond, and silver pieces. Dedicated to providing
            timeless designs and impeccable service.
          </p>
        </div>
      </section>

      {/* Branches Section */}
      <section className="max-w-7xl mx-auto mt-20 px-4 sm:px-6 md:px-10">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-yellow-600 text-center mb-12">
          Our Stores
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Main Store */}
          <div className="flex flex-col md:flex-row gap-6 items-center bg-white rounded-3xl shadow-xl p-6">
            <img
              src="https://content.jdmagicbox.com/comp/jhunjhunu/p2/9999p1592.1592.210904233404.r5p2/catalogue/new-anand-jewellers-milap-nagar-jhunjhunu-jewellery-showrooms-lreomao20y.jpg"
              alt="Main Store"
              className="w-full md:w-1/2 rounded-2xl shadow-2xl object-cover"
            />
            <div className="md:w-1/2 text-center md:text-left">
              <h3 className="text-2xl sm:text-3xl font-bold text-yellow-600">
                Main Store - New Anand Jwellers
              </h3>
              <p className="mt-2 text-gray-700">
                Our flagship
                store offers an exquisite range of gold, diamond, and silver
                jewellery.
              </p>
              <p className="mt-2 font-semibold text-gray-800">
                Address: Near J.K. Modi School Chouraha, Between Road No. 2 and
                3, Gudha Moad, Jhunjhunu
              </p>
            </div>
          </div>

          {/* Branch Store */}
          <div className="flex flex-col md:flex-row gap-6 items-center bg-white rounded-3xl shadow-xl p-6">
            <img
              src="https://content.jdmagicbox.com/v2/comp/mumbai/l5/022pxx22.xx22.130207233007.i6l5/catalogue/anil-jewellers-mumbai-yw2xpfgiwg.jpg"
              alt="Branch Store"
              className="w-full md:w-1/2 rounded-2xl shadow-2xl object-cover"
            />
            <div className="md:w-1/2 text-center md:text-left">
              <h3 className="text-2xl sm:text-3xl font-bold text-yellow-600">
                Branch - <br /> Anand Jwellers
              </h3>
              <p className="mt-2 text-gray-700">
                Our second store offers personalized consultations and exclusive
                collections for all occasions.
              </p>
              <p className="mt-2 font-semibold text-gray-800">
                Address: Nehru Market, JhunJhunu
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="max-w-7xl mx-auto mt-20 px-4 sm:px-6 md:px-10 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-yellow-600 mb-8">
          Our Mission & Vision
        </h2>
        <p className="text-gray-700 text-lg sm:text-xl md:text-2xl mb-6">
          To craft jewellery that celebrates life's precious moments with
          timeless elegance.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-8">
          <div className="bg-white p-8 rounded-3xl shadow-xl">
            <h3 className="text-2xl font-bold text-yellow-600 mb-4">Mission</h3>
            <p className="text-gray-700">
              Provide top-quality jewellery with exceptional craftsmanship and
              customer experience.
            </p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-xl">
            <h3 className="text-2xl font-bold text-yellow-600 mb-4">Vision</h3>
            <p className="text-gray-700">
              To be the most trusted jeweller known for elegance, heritage, and
              innovation.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
