import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { Link, useNavigate } from "react-router-dom";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import {
  RiTwitterFill,
  RiGithubFill,
  RiInstagramFill,
  RiWhatsappFill,
} from "react-icons/ri";

export default function HomePage() {
  const navigate = useNavigate();

  const slides = [
    {
      id: 1,
      title: "Precious, every day",
      subtitle: "Up to 20% OFF on making charges of select jewellery",
      img: "https://www.manyavar.com/dw/image/v2/BJZV_PRD/on/demandware.static/-/Library-Sites-ManyavarSharedLibrary/default/dw3253c2aa/Trending%20Designs%20in%20Gold%20for%20Your%20Wedding%20Jewellery%20Ranging%20from%20Mangtika%20to%20Payal_Blog%201.jpg",
      btn: "EXPLORE NOW",
    },
    {
      id: 2,
      title: "Manifest Collection",
      subtitle: "Discover exclusive necklaces, rings & bangles",
      img: "https://udaipurblog.com/wp-content/uploads/2018/12/My-Gold-Guide-600x410.jpg",
      btn: "EXPLORE NOW",
    },
    {
      id: 3,
      title: "Celebrate Elegance",
      subtitle: "Silver & Gold designs crafted for you",
      img: "https://cdn.alromaizan.com/image/upload/f_webp,q_100/media/blog/reasons-why-you-should-wear-more-gold-jewellery.webp",
      btn: "EXPLORE NOW",
    },
  ];

  const categoryItems = [
    {
      title: "Gold Jewellery",
      img: "https://rubans.in/cdn/shop/files/rubans-22k-gold-plated-golden-beads-studded-beaded-traditional-jewellery-set-jewellery-set-37510462013614.jpg?v=1755716852",
    },
    {
      title: "18 Karat",
      img: "https://img500.exportersindia.com/product_images/bc-500/dir_179/5369813/artificial-jewellery-1512555149-3500905.jpeg",
    },
    {
      title: "22 Karat",
      img: "https://sokorajewels.com/cdn/shop/products/mishal-bridal-jewellery-set-683954.jpg?v=1748043386&width=1200",
    },
    {
      title: "24 Karat",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWxTmC6gGRblNPcLrnGAeCkBp2Y4E1FfVBLJyNlUc6_s3DtoofLs6K8iIrZxhv2zbqcJo&usqp=CAU",
    },
    {
      title: "Pendant with chains",
      img: "https://www.myonearth.com/cdn/shop/products/golden-heart-pendant-with-chain-jewellery-221.jpg?v=1639143175",
    },
    {
      title: "Bangles",
      img: "https://assets.myntassets.com/dpr_1.5,q_30,w_400,c_limit,fl_progressive/assets/images/16547274/2025/3/27/4175d68d-0eb8-48ad-8910-090d83ad8ca51743082097710-Rubans-Set-of-2-18K-Gold-Plated-Ruby-Red-Studded-Geru-Polish-1.jpg",
    },
    {
      title: "Ear Rings",
      img: "https://foroworld.com/wp-content/uploads/2024/05/FE669-1.jpg",
    },
    {
      title: "Nose pin",
      img: "https://karizmajewels.in/cdn/shop/products/saaru567_2bc6c1ea-fa72-434b-9bf5-498250f664ca.jpg?v=1660644011",
    },
    {
      title: "Toe Ring",
      img: "https://theindiacrafthouse.com/cdn/shop/products/Pure_20Silver_20Traditional_20Maharashtrian_20Masoli_20Toe_20Rings_20-_20_28Set_20of_202_29_20-_20PST02a@2x.jpg",
    },
    {
      title: "Anklets / Payal",
      img: "https://khushbujewellers.com/cdn/shop/files/IMG_2211_f0f800c3-65ab-4644-937c-1f8a6e04e007.jpg?v=1736417716",
    },
    {
      title: "Silver/Chandi",
      img: "https://rudradhan.com/cdn/shop/files/silver-necklace-set.jpg?v=1757081754&width=1000",
    },
    {
      title: "Rings",
      img: "https://kinclimg8.bluestone.com/f_jpg,c_scale,w_1024,q_80,b_rgb:f0f0f0/giproduct/BISP0544R19_YAA18DIG6XXXXXXXX_ABCD00-BP-PICS-00001-1024-71100.png",
    },
  ];

  return (
    <div id="home" className="w-full">
      {/* 🔹 Swiper Banner Full Screen */}
      <Swiper
        modules={[Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000 }}
        loop
        className="w-full h-screen overflow-hidden"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className="w-full h-full relative bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.img})` }}
            >
              <div className="absolute inset-0 bg-black/30"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center px-4">
                <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-yellow-500 drop-shadow-lg">
                  {slide.title}
                </h1>
                <p className="mt-2 text-sm sm:text-lg md:text-xl text-white drop-shadow-sm">
                  {slide.subtitle}
                </p>
                <button
                  className="mt-4 px-6 py-2 bg-yellow-500 text-white rounded-full font-bold hover:bg-yellow-600 transition"
                  onClick={() => navigate("/products")}
                >
                  {slide.btn}
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* 🔹 Category Section */}
      <div className="max-w-7xl mx-auto mt-12 md:mt-16 px-4 sm:px-6 md:px-10">
        <h2 className="text-center text-3xl sm:text-4xl md:text-5xl font-extrabold text-yellow-600 mb-12">
          Treasures You’ll Love
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8">
          {categoryItems.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="relative rounded-3xl overflow-hidden bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl transform transition-all duration-500 hover:scale-105 hover:-translate-y-3 hover:rotate-1 w-full">
                <div className="relative w-full h-32 sm:h-36 md:h-44 rounded-2xl overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 opacity-0 group-hover:opacity-50 animate-shimmer pointer-events-none"></div>
                </div>

                <div className="absolute bottom-0 w-full py-2 text-center bg-gradient-to-t from-black/60 to-transparent rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="text-white font-bold text-sm sm:text-base md:text-lg tracking-wide">
                    {item.title}
                  </span>
                </div>
              </div>

              <div className="mt-3 text-center text-yellow-800 font-semibold text-sm sm:text-base md:text-lg transition-opacity duration-300 group-hover:opacity-0">
                {item.title}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 🔹 About / Owner Section */}
      <div id="about" className="max-w-7xl mx-auto mt-20 px-4 sm:px-6 md:px-10">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-yellow-600 text-center mb-6 drop-shadow-md">
          About us
        </h1>
        {/* First Shop - Full screen image */}
        <div className="w-full h-screen relative rounded-2xl overflow-hidden shadow-lg">
          <img
            src="https://content.jdmagicbox.com/comp/jhunjhunu/p2/9999p1592.1592.210904233404.r5p2/catalogue/new-anand-jewellers-milap-nagar-jhunjhunu-jewellery-showrooms-lreomao20y.jpg"
            alt="Shop Front"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center px-4">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-yellow-400 drop-shadow-lg">
              New Anand Jewellers
            </h2>
            <p className="mt-4 text-white text-lg sm:text-xl md:text-2xl drop-shadow-sm">
              Fine Jewellery & Heirlooms
            </p>
            <p className="mt-2 text-white/90 text-base sm:text-lg md:text-xl">
              Owner: Mr. Suresh Soni <br />
              Established: 2025 <br />
              Location: Near J.K. Modi School Chouraha, Between Road No. 2 and
              3, Gudha Moad, Jhunjhunu
            </p>
          </div>
        </div>

        {/* Shop Details */}
        <div className="mt-16 flex flex-col md:flex-row items-center gap-8 md:gap-16">
          <div className="md:w-1/2">
            <img
              src="https://www.adgully.com/img/800/202403/anand-pandit.jpg"
              alt="Owner"
              className="rounded-2xl shadow-2xl w-full h-auto object-cover"
            />
          </div>
          <div className="md:w-1/2 text-center md:text-left">
            <h3 className="text-3xl sm:text-4xl font-bold text-yellow-600">
              Mr. Suresh Soni
            </h3>
            <p className="mt-2 text-lg text-gray-700">
              A passionate jeweller with over 25 years of experience crafting
              exquisite gold, diamond, and silver pieces. Dedicated to providing
              timeless designs and impeccable service.
            </p>
            <p className="mt-4 text-yellow-500 font-semibold">
              Shop Since: 1976  
            </p>
          </div>
        </div>

        {/* Second Shop */}
        <div className="mt-20 flex flex-col md:flex-row items-center gap-8 md:gap-16">
          <div className="md:w-1/2 order-2 md:order-1 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-bold text-yellow-600">
              Anand Jewellers - Branch 2
            </h3>
            <p className="mt-2 text-gray-700">
              Located in Nehru Market, JhunJhunu, our second store offers
              exclusive collections and personalized jewelry consultations.
            </p>
            <p className="mt-2 font-semibold text-gray-800">
              Address: Nehru Market, JhunJhunu
            </p>
          </div>
          <div className="md:w-1/2 order-1 md:order-2">
            <img
              src="https://content.jdmagicbox.com/v2/comp/mumbai/l5/022pxx22.xx22.130207233007.i6l5/catalogue/anil-jewellers-mumbai-yw2xpfgiwg.jpg"
              alt="Second Shop"
              className="rounded-2xl shadow-2xl w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>

      {/* 🔹 Contact Section */}
      <div
        id="contact"
        className="max-w-7xl mx-auto mt-20 px-4 sm:px-6 md:px-10 py-20 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-3xl shadow-2xl"
      >
        <h2 className="text-4xl sm:text-5xl font-extrabold text-yellow-600 text-center mb-12 drop-shadow-md">
          Get in Touch
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left: Contact Info */}
          <div className="flex flex-col justify-center space-y-6">
            <h3 className="text-2xl font-bold text-yellow-700">
              Contact Information
            </h3>
            <p className="text-gray-700">
              Have a question? Need assistance? We’re here to help. Reach out to
              us through the form or directly via phone/email.
            </p>

            <div className="space-y-4 text-gray-800">
              <div className="flex items-center gap-3">
                <svg
                  className="w-6 h-6 text-yellow-500"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M21 8V7l-3 2-2-1-6 6-5-5-1 1v11h16V8h-1z" />
                </svg>
                <span>Email: sureshkadelsk@gmail.com</span>
              </div>
              <div className="flex items-center gap-3">
                <svg
                  className="w-6 h-6 text-yellow-500"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.21c1.2.48 2.5.74 3.84.74a1 1 0 011 1v3.5a1 1 0 01-1 1C9.39 22.5 1.5 14.61 1.5 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.34.26 2.64.74 3.84a1 1 0 01-.21 1.11l-2.2 2.2z" />
                </svg>
                <span>Phone: +91 98290 32110</span>
              </div>
              <div className="flex items-center gap-3">
                <svg
                  className="w-6 h-6 text-yellow-500"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2a10 10 0 00-10 10c0 5.52 10 10 10 10s10-4.48 10-10A10 10 0 0012 2zm1 14h-2v-2h2v2zm0-4h-2V7h2v5z" />
                </svg>
                <span>
                  Near J.K. Modi School Chouraha, Between Road No. 2 and 3,
                  Gudha Moad, Jhunjhunu
                </span>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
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
                type="number"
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

      {/* 🔹 Shimmer animation CSS */}
      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
}
