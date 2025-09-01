import React, { useState } from "react";
import { IoClose } from "react-icons/io5";
import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";

const Header = ({ highlightedMenu }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { href: "product", label: "Product" },
    { href: "benefits", label: "Benefits" },
    { href: "capabilities", label: "Capabilities" },
    { href: "why-us", label: "Why Us" },
    { href: "story", label: "Our Story" },
  ];

  const handleScroll = (id) => {
    if (location.pathname !== "/") {
      // Navigate to home and pass the section ID
      navigate("/", { state: { scrollTo: id } });
    } else {
      // Already on home page
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
    setIsMenuOpen(false);
  };

  const fadeIn = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white border-b border-gray-200 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Header */}
       <div className="flex justify-between items-center py-4 lg:py-3">
  {/* Logo */}
  <motion.button
    onClick={() => handleScroll("hero")}
    className="flex items-center"
    initial="hidden"
    animate="visible"
    variants={fadeIn}
    transition={{ duration: 0.6 }}
  >
    <img
      src="/image/Thub_Logo-Final.png"
      alt="Thub AI Logo"
      className="h-12 lg:h-15 w-auto"
    />
  </motion.button>

  {/* Desktop Menu */}
  <nav className="hidden md:flex items-center space-x-8 lg:space-x-12">
    {navItems.map((item, index) => (
      <motion.button
  key={item.href}
  onClick={() => handleScroll(item.href)}
  className="text-gray-700 font-medium text-base lg:text-lg flex items-center h-12"
  initial="hidden"
  animate={{
    scale: highlightedMenu === item.href ? 1.3 : 1,
    color: highlightedMenu === item.href ? "#06b6d4" : "#374151",
    opacity: 1,
  }}
  transition={{ type: "spring", stiffness: 300, damping: 20 }}
  whileHover={{
    scale: 1.1,
    color: "#06b6d4",
  }}
  whileTap={{ scale: 0.95 }}
>
  {item.label}
</motion.button>

    ))}
  </nav>

  {/* Contact Us + Hamburger */}
  <div className="flex items-center space-x-4">
    <motion.button
      onClick={() => handleScroll("contactSection")}
      className="hidden sm:inline-block bg-cyan-500 text-white font-semibold px-5 py-2 rounded-lg hover:bg-cyan-600 transition-colors text-sm lg:text-base"
      initial="hidden"
      animate="visible"
      variants={fadeIn}
      transition={{ duration: 0.6, delay: 0.5 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      Contact Us
    </motion.button>

    <motion.button
      className="md:hidden flex items-center justify-center w-10 h-10"
      onClick={() => setIsMenuOpen(!isMenuOpen)}
      initial="hidden"
      animate="visible"
      variants={fadeIn}
      transition={{ duration: 0.6, delay: 0.6 }}
      whileHover={{ rotate: 90 }}
      whileTap={{ scale: 0.9 }}
    >
      {isMenuOpen ? (
        <IoClose className="w-6 h-6 text-cyan-500" />
      ) : (
        <img src="/image/menu.png" alt="Menu" className="w-6 h-6 object-contain" />
      )}
    </motion.button>
  </div>
</div>


        {/* Mobile Dropdown Menu */}
        <motion.div
          className={`md:hidden overflow-hidden ${
            isMenuOpen ? "max-h-screen" : "max-h-0"
          }`}
          initial={{ opacity: 0, y: -10 }}
          animate={{
            opacity: isMenuOpen ? 1 : 0,
            y: isMenuOpen ? 0 : -10,
          }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex flex-col space-y-4 py-4 border-t border-gray-200">
            {navItems.map((item, index) => (
              <motion.button
                key={item.href}
                onClick={() => handleScroll(item.href)}
                className="text-gray-700 font-medium py-2 text-left"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{
                  scale: 1.05,
                  color: "#06b6d4",
                }}
                whileTap={{ scale: 0.95 }}
              >
                {item.label}
              </motion.button>
            ))}

            <motion.button
              onClick={() => handleScroll("contactSection")}
              className="w-full bg-cyan-500 text-white font-semibold py-2 rounded-lg hover:bg-cyan-600 transition-colors"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Us
            </motion.button>
          </div>
        </motion.div>
      </div>
    </header>
  );
};

export default Header;
