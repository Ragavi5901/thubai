import React from "react";
import clsx from "clsx";
import { motion } from "framer-motion";

const PatientJourneyMobile = () => {
  const sections = [
    {
      title: "PRE-VISIT",
      color: "pink",
      borderColor: "border-pink-500",
      buttonColor: "text-pink-500",
      bgCircle: "bg-pink-200",
      bgGlow: "bg-pink-300",
      topItems: [
        { icon: "/image/headset_mic.png", label: "Front Desk Calls" },
        { icon: "/image/toolbar.png", label: "Website" },
      ],
      bottomItems: [
        { icon: "/image/calendar_month.png", label: "Scheduling/Reg" },
        { icon: "/image/domain.png", label: "Walk-Ins" },
      ],
    },
    {
      title: "DURING-VISIT",
      color: "cyan",
      borderColor: "border-cyan-300",
      buttonColor: "text-cyan-400",
      bgCircle: "bg-cyan-100",
      bgGlow: "bg-cyan-300",
      topItems: [
        { icon: "/image/ballot.png", label: "Check-In" },
        { icon: "/image/device_thermostat.png", label: "Triage" },
      ],
      bottomItems: [
        { icon: "/image/stethoscope.png", label: "Clinical Encounter", span: true },
      ],
    },
    {
      title: "POST-VISIT",
      color: "blue",
      borderColor: "border-blue-300",
      buttonColor: "text-blue-500",
      bgCircle: "bg-blue-100",
      bgGlow: "bg-blue-800",
      topItems: [
        { icon: "/image/headphones.png", label: "Billing Services" },
        { icon: "/image/hotel_class.png", label: "Reviews & Feedback" },
      ],
      bottomItems: [
        { icon: "/image/share.png", label: "Social Media" },
        { icon: "/image/paid.png", label: "Collection Services" },
      ],
    },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.2 } 
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    },
  };

  return (
    <section className="bg-white block lg:hidden">
      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 border p-4 rounded-lg shadow-md mt-16">
        {/* Logo Badge */}
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white px-3">
          <img src="/image/Thub_Logo-Final.png" alt="Thub AI Logo" className="h-10 w-auto" />
        </div>

        <motion.div 
          className="relative flex flex-col justify-between gap-6 w-full z-10 group"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Patient Interaction */}
          <motion.div variants={itemVariants} className="flex flex-col items-center text-center mb-8 z-10">
            <img src="/image/Ellipse.png" alt="Patient Interaction" className="w-20 h-20 rounded-full mb-2" />
            <p className="font-semibold text-gray-800 text-base">Patient Interaction</p>
          </motion.div>

          {/* Vertical Arrow */}
          <motion.img
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            src="/image/downarrow.png"
            alt="Vertical Arrow"
            className="absolute top-28 pb-10 left-1/2 -translate-x-1/2 h-[85%] z-2 w-6 pointer-events-none"
          />

          {/* Sections */}
          {sections.map((section, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className={clsx(
                "relative border-2 border-dashed rounded-lg px-5 py-6 text-center shadow-sm bg-white w-full mb-10 z-10",
                section.borderColor
              )}
            >
              {/* Top Icons */}
              <div className="grid grid-cols-2 gap-4 text-gray-700 mb-5">
                {section.topItems.map((item, i) => (
                  <motion.div 
                    key={i} 
                    variants={itemVariants} 
                    className="flex flex-col items-center relative"
                    whileHover={{ scale: 1.1 }}
                  >
                    <div className={clsx("absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full opacity-50 z-0", section.bgCircle)} />
                    <img src={item.icon} alt={item.label} className="w-10 h-10 z-10 mb-1 relative" />
                    <span className="text-sm text-gray-800 text-center">{item.label}</span>
                  </motion.div>
                ))}
              </div>

              {/* Button */}
              <motion.div 
                variants={itemVariants} 
                className="relative flex justify-center items-center mb-6"
              >
                <div className={clsx("absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-36 h-12 rounded-full blur-2xl opacity-60 z-0", section.bgGlow)} />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className={clsx("relative bg-white shadow-md font-bold py-3 px-8 rounded-sm z-10 text-base", section.buttonColor)}
                >
                  {section.title}
                </motion.button>
              </motion.div>

              {/* Bottom Icons */}
              <div className="grid grid-cols-2 gap-4 text-gray-700">
                {section.bottomItems.map((item, i) => (
                  <motion.div 
                    key={i}
                    variants={itemVariants}
                    className={clsx("flex flex-col items-center relative", item.span && "col-span-2")}
                    whileHover={{ scale: 1.1 }}
                  >
                    <div className={clsx("absolute -top-2 w-10 h-10 rounded-full opacity-50 z-0", item.span ? "left-1/2 -translate-x-[80%]" : "left-1/2 -translate-x-1/2", section.bgCircle)} />
                    <img src={item.icon} alt={item.label} className="w-10 h-10 z-10 mb-1 relative" />
                    <span className="text-sm text-gray-800 text-center">{item.label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Friction Score */}
          <motion.div variants={itemVariants} className="text-center mt-6 z-10">
            <img src="/image/Friction.png" alt="Friction Score" className="w-24 mx-auto" />
          </motion.div>
        </motion.div>

        {/* Bottom Text */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-center text-cyan-400 font-medium mt-8 max-w-xl mx-auto text-sm px-2"
        >
          Thub analyzes every step of the patient journey to identify and eliminate friction—enhancing patient experience, improving operational efficiency, and accelerating revenue for health systems.
        </motion.p>
      </div>
    </section>
  );
};

export default PatientJourneyMobile;
