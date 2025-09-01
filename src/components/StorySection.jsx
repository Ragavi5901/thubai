import React from "react";
import { motion } from "framer-motion";

const StorySection = ({ data }) => {
  const { button, logo, paragraphs, quote } = data;

  // Variants for staggered text animation
  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.6 },
    }),
  };

  return (
    <section
      id="story"
      className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-12 items-center">
          {/* MOBILE: Button first */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:hidden w-full flex justify-center mb-8"
          >
            <div className="relative inline-flex items-center">
              <div
                className={`absolute w-48 h-16 rounded-lg blur-2xl opacity-60 ${button.glowColor}`}
              ></div>
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center bg-white rounded-lg shadow-md px-2 py-1 relative z-10"
              >
                <img
                  src={button.icon}
                  alt={button.label}
                  className="w-5 h-5 mr-2"
                />
                <span
                  className={`text-pink-500 font-rubik font-semibold ${button.fontSize}`}
                >
                  {button.label}
                </span>
              </motion.button>
            </div>
          </motion.div>

          {/* MOBILE: Logo second */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:hidden flex justify-center mb-8"
          >
            <motion.img
              src={logo.src}
              alt={logo.alt}
              className="max-w-full h-auto object-contain"
              style={{ maxHeight: "600px" }}
              whileHover={{ rotate: 2, scale: 1.03 }}
              transition={{ type: "spring", stiffness: 200 }}
            />
          </motion.div>

          {/* MOBILE: Content third */}
          <div className="lg:hidden px-2 max-w-xl mx-auto text-left">
            {paragraphs.slice(0, -1).map((para, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                variants={textVariants}
                viewport={{ once: true }}
              >
                <p className="text-base mb-6 leading-relaxed">{para}</p>

                {i === 1 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="relative w-full max-w-xl  bg-no-repeat bg-contain bg-center flex items-center justify-center mb-8"
                    style={{
                      backgroundImage: `url(${quote.bgImage})`,
                      padding: "1.5rem",
                    }}
                  >
                    <p
                      className="text-lg sm:text-sm font-semibold leading-snug text-start"
                      style={{ color: quote.color }}
                    >
                      {quote.text}
                    </p>
                  </motion.div>
                )}
              </motion.div>
            ))}

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-base font-semibold"
              style={{ color: "rgb(6,182,212)" }}
            >
              {paragraphs[paragraphs.length - 1]}
            </motion.p>
          </div>

          {/* DESKTOP LEFT SIDE: Button + content */}
          <div className="hidden lg:block max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative inline-flex items-center mb-3"
            >
              <div
                className={`absolute w-48 h-16 rounded-lg blur-2xl opacity-60 ${button.glowColor}`}
              ></div>
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center bg-white rounded-lg shadow-md px-2 py-1 relative z-10"
              >
                <img
                  src={button.icon}
                  alt={button.label}
                  className="w-5 h-5 mr-2"
                />
                <span
                  className={`text-pink-500 font-rubik font-semibold ${button.fontSize}`}
                >
                  {button.label}
                </span>
              </motion.button>
            </motion.div>

            {paragraphs.slice(0, -1).map((para, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                variants={textVariants}
                viewport={{ once: true }}
              >
                <p className="text-lg mb-4 leading-relaxed">{para}</p>

                {i === 1 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="relative w-full flex items-center justify-center mb-8"
                  >
                    <img
                      src={quote.bgImage}
                      alt="quote background"
                      className="w-3/5 md:w-3/5 mr-0 sm:w-3/5 mx-auto"
                    />
                    <p
                      className="absolute text-lg sm:text-sm md:text-l font-bold leading-snug text-start "
                      style={{ color: quote.color }}
                    >
                      {quote.text}
                    </p>
                  </motion.div>
                )}
              </motion.div>
            ))}

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-lg font-semibold"
              style={{ color: "rgb(6,182,212)" }}
            >
              {paragraphs[paragraphs.length - 1]}
            </motion.p>
          </div>

          {/* DESKTOP RIGHT SIDE: Logo */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="hidden lg:flex justify-center"
          >
            <motion.img
              src={logo.src}
              alt={logo.alt}
              className="max-w-full h-full object-contain"
              style={{ maxHeight: "500px" }}
              whileHover={{ rotate: 2, scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
