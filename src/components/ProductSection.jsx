import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import PatientJourney from "./PatientJourney";

const ProductSection = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="product" ref={ref} className="bg-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-1">

          {/* Animated Button */}
            <motion.div
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative flex justify-center items-center mb-0"
          >
            {/* Pink glow behind the button */}
            <div className="absolute w-[180px] h-[48px] bg-pink-300 rounded-lg blur-2xl opacity-60"></div>

            {/* Button */}
           
                <button className="inline-flex items-center bg-white rounded-lg shadow-md px-2 py-1 relative z-10 hover:scale-105 transition-transform">
              <img src="/image/sun.png" alt="Sun" className="w-5 h-5 mr-2" />
              <span className="text-pink-500 font-rubik font-semibold text-[28px]">
                Our Product
              </span>
              </button>
            
          </motion.div>

          {/* Animated Heading */}
          <motion.h2
            className="text-2xl font-bold text-gray-900 mb-4 mt-0"
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={fadeUp}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            The Future Of Patient Interaction Is Frictionless.
          </motion.h2>

          {/* Animated PatientJourney */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <PatientJourney />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ProductSection;
