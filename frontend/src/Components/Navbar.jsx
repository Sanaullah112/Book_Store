import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { FiMoon, FiSun, FiMenu, FiX } from "react-icons/fi";
import { useAuth } from "../Context/ContextAPI";


const Navbar = () => {
//Activated+++
  const linkClasses = ({ isActive }) =>
    isActive
      ? "text-red-500 dark:text-red-500 hover:text-red-700 font-bold border-b-4 border-b-blue-600 w-[50px]"
      : "text-gray-700 dark:text-gray-200 hover:text-indigo-500";


  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") ? localStorage.getItem("theme") : "light"
  );

  //Contexr Ali for login and logout 
  const {loggedIn} = useAuth();

  // Toggle dark mode
  const element = document.documentElement;
  useEffect(() => {
    if (theme === "dark") {
      element.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      element.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]); // ✅ now re-runs whenever theme changes

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 text-2xl font-bold text-indigo-600 dark:text-indigo-400">
            Book Store
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <NavLink to="/" className={linkClasses}>
              Home
            </NavLink>
            <NavLink to="/course" className={linkClasses}>
              Course
            </NavLink>
            <NavLink to="/contact" className={linkClasses}>
              Contact
            </NavLink>
            <NavLink to="/about" className={linkClasses}>
              About
            </NavLink>

            {/* Search Bar */}
            <div>
              <input
                type="text"
                placeholder="Search..."
                className="px-3 py-1 rounded-md border border-gray-300 dark:border-gray-300 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="text-xl text-gray-700 dark:text-gray-200 cursor-pointer"
            >
              {theme === "dark" ? <FiSun /> : <FiMoon />} {/* ✅ fixed */}
            </button>
          {
            loggedIn ? ( <NavLink to="/logout" className="block text-center px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700">Logout</NavLink>)
             : ( <NavLink to="/login" replace={true} className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">Login</NavLink>)
          }
           
           
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 dark:text-gray-200 text-2xl cursor-pointer"
            >
              {isOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white flex flex-col dark:bg-gray-900 px-4 pb-4 space-y-3">
          <NavLink to="/" className={linkClasses}>
            Home
          </NavLink>
          <NavLink to="/course" className={linkClasses}>
            Course
          </NavLink>
          <NavLink to="/contact" className={linkClasses}>
            Contact
          </NavLink>
          <NavLink to="/about" className={linkClasses}>
            About
          </NavLink>

          {/* Search Bar */}
          <div>
            <input
              type="text"
              placeholder="Search..."
              className="w-full px-3 py-1 rounded-md border border-gray-300 dark:border-gray-300 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="text-xl text-gray-700 dark:text-gray-200 cursor-pointer"
          >
            {theme === "dark" ? <FiSun /> : <FiMoon />} {/* ✅ fixed */}
          </button>

      {
        loggedIn ? ( <NavLink to="/logout" className="block text-center px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700">Logout</NavLink>)
       : (<NavLink to="/login" className="block text-center px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">Login</NavLink>)
      }
          
        </div>
      )}
    </nav>
  );
};

export default Navbar;
