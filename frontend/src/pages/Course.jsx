// src/pages/Course.jsx
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import bookImg from "../assets/book2.jpg"; // 👈 replace with your own image

const Course = () => {
  const navigate = useNavigate();

  const books = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    title: `Book ${i + 1}`,
    desc: "This is a short description about this amazing book.",
    img: bookImg,
  }));

  return (
    <section className="py-12 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Top Section */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            We're delighted to have you{" "}
            <span className="text-indigo-600">Here! :)</span>
          </h1>
          <p className="mt-3 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Discover our collection of good books that inspire learning and
            creativity. Explore and enjoy!
          </p>
          <button
            onClick={() => navigate(-1)}
            className="mt-6 px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            Back
          </button>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {books.map((book) => (
            <motion.div
              key={book.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-5 flex flex-col"
              whileHover={{ scale: 1.03 }}
            >
              <img
                src={book.img}
                alt={book.title}
                className="w-full h-40 object-contain mb-4"
              />
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                {book.title}
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mt-2 flex-grow">
                {book.desc}
              </p>
              <div className="flex gap-3 mt-4">
                <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">
                  $0
                </button>
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                  Buy Now
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Course;
