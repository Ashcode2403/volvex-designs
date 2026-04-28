import React from "react";
import { Code, PenTool, BarChart } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: <Code size={28} />,
    title: "Web Development",
    desc: "Fast, responsive and SEO-friendly websites.",
  },
  {
    icon: <PenTool size={28} />,
    title: "Logo Design",
    desc: "Creative and memorable logos.",
  },
  {
    icon: <BarChart size={28} />,
    title: "Digital Marketing",
    desc: "Grow your brand with strategy.",
  },
];

const Services = () => {
  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          className="grid md:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
        >
          {services.map((item, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ y: -8 }}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6"
            >
              <div className="text-blue-500 mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="text-gray-400">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Services;