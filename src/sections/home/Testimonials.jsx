import React from "react";
import { Star } from "lucide-react";
import { motion } from "framer-motion";

const Testimonials = () => {
  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-4xl mx-auto px-6 text-center">

        <h2 className="text-3xl md:text-4xl font-bold mb-10">
          What Our <span className="text-blue-500">Clients Say</span>
        </h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gray-900 border border-gray-800 rounded-2xl p-8"
        >
          <div className="flex justify-center gap-1 mb-4 text-blue-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} fill="currentColor" />
            ))}
          </div>

          <p className="text-gray-300 mb-6">
            “Volvex Designs transformed our business presence.”
          </p>

          <h4 className="font-semibold">James Carter</h4>
        </motion.div>

      </div>
    </section>
  );
};

export default Testimonials;