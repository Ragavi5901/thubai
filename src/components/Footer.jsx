import { FaFacebookF, FaTwitter, FaVimeoV, FaPinterestP } from "react-icons/fa";
import { FaArrowUp } from "react-icons/fa6";
import { MdLocationOn, MdEmail, MdPhone } from "react-icons/md";
import { motion } from "framer-motion";

export default function Footer() {
  // Variants for stagger animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  // Scroll to top handler
  const handleScrollTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
      className="bg-[#003A54] text-white"
    >
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center md:items-start gap-10">
        {/* Logo */}
        <motion.div variants={itemVariants} className="flex flex-col items-center md:items-start">
          <img
            src="image/FooterLogo.png"
            alt="Thub Logo"
            className="h-full mb-3"
          />
        </motion.div>

        {/* Social Icons */}
        <motion.div variants={itemVariants} className="flex gap-4">
          {[FaFacebookF, FaTwitter, FaVimeoV, FaPinterestP].map((Icon, i) => (
            <motion.a
              key={i}
              href="#"
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="bg-cyan-600 p-2 rounded-full hover:bg-cyan-500 transition"
              aria-label="Social Media Link"
            >
              <Icon size={16} />
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Contact Info */}
      <motion.div
        variants={containerVariants}
        className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left"
      >
        <motion.div variants={itemVariants} className="flex items-center justify-center md:justify-start gap-2">
          <MdLocationOn className="text-cyan-400" size={24} />
          <p>Thub AI</p>
        </motion.div>

        <motion.div variants={itemVariants} className="flex items-center justify-center md:justify-start gap-2">
          <MdEmail className="text-cyan-400" size={24} />
          <p>info@thub.ai</p>
        </motion.div>

        <motion.div variants={itemVariants} className="flex items-center justify-center md:justify-start gap-2">
          <MdPhone className="text-cyan-400" size={24} />
          <a href="tel:+18668982181" className="hover:underline">
            +1-866-898-2181
          </a>
        </motion.div>
      </motion.div>

      {/* Back to Top */}
      <motion.div variants={itemVariants} className="flex justify-center my-6">
        <motion.button
          onClick={handleScrollTop}
          whileHover={{ y: -5, scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="bg-cyan-600 p-3 rounded-lg hover:bg-cyan-500 transition"
          aria-label="Back to top"
        >
          <FaArrowUp size={20} />
        </motion.button>
      </motion.div>

      {/* Bottom Section */}
      <motion.div
        variants={itemVariants}
        className="max-w-7xl mx-auto px-6 border-t border-cyan-800 py-4 text-sm flex flex-col md:flex-row justify-between items-center gap-3"
      >
        <div className="flex flex-col md:flex-row gap-3 md:gap-6">
          <a href="/terms-and-conditions" className="hover:underline">
            Terms of use
          </a>
          <a href="/privacy-policy" className="hover:underline">
            Privacy Policy
          </a>
        </div>
        <p>© 2025 All Rights Reserved</p>
      </motion.div>
    </motion.footer>
  );
}
