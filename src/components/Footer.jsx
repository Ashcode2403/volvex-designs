import React from "react";
// import { Instagram, Linkedin, Globe } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-black text-white border-t border-gray-800">
      
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-xl font-bold mb-4">
            Volve<span className="text-blue-500">X</span> Designs
          </h2>
          <p className="text-gray-400 text-sm">
            We design, build and grow digital brands with modern solutions.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">Services</li>
            <li className="hover:text-white cursor-pointer">Portfolio</li>
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-semibold mb-4">Services</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li className="hover:text-white cursor-pointer">Web Development</li>
            <li className="hover:text-white cursor-pointer">Logo Design</li>
            <li className="hover:text-white cursor-pointer">Branding</li>
            <li className="hover:text-white cursor-pointer">Digital Marketing</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold mb-4">Contact</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li>Email: hello@volvexdesigns.com</li>
            <li>Phone: +91 98765 43210</li>
            <li>Location: India</li>
          </ul>

          {/* Social Icons */}
        {/* <div className="flex gap-4 mt-4 text-gray-400">
        <Instagram className="hover:text-blue-500 cursor-pointer" size={18} />
        <Linkedin className="hover:text-blue-500 cursor-pointer" size={18} />
        <Github className="hover:text-blue-500 cursor-pointer" size={18} />
        <Globe className="hover:text-blue-500 cursor-pointer" size={18} />
        </div> */}
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 text-center py-6 text-gray-500 text-sm">
        © {new Date().getFullYear()} Volvex Designs. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;