import React from "react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-yellow-50 to-yellow-100 py-20 px-4 sm:px-6 md:px-10">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-yellow-600 text-center mb-12 drop-shadow-md">
        Get in Touch
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="flex flex-col justify-center space-y-6">
          <h2 className="text-2xl font-bold text-yellow-700">
            Contact Information
          </h2>
          <p className="text-gray-700">
            Questions? We’re here to help. Reach out via the form or directly.
          </p>
          <ul className="space-y-4 text-gray-800">
            <li className="flex items-center gap-3">
              <span className="font-semibold">Email:</span>{" "}
              sureshkadelsk@gmail.com
            </li>
            <li className="flex items-center gap-3">
              <span className="font-semibold">Phone:</span> +91 98290 32110
            </li>
            <li className="flex items-center gap-3">
              <span className="font-semibold">Address:</span> Near J.K. Modi
              School Chouraha, Between Road No. 2 and 3, Gudha Moad, Jhunjhunu
            </li>
          </ul>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-8 rounded-2xl shadow-xl">
          <form className="flex flex-col space-y-5">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 border border-yellow-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-3 border border-yellow-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
            />
            <input
              type="tel"
              placeholder="Your Phone Number"
              className="w-full px-4 py-3 border border-yellow-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
            />
            <input
              type="text"
              placeholder="Subject"
              className="w-full px-4 py-3 border border-yellow-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
            />
            <textarea
              placeholder="Your Message"
              rows={5}
              className="w-full px-4 py-3 border border-yellow-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-yellow-400 transition resize-none"
            ></textarea>
            <button
              type="submit"
              className="bg-yellow-500 text-white font-bold py-3 rounded-xl hover:bg-yellow-600 transition transform hover:scale-105"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
