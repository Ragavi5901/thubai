
import Slider from './Slider';
import { motion } from "framer-motion"

const BenefitsSection = () => {
  

  return (
    <section id="benefits" className="py-20 
">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
       

<div className="text-center mb-1 mt-2">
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
               Thub Healthcare Benefits
              </span>
              </button>
            
          </motion.div>
</div>

        <Slider />
        
      </div>
    </section>
  );
};

export default BenefitsSection