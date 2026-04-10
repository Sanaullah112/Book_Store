// src/components/Footer.jsx
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { FiInfo, FiPhone, FiBriefcase, FiFileText } from "react-icons/fi";
import { FaTwitter, FaYoutube, FaFacebook } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-200 py-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-8 flex flex-col items-center">
        
        {/* Top Nav Links */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <NavLink to="/about" className="flex items-center justify-center gap-2 hover:text-indigo-400">
            <FiInfo /> About
          </NavLink>
          <NavLink to="/contact" className="flex items-center justify-center gap-2 hover:text-indigo-400">
            <FiPhone /> Contact
          </NavLink>
          <NavLink to="/jobs" className="flex items-center justify-center gap-2 hover:text-indigo-400">
            <FiBriefcase /> Jobs
          </NavLink>
          <NavLink to="/presskit" className="flex items-center justify-center gap-2 hover:text-indigo-400">
            <FiFileText /> Presskit
          </NavLink>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          className="flex justify-center gap-6 text-2xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-indigo-400">
            <FaTwitter />
          </a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-indigo-400">
            <FaYoutube />
          </a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-indigo-400">
            <FaFacebook />
          </a>
        </motion.div>

        {/* Copyright */}
        <motion.div
          className="text-center text-sm text-gray-400 border-t border-gray-700 pt-6 w-full"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          © {new Date().getFullYear()} Sana. All rights reserved.
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
