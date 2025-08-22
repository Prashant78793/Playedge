import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
// import Slider from "./components/Slider";
import Contact from "./components/Contact";
import Signup from "./components/Signup";
import Login from "./components/login";
import About from "./components/About";
import OfferSlider from "./components/OfferSlider";
//import ProductFilters from "./components/ProductFilters";
import SportsEquipmentShowcase from "./components/SportsEquipmentShowcase";
import JerseysShowcase from "./components/JerseysShowcase";
import TrendingShoesShowcase from "./components/TrendingShoesShowcase";
import Footer from "./components/Footer";
import BuyNow from "./components/BuyNow";
import { CartProvider } from "./components/CartContext";
import CartPage from "./components/CartPage";
// Import other pages as needed

function App() {
  return (
    <CartProvider>
      <Navbar />
      {/* <Slider /> */}
      <main className="w-full max-w-none p-0 m-0">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <OfferSlider />
              {/* //  <ProductFilters /> */}
                <SportsEquipmentShowcase />
                <JerseysShowcase />
                <TrendingShoesShowcase />

              </>
            }
          />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<About />} />
          <Route path="/buy/:type/:index/:section?" element={<BuyNow />} />
          <Route path="/cart" element={<CartPage />} />
          {/* Add other routes here, e.g. Items, etc. */}
        </Routes>
      </main>
      <Footer />
    </CartProvider>
  );
}

export default App;
