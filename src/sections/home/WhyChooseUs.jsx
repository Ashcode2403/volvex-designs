import React from "react";
import { Zap, Palette, Users, DollarSign } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  { icon: <Zap size={28} />, title: "Fast Delivery" },
  { icon: <Palette size={28} />, title: "Creative Design" },
  { icon: <Users size={28} />, title: "Client Focused" },
  { icon: <DollarSign size={28} />, title: "Affordable" },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-6 grid sm:grid-cols-2 md:grid-cols-4 gap-6">
        {["Fast", "Creative", "Focused", "Affordable"].map((f, i) => (
          <div key={i} className="bg-gray-900 p-6 text-center rounded-xl">
            {f}
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;

