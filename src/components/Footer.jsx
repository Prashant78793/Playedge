import React from "react";
import { FaFacebookF, FaTwitter, FaGoogle, FaInstagram, FaLinkedinIn, FaGithub, FaMapMarkerAlt, FaEnvelope, FaPhone, FaFax } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-slate-800 pt-6 mt-12 w-full max-w-none p-0 m-0">
      {/* Top bar with social icons */}
      <div className="bg-green-400 dark:bg-green-600 py-3 px-4 flex flex-col md:flex-row items-center justify-between w-full">
        <span className="text-white font-medium mb-2 md:mb-0">Get connected with us on social networks:</span>
        <div className="flex gap-4 text-white text-lg">
          <a href="#" aria-label="Facebook"><FaFacebookF /></a>
          <a href="#" aria-label="Twitter"><FaTwitter /></a>
          <a href="#" aria-label="Google"><FaGoogle /></a>
          <a href="#" aria-label="Instagram"><FaInstagram /></a>
          <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
          <a href="#" aria-label="GitHub"><FaGithub /></a>
        </div>
      </div>
      {/* Main footer content */}
      <div className="w-full max-w-none px-0 py-10 grid grid-cols-1 md:grid-cols-4 gap-8 text-slate-700 dark:text-slate-200">
        {/* About/Company */}
        <div className="px-4 md:px-8">
          <h6 className="uppercase font-bold mb-2 text-slate-900 dark:text-white">PlayEdge</h6>
          <hr className="w-12 border-b-2 border-green-400 mb-3" />
          <p>
            PlayEdge is your one-stop shop for premium sports and gaming merchandise. We bring you authentic jerseys, gear, and accessories to fuel your passion for the game.
          </p>
        </div>
        {/* Products */}
        <div className="px-4 md:px-8">
          <h6 className="uppercase font-bold mb-2 text-slate-900 dark:text-white">Products</h6>
          <hr className="w-12 border-b-2 border-green-400 mb-3" />
          <ul className="space-y-1">
            <li><a href="#" className="hover:underline">Sports Equipment</a></li>
            <li><a href="#" className="hover:underline">Jerseys</a></li>
            <li><a href="#" className="hover:underline">Gaming Accessories</a></li>
            <li><a href="#" className="hover:underline">Custom Gear</a></li>
          </ul>
        </div>
        {/* Useful Links */}
        <div className="px-4 md:px-8">
          <h6 className="uppercase font-bold mb-2 text-slate-900 dark:text-white">Useful Links</h6>
          <hr className="w-12 border-b-2 border-green-400 mb-3" />
          <ul className="space-y-1">
            <li><a href="#" className="hover:underline">Your Account</a></li>
            <li><a href="#" className="hover:underline">Become an Affiliate</a></li>
            <li><a href="#" className="hover:underline">Shipping Rates</a></li>
            <li><a href="#" className="hover:underline">Help</a></li>
          </ul>
        </div>
        {/* Contact */}
        <div className="px-4 md:px-8">
          <h6 className="uppercase font-bold mb-2 text-slate-900 dark:text-white">Contact</h6>
          <hr className="w-12 border-b-2 border-green-400 mb-3" />
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2"><FaMapMarkerAlt className="text-green-500" /> New Delhi, India</li>
            <li className="flex items-center gap-2"><FaEnvelope className="text-green-500" /> support@playedge.com</li>
            <li className="flex items-center gap-2"><FaPhone className="text-green-500" /> +91 98765 43210</li>
            <li className="flex items-center gap-2"><FaFax className="text-green-500" /> +91 12345 67890</li>
          </ul>
        </div>
      </div>
      {/* Copyright */}
      <div className="bg-gray-200 dark:bg-slate-900 text-center py-3 text-slate-600 dark:text-slate-400 text-sm w-full max-w-none">
        © {new Date().getFullYear()} PlayEdge. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer; 