import React, { useState } from "react";
import { motion } from "framer-motion";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    email: "",
    message: "",
  });

  const handleInputChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section
      id="contactSection"
      className="flex items-center justify-center min-h-screen bg-white"
      style={{ backgroundImage: "url('/image/contactBG.png')", backgroundRepeat: "no-repeat", backgroundSize: "cover", }}
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
        className="relative w-full max-w-3xl rounded-lg border border-cyan-400 p-8"
        style={{
          backgroundImage: `
            linear-gradient(to bottom right, rgba(236, 254, 255, 0.9), rgba(239, 246, 255, 0.9)),
            url('/image/contactBG.png')
          `,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <motion.h2
          variants={itemVariants}
          className="text-3xl font-bold text-cyan-500 mb-8 text-center"
        >
          Contact Us
        </motion.h2>

        <motion.form onSubmit={handleSubmit} className="space-y-6">
          <motion.input
            variants={itemVariants}
            type="text"
            name="name"
            placeholder="Name*"
            value={formData.name}
            onChange={handleInputChange}
            className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
            required
          />

          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <motion.input
              variants={itemVariants}
              type="tel"
              name="contact"
              placeholder="Contact Number*"
              value={formData.contact}
              onChange={handleInputChange}
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
              required
            />
            <motion.input
              variants={itemVariants}
              type="email"
              name="email"
              placeholder="Email address*"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
              required
            />
          </motion.div>

          <motion.textarea
            variants={itemVariants}
            name="message"
            placeholder="Your Message..."
            value={formData.message}
            onChange={handleInputChange}
            rows={4}
            className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
          ></motion.textarea>

          <motion.div variants={itemVariants} className="text-left">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="bg-cyan-500 font-semibold text-white px-6 py-2 rounded-lg hover:bg-cyan-600 transition-colors"
            >
              Submit
            </motion.button>
          </motion.div>
        </motion.form>
      </motion.div>
    </section>
  );
};

export default ContactSection;
