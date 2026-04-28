import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";

import Navbar from "./components/Navbar";
import Hero from "./Hero";
import Services from "./sections/home/Services";
import WhyChooseUs from "./sections/home/WhyChooseUs";
import FeaturedProjects from "./sections/home/FeaturedProjects";
import Testimonials from "./sections/home/Testimonials";
import CTA from "./sections/home/CTA";
import Footer from "./components/Footer";
import Loader from "./components/Loader";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); // change timing here

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Loader */}
      <AnimatePresence>
        {loading && <Loader />}
      </AnimatePresence>

      {/* Main Website */}
      {!loading && (
        <div>
          <Navbar />
          <Hero />
          <Services />
          <WhyChooseUs />
          <FeaturedProjects />
          <Testimonials />
          <CTA />
          <Footer />
        </div>
      )}
    </>
  );
}

export default App;