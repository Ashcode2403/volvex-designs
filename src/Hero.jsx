import React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative bg-black text-white overflow-hidden pt-20 sm:pt-24">

      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 via-transparent to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid md:grid-cols-2 gap-10 md:gap-12 items-center">
        
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Responsive Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
            We Design, Build & <br className="hidden sm:block" />
            Grow{" "}
            <span className="text-blue-500">
              Digital Brands
            </span>
          </h1>

          {/* Responsive Text */}
          <p className="mt-5 sm:mt-6 text-gray-400 text-base sm:text-lg">
            Web Development | Logo Design | Digital Marketing
          </p>

          {/* Responsive Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            
            <button className="w-full sm:w-auto flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-medium transition transform hover:scale-105">
              Get Started
              <ArrowRight size={18} />
            </button>

            <button className="w-full sm:w-auto border border-gray-600 hover:border-white px-6 py-3 rounded-lg font-medium transition transform hover:scale-105">
              View Portfolio
            </button>

          </div>
        </motion.div>

        {/* RIGHT CONTENT */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex justify-center md:justify-end mt-10 md:mt-0"
        >
          <div className="relative w-52 h-52 sm:w-60 sm:h-60 md:w-72 md:h-72 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl shadow-2xl flex items-center justify-center">
            
            {/* Glow */}
            <div className="absolute inset-0 bg-blue-500/10 blur-2xl rounded-3xl"></div>

            {/* Logo */}
            <h2 className="text-4xl sm:text-5xl font-bold tracking-widest">
              <span>V</span>
              <span className="text-blue-500">X</span>
              <span>D</span>
            </h2>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;