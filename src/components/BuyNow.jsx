import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import itemImg from "../assets/sliders/item.png";
import jerseyImg from "../assets/sliders/jersey.png";
import shoesImg from "../assets/sliders/shoes.png";

// Data sources (should match the main showcases)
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

const shoesData = [
  { name: "Pro Running Shoes", image: shoesImg, price: "₹2,499", description: "Lightweight, breathable running shoes for all terrains.", reviews: 4.8, sport: "Running", type: "Training", size: "India 8" },
  { name: "Football Studs", image: itemImg, price: "₹2,199", description: "High-grip football studs for match play.", reviews: 4.6, sport: "Football", type: "Studs", size: "UK 9" },
  { name: "Basketball Shoes", image: jerseyImg, price: "₹2,799", description: "Ankle support and bounce for basketball players.", reviews: 4.7, sport: "Basketball", type: "Training", size: "US 10" },
  { name: "Gym Training Shoes", image: shoesImg, price: "₹1,999", description: "Stable, non-slip shoes for gym workouts.", reviews: 4.5, sport: "Gym", type: "Training", size: "India 9" },
  { name: "Indoor Sports Shoes", image: itemImg, price: "₹1,799", description: "Non-marking shoes for indoor sports.", reviews: 4.4, sport: "Indoor", type: "Casual", size: "UK 8" },
  { name: "Classic Football Studs", image: jerseyImg, price: "₹2,299", description: "Classic design, high durability football studs.", reviews: 4.3, sport: "Football", type: "Studs", size: "India 10" },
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

export default function BuyNow() {
  const { type, index, section } = useParams();
  const navigate = useNavigate();

  let product;
  if (type === "equipment") {
    // section is the sport name
    const list = equipmentData[section];
    product = list && list[Number(index)];
  } else if (type === "jersey") {
    // section is Men or Women
    const list = jerseysData[section];
    product = list && list[Number(index)];
  } else if (type === "shoes") {
    product = shoesData[Number(index)];
  }

  if (!product) {
    return <div className="w-full min-h-[60vh] flex items-center justify-center text-xl font-bold text-red-500">Product not found.</div>;
  }

  return (
    <div className="w-full min-h-[60vh] flex flex-col md:flex-row items-center justify-center bg-white dark:bg-slate-900 p-4 md:p-12">
      <div className="flex-1 flex items-center justify-center">
        <img src={product.image} alt={product.name} className="object-contain h-64 md:h-96 w-auto rounded-xl shadow-lg" />
      </div>
      <div className="flex-1 flex flex-col justify-center items-start p-6 md:p-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-blue-700 dark:text-yellow-300">{product.name}</h2>
        <div className="text-pink-600 font-semibold text-2xl mb-2">{product.price}</div>
        <p className="text-slate-700 dark:text-slate-200 text-lg mb-4">{product.description}</p>
        <div className="flex items-center mb-4"><StarRating rating={product.reviews} /><span className="ml-2 text-base text-slate-500">({product.reviews})</span></div>
        <button className="bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold px-8 py-3 rounded-full shadow hover:from-pink-600 hover:to-purple-600 transition-colors text-lg md:text-xl" onClick={() => alert('Purchase Confirmed!')}>Confirm Purchase</button>
        <button className="mt-4 text-blue-600 dark:text-yellow-300 underline" onClick={() => navigate(-1)}>Back</button>
      </div>
    </div>
  );
} 