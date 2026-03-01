"use client";

import { useState } from "react";
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const navLinks = [
  "Brands",
  "The Edits",
  "Earrings",
  "Necklaces",
  "Rings",
  "Bracelets",
  "Gifts",
  "Personalized",
];

export default function Navbar() {
  const [cartCount] = useState(0);

  return (
    <header className="w-full font-sans">
      {/* Top announcement bar */}
      <div className="bg-[#2c2c2c] text-white text-sm flex items-center justify-between px-6 py-2">
        <button className="hover:opacity-70 transition-opacity">
          <ChevronLeft size={16} />
        </button>
        <p className="tracking-wide">Free Home Shipping above 5000</p>
        <button className="hover:opacity-70 transition-opacity">
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Main navbar */}
      <div className="bg-[#f5f0e8] px-8 py-4 flex items-center justify-between border-b border-gray-200">
        {/* Search */}
        <div className="flex items-center gap-2 text-gray-500 text-sm w-56">
          <Search size={16} className="shrink-0" />
          <span className="cursor-pointer hover:text-gray-800 transition-colors">
            What are you looking for?
          </span>
        </div>

        {/* Logo */}
        <div className="flex flex-col items-center">
          <div className="border border-[#c8a87a] px-6 py-1">
            <h1 className="text-[#1a2744] text-3xl font-bold tracking-wide font-serif">
              Jewellery
            </h1>
          </div>
        </div>

        {/* Right icons */}
        <div className="flex items-center gap-5 text-[#1a2744]">
          {/* Currency selector */}
          <button className="flex items-center gap-1 text-sm font-medium hover:opacity-70 transition-opacity">
            India (INR ₹)
            <ChevronDown size={14} />
          </button>

          {/* User */}
          <button className="hover:opacity-70 transition-opacity">
            <User size={20} />
          </button>

          {/* Wishlist */}
          <button className="hover:opacity-70 transition-opacity">
            <Heart size={20} />
          </button>

          {/* Cart */}
          <button className="relative hover:opacity-70 transition-opacity">
            <ShoppingBag size={20} />
            <span className="absolute -top-2 -right-2 bg-[#1a2744] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Nav links */}
      <div className="bg-[#f5f0e8] border-b border-gray-200 px-8 pb-3">
        <nav className="flex items-center justify-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm text-[#1a2744] hover:text-[#c8a87a] transition-colors tracking-wide"
            >
              {link}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
