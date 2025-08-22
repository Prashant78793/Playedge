import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import itemImg from "../assets/sliders/item.png";
import jerseyImg from "../assets/sliders/jersey.png";
import shoesImg from "../assets/sliders/shoes.png";
import { FiShoppingCart } from "react-icons/fi";
import { useCart } from "./CartContext";

const subcategories = [
  "Running Shoes",
  "Football Studs",
  "Basketball Shoes",
  "Training/Gym Shoes",
  "Indoor Sports Shoes",
];

const shoesData = [
  { name: "Pro Running Shoes", image: shoesImg, price: "₹2,499", description: "Lightweight, breathable running shoes for all terrains.", reviews: 4.8, sport: "Running", type: "Training", size: "India 8" },
  { name: "Football Studs", image: itemImg, price: "₹2,199", description: "High-grip football studs for match play.", reviews: 4.6, sport: "Football", type: "Studs", size: "UK 9" },
  { name: "Basketball Shoes", image: jerseyImg, price: "₹2,799", description: "Ankle support and bounce for basketball players.", reviews: 4.7, sport: "Basketball", type: "Training", size: "US 10" },
  { name: "Gym Training Shoes", image: shoesImg, price: "₹1,999", description: "Stable, non-slip shoes for gym workouts.", reviews: 4.5, sport: "Gym", type: "Training", size: "India 9" },
  { name: "Indoor Sports Shoes", image: itemImg, price: "₹1,799", description: "Non-marking shoes for indoor sports.", reviews: 4.4, sport: "Indoor", type: "Casual", size: "UK 8" },
  { name: "Classic Football Studs", image: jerseyImg, price: "₹2,299", description: "Classic design, high durability football studs.", reviews: 4.3, sport: "Football", type: "Studs", size: "India 10" },
];

const sportTypes = ["All", "Running", "Football", "Basketball", "Gym", "Indoor"];
const shoeTypes = ["All", "Studs", "Training", "Casual"];
const sizes = [
  "All",
  "India 6",
  "India 7",
  "India 8",
  "India 9",
  "India 10",
  "UK 6",
  "UK 7",
  "UK 8",
  "UK 9",
  "UK 10",
  "US 7",
  "US 8",
  "US 9",
  "US 10",
];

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

function TrendingShoesShowcase() {
  const [sport, setSport] = useState("All");
  const [type, setType] = useState("All");
  const [size, setSize] = useState("All");
  const [startIdx, setStartIdx] = useState(0);
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const filteredShoes = shoesData.filter((shoe) =>
    (sport === "All" || shoe.sport === sport) &&
    (type === "All" || shoe.type === type) &&
    (size === "All" || shoe.size === size)
  );
  const visible = filteredShoes.slice(startIdx, startIdx + 3);

  const canPrev = startIdx > 0;
  const canNext = startIdx + 3 < filteredShoes.length;

  const handlePrev = () => {
    if (canPrev) setStartIdx(startIdx - 1);
  };
  const handleNext = () => {
    if (canNext) setStartIdx(startIdx + 1);
  };
  // Reset carousel when filters change
  React.useEffect(() => { setStartIdx(0); }, [sport, type, size]);

  return (
    <div className="w-full max-w-none py-8 p-0 m-0">
      <h2 className="text-2xl font-bold text-blue-700 dark:text-yellow-300 mb-2 px-4 md:px-8"> Trending Shoes</h2>
      <div className="mb-2 text-sm text-slate-700 dark:text-slate-200 flex flex-wrap gap-2 px-4 md:px-8">
        <span className="font-semibold">Subcategories:</span>
        {subcategories.map((cat) => (
          <span key={cat} className="bg-pink-100 dark:bg-slate-700 text-pink-600 dark:text-yellow-300 px-2 py-1 rounded-full text-xs font-medium">{cat}</span>
        ))}
      </div>
      <div className="flex flex-col md:flex-row gap-4 mb-6 px-4 md:px-8">
        <div className="flex-1">
          <label className="block font-medium">Sport Type</label>
          <select className="w-full rounded border px-2 py-1" value={sport} onChange={e => setSport(e.target.value)}>
            {sportTypes.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="flex-1">
          <label className="block font-medium">Shoe Type</label>
          <select className="w-full rounded border px-2 py-1" value={type} onChange={e => setType(e.target.value)}>
            {shoeTypes.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div className="flex-1">
          <label className="block font-medium">Size</label>
          <select className="w-full rounded border px-2 py-1" value={size} onChange={e => setSize(e.target.value)}>
            {sizes.map((sz) => <option key={sz}>{sz}</option>)}
          </select>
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
          {visible.length === 0 ? (
            <div className="col-span-3 text-center text-slate-500">No shoes found for selected filters.</div>
          ) : (
            visible.map((item, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-800 rounded-xl shadow p-4 flex flex-col h-full w-72 min-w-0 border border-gray-100 dark:border-slate-700 mx-0">
                <img src={item.image} alt={item.name} className="h-32 w-auto object-contain mx-auto mb-3" />
                <h3 className="text-lg font-bold mb-1 text-blue-700 dark:text-yellow-300">{item.name}</h3>
                <div className="text-pink-600 font-semibold text-lg mb-1">{item.price}</div>
                <p className="text-slate-700 dark:text-slate-200 text-sm mb-2 flex-1">{item.description}</p>
                <div className="flex items-center mb-2"><StarRating rating={item.reviews} /><span className="ml-2 text-xs text-slate-500">({item.reviews})</span></div>
                <div className="flex flex-row justify-between gap-2 mt-auto">
                  <button className="bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold py-2 px-4 rounded shadow hover:from-pink-600 hover:to-purple-600 transition-colors flex-1" onClick={() => navigate(`/buy/shoes/${startIdx + idx}`)}>Buy Now</button>
                  <button className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-yellow-300 font-bold py-2 px-4 rounded shadow flex items-center justify-center hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors" onClick={() => addToCart({ ...item, type: 'shoes' })} aria-label="Add to cart">
                    <FiShoppingCart className="mr-1" />
                    Add to Cart
                  </button>
                </div>
              </div>
            ))
          )}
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

export default TrendingShoesShowcase; 