import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.png"; // 👈 adjust path if needed

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-black/80 backdrop-blur border-b border-gray-800">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        
        {/* ✅ Logo Image */}
        <div className="flex items-center cursor-pointer">
          <img
            src={logo}
            alt="Volvex Designs"
            className="h-8 sm:h-10 object-contain"
          />
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 lg:gap-8 text-gray-300 text-sm">
          {["Home", "Services", "Portfolio", "About", "Contact"].map((item) => (
            <li key={item} className="hover:text-white cursor-pointer transition">
              {item}
            </li>
          ))}
        </ul>

        {/* Desktop Button */}
        <button className="hidden md:block bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg text-sm transition">
          Get Quote
        </button>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-black border-t border-gray-800 px-6 overflow-hidden transition-all duration-300 ${
          open ? "max-h-96 py-6" : "max-h-0"
        }`}
      >
        <div className="flex flex-col items-center gap-5 text-center">
          {["Home", "Services", "Portfolio", "About", "Contact"].map((item) => (
            <p
              key={item}
              onClick={() => setOpen(false)}
              className="text-base sm:text-lg text-gray-300 hover:text-white cursor-pointer transition"
            >
              {item}
            </p>
          ))}

          <button className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg transition">
            Get Quote
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;