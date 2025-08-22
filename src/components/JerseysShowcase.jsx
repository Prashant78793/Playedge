import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import itemImg from "../assets/sliders/item.png";
import jerseyImg from "../assets/sliders/jersey.png";
import shoesImg from "../assets/sliders/shoes.png";
import { FiShoppingCart } from "react-icons/fi";
import { useCart } from "./CartContext";

const jerseysData = {
  Men: [
    { name: "India Cricket Jersey", image: jerseyImg, price: "₹1,499", description: "Official India team jersey, breathable and comfortable.", reviews: 4.7 },
    { name: "Manchester United Jersey", image: itemImg, price: "₹1,799", description: "Authentic Manchester United football jersey.", reviews: 4.5 },
    { name: "Lakers Basketball Jersey", image: shoesImg, price: "₹1,599", description: "Premium Lakers basketball jersey for fans.", reviews: 4.6 },
  ],
  Women: [
    { name: "Argentina Football Jersey", image: jerseyImg, price: "₹1,399", description: "Official Argentina women's football jersey.", reviews: 4.8 },
    { name: "Custom Team Jersey", image: itemImg, price: "₹1,299", description: "Personalize with your name and number.", reviews: 4.4 },
    { name: "WNBA Club Jersey", image: shoesImg, price: "₹1,499", description: "Official WNBA club jersey for women.", reviews: 4.7 },
  ],
};

function StarRating({ rating }) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5;
  return (
    <span className="flex items-center gap-0.5">
      {[...Array(fullStars)].map((_, i) => (
        <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.045 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z" /></svg>
      ))}
      {halfStar && <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.045 9.394c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.286-3.967z" /></svg>}
    </span>
  );
}

function JerseysShowcase() {
  const [section, setSection] = useState("Men");
  const [startIdx, setStartIdx] = useState(0);
  const navigate = useNavigate();
  const jerseys = jerseysData[section];
  const visible = jerseys.slice(startIdx, startIdx + 3);
  const { addToCart } = useCart();

  const canPrev = startIdx > 0;
  const canNext = startIdx + 3 < jerseys.length;

  const handlePrev = () => {
    if (canPrev) setStartIdx(startIdx - 1);
  };
  const handleNext = () => {
    if (canNext) setStartIdx(startIdx + 1);
  };
  // Reset carousel when section changes
  React.useEffect(() => { setStartIdx(0); }, [section]);

  return (
    <div className="w-full max-w-none py-8 p-0 m-0">
      <div className="flex items-center gap-4 mb-6 px-4 md:px-8">
        <h2 className="text-2xl font-bold text-blue-700 dark:text-yellow-300">Trending Jerseys</h2>
        <div className="ml-4 flex gap-2">
          <button
            className={`px-4 py-2 rounded-t-lg font-semibold border-b-2 transition-colors ${section === "Men" ? "border-pink-500 text-pink-600 bg-pink-50 dark:bg-slate-700" : "border-transparent text-slate-600 dark:text-slate-300"}`}
            onClick={() => setSection("Men")}
          >
            Men's Jerseys
          </button>
          <button
            className={`px-4 py-2 rounded-t-lg font-semibold border-b-2 transition-colors ${section === "Women" ? "border-pink-500 text-pink-600 bg-pink-50 dark:bg-slate-700" : "border-transparent text-slate-600 dark:text-slate-300"}`}
            onClick={() => setSection("Women")}
          >
            Women's Jerseys
          </button>
        </div>
      </div>
      <div className="relative flex items-center w-full gap-0">
        <button
          onClick={handlePrev}
          disabled={!canPrev}
          className={`absolute left-0 z-10 bg-white dark:bg-slate-700 border rounded-full p-2 shadow-md text-2xl font-bold transition-colors ${canPrev ? 'hover:bg-pink-100 dark:hover:bg-slate-600' : 'opacity-40 cursor-not-allowed'}`}
          style={{ top: '50%', transform: 'translateY(-50%)' }}
          aria-label="Previous"
        >
          &#60;
        </button>
        <div className="w-full flex justify-center gap-0 ml-12 mr-12 overflow-x-auto">
          {visible.map((item, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-800 rounded-xl shadow p-4 flex flex-col h-full w-72 min-w-0 border border-gray-100 dark:border-slate-700 mx-0">
              <img src={item.image} alt={item.name} className="h-32 w-auto object-contain mx-auto mb-3" />
              <h3 className="text-lg font-bold mb-1 text-blue-700 dark:text-yellow-300">{item.name}</h3>
              <div className="text-pink-600 font-semibold text-lg mb-1">{item.price}</div>
              <p className="text-slate-700 dark:text-slate-200 text-sm mb-2 flex-1">{item.description}</p>
              <div className="flex items-center mb-2"><StarRating rating={item.reviews} /><span className="ml-2 text-xs text-slate-500">({item.reviews})</span></div>
              <div className="flex flex-row justify-between gap-2 mt-auto">
                <button className="bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold py-2 px-4 rounded shadow hover:from-pink-600 hover:to-purple-600 transition-colors flex-1" onClick={() => navigate(`/buy/jersey/${startIdx + idx}/${section}`)}>Buy Now</button>
                <button className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-yellow-300 font-bold py-2 px-4 rounded shadow flex items-center justify-center hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors" onClick={() => addToCart({ ...item, type: 'jersey', section })} aria-label="Add to cart">
                  <FiShoppingCart className="mr-1" />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={handleNext}
          disabled={!canNext}
          className={`absolute right-0 z-10 bg-white dark:bg-slate-700 border rounded-full p-2 shadow-md text-2xl font-bold transition-colors ${canNext ? 'hover:bg-pink-100 dark:hover:bg-slate-600' : 'opacity-40 cursor-not-allowed'}`}
          style={{ top: '50%', transform: 'translateY(-50%)' }}
          aria-label="Next"
        >
          &#62;
        </button>
      </div>
    </div>
  );
}

export default JerseysShowcase; 