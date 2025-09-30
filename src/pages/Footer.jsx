import React from "react";
import {
  RiTwitterFill,
  RiGithubFill,
  RiInstagramFill,
  RiWhatsappFill,
} from "react-icons/ri";
import logo from "../assets/logo.png";


export default function FooterPage() {
  return (
    <div className="bg-yellow-50">
      {/* Footer */}
      <footer className="bg-gradient-to-t from-[#fff9ee] to-[#fff6e0] border-t border-amber-200/50 shadow-inner w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo & Description */}
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-14 h-14 rounded-full overflow-hidden shadow-md">
                <img
                  src={logo}
                  alt="New Anand Jwellers"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-lg font-extrabold text-yellow-700">
                New Anand Jwellers
              </span>
            </div>
            <p className="text-gray-700 text-sm sm:text-base">
              Fine Jewellery & Heirlooms. Crafting timeless elegance since 1976.
            </p>
          </div>

          {/* Shop Highlights */}
          <div>
            <h4 className="text-yellow-600 font-bold text-lg mb-3">
              Our Expertise
            </h4>
            <ul className="space-y-2 text-gray-700">
              <li>💎 Exquisite Diamond Jewellery</li>
              <li>👑 Elegant Gold Collections</li>
              <li>✨ Timeless Silver Designs</li>
              <li>🛍️ Personalized Custom Pieces</li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-yellow-600 font-bold text-lg mb-3">
              Contact & Social
            </h4>
            <p className="text-gray-700 text-sm sm:text-base">
              Near J.K. Modi School Chouraha, Between Road No. 2 and 3, Gudha
              Moad, Jhunjhunu
            </p>
            <p className="text-gray-700 text-sm sm:text-base mt-1">
              Phone: +91 98290 32110
            </p>
            <p className="text-gray-700 text-sm sm:text-base mt-1">
              Email: sureshkadelsk@gmail.com
            </p>

            <div className="flex gap-3 mt-4 text-2xl">
              <a
                href="#"
                className="text-gray-700 hover:text-blue-500 transition transform hover:scale-125"
              >
                <RiTwitterFill />
              </a>
              <a
                href="#"
                className="text-gray-700 hover:text-purple-600 transition transform hover:scale-125"
              >
                <RiGithubFill />
              </a>
              <a
                href="#"
                className="text-gray-700 hover:text-pink-600 transition transform hover:scale-125"
              >
                <RiInstagramFill />
              </a>
              <a
                href="https://wa.me/918949093837"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-green-500 transition transform hover:scale-125"
              >
                <RiWhatsappFill />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-amber-200/30 py-4 text-center text-gray-600 text-sm">
          © {new Date().getFullYear()} Developed By
          <span className="font-semibold text-yellow-700">
            <a href="https://wa.me/918949093837"> Priyanshu Hatwal</a>
          </span>
          . All rights reserved.
        </div>
      </footer>
    </div>
  );
}
