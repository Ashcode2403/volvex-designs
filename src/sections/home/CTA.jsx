import React from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const CTA = () => {
  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-5xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-10 md:p-14 text-center overflow-hidden"
        >
          <div className="absolute inset-0 bg-blue-500/20 blur-3xl"></div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Build Your Brand?
            </h2>

            <p className="text-blue-100 mb-8">
              Let’s create something amazing together.
            </p>

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 bg-black px-6 py-3 rounded-lg"
            >
              Start Your Project
              <ArrowRight size={18} />
            </motion.button>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default CTA;