// src/components/Banner.jsx
import { motion } from "framer-motion";
import { FiMail } from "react-icons/fi";
import bookImg from "../assets/book3.jpg"; // 👈 replace with your book image path

const Banner = () => {
  return (
    <section className="bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col-reverse lg:flex-row items-center gap-10">
        
        {/* Left side text */}
        <motion.div
          className="flex-1 text-center lg:text-left"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white leading-snug">
            Hello, Welcomes Here To Learn Something{" "}
            <span className="text-indigo-600">New Everyday!!!</span>
          </h1>

          {/* Email input & button */}
          <div className="mt-8 flex justify-center lg:justify-start">
            <div className="flex items-center w-full max-w-md rounded-lg border border-gray-300 dark:border-gray-700 overflow-hidden shadow-sm">
              <span className="pl-3 text-gray-500 dark:text-gray-300">
                <FiMail className="text-xl" />
              </span>
              <input
                type="email"
                placeholder="Enter your email to login"
                className="flex-1 px-3 py-2 text-gray-700 dark:text-gray-200 bg-transparent focus:outline-none"
              />
              <button className="bg-indigo-600 text-white px-5 py-2 hover:bg-indigo-700">
                Secondary
              </button>
            </div>
          </div>
        </motion.div>

        {/* Right side image */}
        <motion.div
          className="flex-1 flex justify-center"
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          <img
            src={bookImg}
            alt="Books"
            className="w-72 md:w-96 object-contain"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Banner;
