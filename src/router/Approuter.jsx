import { Routes, Route } from "react-router-dom";
import JewelryNavbar from "../pages/JewelryNavbar";
import Products from "../pages/Products";
import Home from "../pages/Home"; // <-- lucide-react se Home nahi lena, apna page import karo
import AboutPage from "../pages/About";
import Contact from "../pages/Contact";
import Location from "../pages/Location";
import Footer from "../pages/Footer";

const Approuter = () => {
  return (
    <>
      {/* Navbar hamesha visible */}
      <JewelryNavbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/location" element={<Location />} />
      </Routes>
      <Footer/>
    </>
  );
};

export default Approuter;
