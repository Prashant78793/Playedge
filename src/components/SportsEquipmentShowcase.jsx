import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import itemImg from "../assets/sliders/item.png";
import jerseyImg from "../assets/sliders/jersey.png";
import shoesImg from "../assets/sliders/shoes.png";
import { FiShoppingCart } from "react-icons/fi";
import { useCart } from "./CartContext";

const equipmentData = {
  Cricket: [
    { name: "Cricket Bat", image: itemImg, price: "₹2,499", description: "Premium English willow bat for power hitting.", reviews: 4.5 },
    { name: "Cricket Ball", image: jerseyImg, price: "₹299", description: "Durable leather ball for professional matches.", reviews: 4.2 },
    { name: "Cricket Pads", image: shoesImg, price: "₹1,199", description: "Lightweight, high-protection batting pads.", reviews: 4.7 },
    { name: "Cricket Gloves", image: itemImg, price: "₹799", description: "Comfortable gloves with extra grip.", reviews: 4.3 },
  ],
  Football: [
    { name: "Football", image: itemImg, price: "₹999", description: "FIFA-approved match football.", reviews: 4.6 },
    { name: "Goalpost", image: jerseyImg, price: "₹3,499", description: "Portable goalpost for training and matches.", reviews: 4.1 },
    { name: "Shin Guards", image: shoesImg, price: "₹399", description: "Lightweight, high-impact shin guards.", reviews: 4.4 },
  ],
  Badminton: [
    { name: "Badminton Racket", image: itemImg, price: "₹1,299", description: "Lightweight carbon fiber racket.", reviews: 4.5 },
    { name: "Shuttlecock", image: jerseyImg, price: "₹199", description: "Feather shuttlecock for tournaments.", reviews: 4.2 },
    { name: "Badminton Net", image: shoesImg, price: "₹599", description: "Durable net for indoor/outdoor play.", reviews: 4.3 },
  ],
  Gym: [
    { name: "Dumbbells (Pair)", image: itemImg, price: "₹1,499", description: "Rubber-coated, anti-slip dumbbells.", reviews: 4.6 },
    { name: "Resistance Bands", image: jerseyImg, price: "₹499", description: "Set of 5 resistance bands for workouts.", reviews: 4.4 },
    { name: "Yoga Mat", image: shoesImg, price: "₹799", description: "Non-slip, eco-friendly yoga mat.", reviews: 4.7 },
  ],
  Basketball: [
    { name: "Basketball", image: itemImg, price: "₹1,199", description: "Official size, high-bounce basketball.", reviews: 4.5 },
    { name: "Basketball Net", image: jerseyImg, price: "₹299", description: "Weather-resistant basketball net.", reviews: 4.1 },
    { name: "Basketball Ring", image: shoesImg, price: "₹1,499", description: "Heavy-duty steel basketball ring.", reviews: 4.3 },
  ],
  Volleyball: [
    { name: "Volleyball", image: itemImg, price: "₹899", description: "Soft touch, durable volleyball.", reviews: 4.4 },
    { name: "Volleyball Net", image: jerseyImg, price: "₹499", description: "Professional-grade volleyball net.", reviews: 4.2 },
    { name: "Knee Pads", image: shoesImg, price: "₹399", description: "Comfortable, shock-absorbing knee pads.", reviews: 4.5 },
  ],
  Hockey: [
    { name: "Hockey Stick", image: itemImg, price: "₹1,799", description: "Lightweight, high-strength hockey stick.", reviews: 4.6 },
    { name: "Hockey Ball", image: jerseyImg, price: "₹199", description: "Standard size, durable hockey ball.", reviews: 4.3 },
    { name: "Hockey Gloves", image: shoesImg, price: "₹699", description: "Padded gloves for extra protection.", reviews: 4.4 },
  ],
  "Table Tennis": [
    { name: "Table Tennis Bat", image: itemImg, price: "₹599", description: "Professional rubber-faced bat.", reviews: 4.5 },
    { name: "Table Tennis Ball", image: jerseyImg, price: "₹99", description: "Pack of 6 high-bounce balls.", reviews: 4.2 },
    { name: "Table Tennis Net", image: shoesImg, price: "₹299", description: "Easy-clip, adjustable net.", reviews: 4.3 },
  ],
};

const sportTypes = Object.keys(equipmentData);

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

function SportsEquipmentShowcase() {
  const [selectedSport, setSelectedSport] = useState(sportTypes[0]);
  const [startIdx, setStartIdx] = useState(0);
  const navigate = useNavigate();
  const equipment = equipmentData[selectedSport];
  const visible = equipment.slice(startIdx, startIdx + 3);
  const { addToCart } = useCart();

  const canPrev = startIdx > 0;
  const canNext = startIdx + 3 < equipment.length;

  const handlePrev = () => {
    if (canPrev) setStartIdx(startIdx - 1);
  };
  const handleNext = () => {
    if (canNext) setStartIdx(startIdx + 1);
  };
  React.useEffect(() => { setStartIdx(0); }, [selectedSport]);

  return (
    <div className="w-full max-w-none py-8 p-0 m-0">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4 px-4 md:px-8">
        <h2 className="text-2xl font-bold text-blue-700 dark:text-yellow-300">Top Selling Equipment</h2>
        {/* Category Selector */}
        <div className="w-full md:w-auto">
          <select
            className="w-full md:w-64 rounded border px-3 py-2 text-lg font-semibold shadow"
            value={selectedSport}
            onChange={e => setSelectedSport(e.target.value)}
            style={{ background: "oklch(98.4% 0.014 180.72)" }}
          >
            {sportTypes.map(sport => (
              <option key={sport} value={sport}>{sport}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="relative flex items-center w-full gap-0">
        <button
          onClick={handlePrev}
          disabled={!canPrev}
          className={`absolute left-0 z-10 bg-white dark:bg-slate-700 border rounded-full p-2 shadow-md text-2xl font-bold transition-colors ${canPrev ? 'hover:bg-gray-200 dark:hover:bg-gray-600' : 'opacity-40 cursor-not-allowed'}`}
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
                <button className="bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold py-2 px-4 rounded shadow hover:from-pink-600 hover:to-purple-600 transition-colors flex-1" onClick={() => navigate(`/buy/equipment/${startIdx + idx}/${selectedSport}`)}>Buy Now</button>
                <button className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-yellow-300 font-bold py-2 px-4 rounded shadow flex items-center justify-center hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors" onClick={() => addToCart({ ...item, type: 'equipment', sport: selectedSport })} aria-label="Add to cart">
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
          className={`absolute right-0 z-10 bg-white dark:bg-slate-700 border rounded-full p-2 shadow-md text-2xl font-bold transition-colors ${canNext ? 'hover:bg-gray-200 dark:hover:bg-gray-600' : 'opacity-40 cursor-not-allowed'}`}
          style={{ top: '50%', transform: 'translateY(-50%)' }}
          aria-label="Next"
        >
          &#62;
        </button>
      </div>
    </div>
  );
}
  export default SportsEquipmentShowcase;