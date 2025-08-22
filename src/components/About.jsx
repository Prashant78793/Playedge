import React from "react";
import { FaTshirt, FaPalette, FaCogs, FaLock, FaTruck } from "react-icons/fa";

function About() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 py-12 px-4 flex flex-col items-center">
      <div className="w-full max-w-4xl bg-gray-50 dark:bg-slate-800 rounded-xl shadow-lg p-8">
        <h1 className="text-4xl font-bold text-center mb-4 text-blue-800 dark:text-yellow-300">About Us – PlayEdge</h1>
        <p className="text-lg text-center mb-8 text-slate-700 dark:text-slate-200">
          PlayEdge is a dynamic e-commerce project designed to bridge the passion of sports and gaming with premium-quality merchandise. Our platform specializes in offering a wide range of sports jerseys and gaming accessories, tailored to meet the needs of enthusiasts, athletes, and esports players alike.
        </p>
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-blue-700 dark:text-yellow-200 mb-2">Our Vision</h2>
          <p className="text-slate-700 dark:text-slate-200">To create a leading digital platform where the spirit of the game meets innovation in apparel and gaming gear, offering customers an immersive and personalized shopping experience.</p>
        </div>
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-blue-700 dark:text-yellow-200 mb-2">Our Mission</h2>
          <p className="text-slate-700 dark:text-slate-200">To deliver top-tier sports and gaming merchandise that reflects quality, performance, and style—enabling our customers to represent their teams and gaming identity with pride.</p>
        </div>
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-blue-700 dark:text-yellow-200 mb-2">Project Overview</h2>
          <ul className="list-disc pl-6 text-slate-700 dark:text-slate-200 space-y-1">
            <li>Provide a seamless online marketplace for authentic jerseys and gaming products.</li>
            <li>Offer customization features allowing users to personalize their gear.</li>
            <li>Ensure a responsive and user-friendly interface for all device types.</li>
            <li>Integrate secure payment gateways and efficient order tracking systems.</li>
            <li>Deliver value through fast delivery, competitive pricing, and customer-first policies.</li>
          </ul>
        </div>
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-blue-700 dark:text-yellow-200 mb-4">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center gap-4">
              <FaTshirt className="text-3xl text-cyan-500 dark:text-yellow-300" />
              <div>
                <span className="font-bold">Wide Product Range</span>
                <p className="text-slate-600 dark:text-slate-300 text-sm">From team jerseys to console gear and apparel.</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <FaPalette className="text-3xl text-cyan-500 dark:text-yellow-300" />
              <div>
                <span className="font-bold">Custom Orders</span>
                <p className="text-slate-600 dark:text-slate-300 text-sm">Personalize names, numbers, and team designs.</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <FaCogs className="text-3xl text-cyan-500 dark:text-yellow-300" />
              <div>
                <span className="font-bold">Tech-Driven Interface</span>
                <p className="text-slate-600 dark:text-slate-300 text-sm">Built with modern web technologies for speed and responsiveness.</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <FaLock className="text-3xl text-cyan-500 dark:text-yellow-300" />
              <div>
                <span className="font-bold">Secure Checkout</span>
                <p className="text-slate-600 dark:text-slate-300 text-sm">End-to-end encryption with trusted payment gateways.</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <FaTruck className="text-3xl text-cyan-500 dark:text-yellow-300" />
              <div>
                <span className="font-bold">Reliable Shipping</span>
                <p className="text-slate-600 dark:text-slate-300 text-sm">Nationwide delivery with tracking support.</p>
              </div>
            </div>
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-blue-700 dark:text-yellow-200 mb-2">Who We Serve</h2>
          <ul className="list-disc pl-6 text-slate-700 dark:text-slate-200 space-y-1">
            <li>Sports teams & amateur clubs</li>
            <li>Professional and casual gamers</li>
            <li>Fans looking for official merchandise</li>
            <li>Event organizers & corporate teams</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default About;

