import clsx from "clsx";
import "../App.css";
import { motion } from "framer-motion";

const capabilities = [
  {
    icon: <img src="/image/graph_5.png" alt="Agentic Intelligence" className="w-10 h-8" />,
    icon1: <img src="/image/Vector.png" alt="Agentic Intelligence" className="w-3 h-3" />,
    title: "Agentic Intelligence",
    bgCircle: "bg-thubBlue",
    desc: "Orchestrating autonomous action across patient touch-points.",
  },
  {
    icon: <img src="/image/readiness_score.png" alt="Friction Analytics" className="w-10 h-10" />,
    icon1: <img src="/image/Vector.png" alt="Agentic Intelligence" className="w-3 h-3" />,
    title: "Friction Analytics",
    bgCircle: "bg-thubBlue",
    desc: "Turning micro-moments into measurable impact.",
  },
  {
    icon: <img src="/image/record_voice_over.png" alt="Patient Interaction Summary" className="w-10 h-10" />,
    icon1: <img src="/image/Vector.png" alt="Agentic Intelligence" className="w-3 h-3" />,
    title: "Patient Interaction Summary",
    bgCircle: "bg-thubBlue",
    desc: "Every patient interaction is summarized and analyzed.",
  },
  {
    icon: <img src="/image/analytics.png" alt="Enterprise-Grade Trust" className="w-10 h-10" />,
    icon1: <img src="/image/Vector.png" alt="Agentic Intelligence" className="w-3 h-3" />,
    title: "Enterprise-Grade Trust",
    bgCircle: "bg-thubBlue",
    desc: "Built for compliance, scale, and control.",
  },
  {
    icon: <img src="/image/butterfly.png" alt="Ask Thub AI" className="w-10 h-10" />,
    icon1: <img src="/image/Vector.png" alt="Agentic Intelligence" className="w-3 h-3" />,
    title: "Ask Thub AI",
    bgCircle: "bg-thubBlue",
    desc: "Your AI assistant for instant answers from patient interactions—summarized, searchable, and actionable.",
  },
];

export default function ThubAICapabilities() {
  return (
   <section id="capabilities" className="relative py-6 px-4">
  <div className="absolute top-10 right-0 w-full h-full bg-cyan-100 blur-3xl opacity-60 rounded-full"></div>

          <motion.div
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative flex justify-center items-center mb-0"
          >
  <div className="text-center mb-1 mt-15 relative">
    <div className="relative flex justify-center items-center">
      <div className="absolute w-48 h-16 bg-pink-300 rounded-lg blur-2xl opacity-60"></div>
      <button className="inline-flex items-center bg-white rounded-lg shadow-md px-2 py-1 relative z-10 hover:scale-105 transition-transform">
    <img src="/image/sun.png" alt="Sun" className="w-5 h-5 mr-2" />
        <span className="text-pink-500 font-rubik font-semibold text-[28px]">Thub Capabilities </span>
      </button>
    </div>
  </div>
</motion.div>
 <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-4 relative px-6">
  {/* Left Section - 7 cols */}
  <div className="col-span-1 md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 items-start">
    {capabilities.map((cap, index) => (
      <div
        key={index}
        className={clsx(
          "relative bg-white rounded-xl shadow-sm border border-blue-300 px-5 p-4 py-3 hover:shadow-md transition flex flex-col justify-start min-h-[140px]",
          index === 4 && "sm:col-span-2"
        )}
      >
        <div className="absolute top-3 right-3 z-10">{cap.icon1}</div>
        <div className={clsx("absolute top-3 left-3 w-10 h-10 rounded-full opacity-50 z-0", cap.bgCircle)}></div>
        <div className="relative z-10">{cap.icon}</div>
        <h3 className="font-semibold mt-2 mb-1 relative z-10">{cap.title}</h3>
        <p className="text-sm leading-snug relative z-10">{cap.desc}</p>
      </div>
    ))}
  </div>

  {/* Right Section - 5 cols */}
  <div className="col-span-1 md:col-span-5 relative flex justify-center items-center">
    <div className="relative w-48 sm:w-56 md:w-60 h-auto">
      <img src="image/Maskgroup.png" alt="Doctor" className="w-full h-full object-cover" />
      <div className="absolute -top-14 -left-30">
        <img src="image/chart.png" alt="Chart" className="w-full h-full object-cover" />
      </div>
    </div>
<div className="absolute bottom-1 left-[60%] -translate-x-1/2 md:bottom-12 md:left-[75%] md:-translate-x-1/2">
  <img 
    src="image/CapabilitiesSection.png" 
    alt="Chart" 
    className="max-w-full h-auto rounded-xl" 
  />
</div>


  </div>
</div>

</section>

  );
}
