// src/components/FreeBooks.jsx
import Slider from "react-slick";
import { motion } from "framer-motion";
import bookImg from "../assets/book2.jpg"; // 👈 replace with your book image

const FreeBooks = () => {
  const books = [
    {
      id: 1,
      title: "Story Book",
      desc: "A short description about the story book. Enjoy free",
      img: bookImg,
    },
    {
      id: 2,
      title: "Science Book",
      desc: "Learn science with easy explanations and fun illustrations.",
      img: bookImg,
    },
    {
      id: 3,
      title: "History Book",
      desc: "Explore world history in simple and engaging language.",
      img: bookImg,
    },
    {
      id: 4,
      title: "Math Book",
      desc: "Solve math problems with easy step-by-step guidance.",
      img: bookImg,
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section className="py-12 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Free Offered Courses
          </h1>
          <p className="mt-3 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Explore our collection of free books and resources designed to help
            you learn something new every day.
          </p>
        </motion.div>

        {/* Slider */}
        <Slider {...settings}>
          {books.map((book) => (
            <motion.div
              key={book.id}
              className="px-3"
              whileHover={{ scale: 1.03 }}
            >
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-5 flex flex-col h-full">
                <img
                  src={book.img}
                  alt={book.title}
                  className="w-full h-48 object-contain mb-4"
                />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex gap-2">
                  {book.title}<span className="bg-pink-500 text-white rounded-full ml-2 text-sm px-3 py-0.5">Free</span>
                </h2>
                <p className="text-gray-600 dark:text-gray-300 flex-grow mt-2">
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
              </div>
            </motion.div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default FreeBooks;
