import React from "react";
import { motion } from "framer-motion";

const projects = [
  { title: "TechFlow Website", category: "Web Development" },
  { title: "Nova Branding", category: "Logo Design" },
  { title: "UrbanStyle Website", category: "Web Development" },
  { title: "BrandX Identity", category: "Branding" },
];

const FeaturedProjects = () => {
  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          Featured <span className="text-blue-500">Projects</span>
        </h2>

        <motion.div
          className="grid md:grid-cols-2 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
        >
          {projects.map((project, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.03 }}
              className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden"
            >
              <div className="h-56 bg-gray-800 flex items-center justify-center">
                Project Preview
              </div>

              <div className="p-5">
                <p className="text-blue-500 text-sm">{project.category}</p>
                <h3 className="font-semibold">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default FeaturedProjects;