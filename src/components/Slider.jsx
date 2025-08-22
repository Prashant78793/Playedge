/*
// Slider.jsx - commented out as per user request
import React from "react";
// import item from "../assets/sliders/item.png";
// import jersey from "../assets/sliders/jersey.png";
// import shoes from "../assets/sliders/shoes.png";

// const Slider = () => {
//   const [currentSlide, setCurrentSlide] = useState(0);
//
//   const slides = [
//     {
//       id: 1,
//       image: item,
//       alt: "Sports Item",
//       title: "Premium Sports Equipment",
//       description:
//         "Discover our collection of high-quality sports equipment designed for professional athletes and sports enthusiasts.",
//     },
//     {
//       id: 2,
//       image: jersey,
//       alt: "Sports Jersey",
//       title: "Professional Team Jerseys",
//       description:
//         "Get the official team jerseys and sports apparel. Made with breathable, moisture-wicking fabric for maximum comfort.",
//     },
//     {
//       id: 3,
//       image: shoes,
//       alt: "Sports Shoes",
//       title: "Performance Sports Shoes",
//       description:
//         "Step into excellence with our premium sports shoes. Engineered for performance, comfort, and durability.",
//     },
//   ];
//
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentSlide((prevSlide) =>
//         prevSlide === slides.length - 1 ? 0 : prevSlide + 1
//       );
//     }, 6000);
//
//     return () => clearInterval(interval);
//   }, [slides.length]);
//
//   const goToSlide = (index) => {
//     setCurrentSlide(index);
//   };
//
//   const goToPrevious = () => {
//     setCurrentSlide((prevSlide) =>
//       prevSlide === 0 ? slides.length - 1 : prevSlide - 1
//     );
//   };
//
//   const goToNext = () => {
//     setCurrentSlide((prevSlide) =>
//       prevSlide === slides.length - 1 ? 0 : prevSlide + 1
//     );
//   };
//
//   return (
//     <div className="relative w-full h-screen overflow-hidden bg-black">
//       {/* Slides container */}
//       <div
//         className="flex transition-transform duration-500 ease-in-out h-full"
//         style={{ transform: `translateX(-${currentSlide * 100}%)` }}
//       >
//         {slides.map((slide) => (
//           <div
//             key={slide.id}
//             className="w-full h-full flex-shrink-0 relative flex justify-center items-center bg-black"
//           >
//             {/* The image, with object-contain */}
//             <img
//               src={slide.image}
//               alt={slide.alt}
//               className="max-w-full max-h-full object-contain"
//             />
//
//             {/* Overlay content */}
//             <div className="absolute inset-0 flex flex-col justify-center items-center px-4 bg-black bg-opacity-30 text-white">
//               <h2 className="text-2xl md:text-4xl font-bold text-center mb-2">
//                 {slide.title}
//               </h2>
//               <p className="text-sm md:text-lg text-center max-w-md mb-4">
//                 {slide.description}
//               </p>
//
//               <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300">
//                 Shop Now
//               </button>
//             </div>
//
//             {/* Arrows */}
//             <div className="absolute inset-0 flex justify-between items-center px-3 md:px-6">
//               {/* Left arrow */}
//               <button
//                 onClick={goToPrevious}
//                 className="bg-black bg-opacity-50 hover:bg-opacity-75 text-white p-2 rounded-full"
//                 aria-label="Previous slide"
//               >
//                 <svg
//                   className="w-6 h-6 md:w-8 md:h-8"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M15 19l-7-7 7-7"
//                   />
//                 </svg>
//               </button>
//
//               {/* Right arrow */}
//               <button
//                 onClick={goToNext}
//                 className="bg-black bg-opacity-50 hover:bg-opacity-75 text-white p-2 rounded-full"
//                 aria-label="Next slide"
//               >
//                 <svg
//                   className="w-6 h-6 md:w-8 md:h-8"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M9 5l7 7-7 7"
//                   />
//                 </svg>
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>
//
//       {/* Dots indicator */}
//       <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3 z-10">
//         {slides.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => goToSlide(index)}
//             className={`w-3 h-3 md:w-4 md:h-4 rounded-full ${
//               index === currentSlide
//                 ? "bg-white"
//                 : "bg-white bg-opacity-50 hover:bg-opacity-75"
//             }`}
//           ></button>
//         ))}
//       </div>
//
//       {/* Slide counter */}
//       <div className="absolute top-4 right-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm md:text-lg font-semibold z-10">
//         {currentSlide + 1} / {slides.length}
//       </div>
//     </div>
//   );
// };
//
// export default Slider;
*/

