import React from "react";
import clsx from "clsx";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const PatientJourneyDesktop = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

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
        {
          icon: "/image/stethoscope.png",
          label: "Clinical Encounter",
          span: true,
        },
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

  // Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  const fadeScale = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
  };

  return (
    <section ref={ref} className="bg-white block ">

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border p-5 rounded-lg shadow-md mt-8">
        {/* Logo Badge */}
        <motion.div
          className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white px-4"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
        >
          <img
            src="/image/Thub_Logo-Final.png"
            alt="Thub AI Logo"
            className="h-12 w-auto"
          />
        </motion.div>

        <div className="relative flex flex-col lg:flex-row items-center justify-center gap-8">

          {/* Left: Patient Interaction */}
          {/* Left: Patient Interaction */}
<motion.div
  className="flex flex-col items-center text-center w-36 shrink-0 z-10"
  whileHover={{ scale: 1.08 }}
  transition={{ type: "spring", stiffness: 150, damping: 12 }}
>
  <motion.img
    src="/image/Ellipse.png"
    alt="Patient Interaction"
    className="w-26 h-26 rounded-full mt-5"
    whileHover={{ scale: 1.1, rotate: 5, y: -5 }}
    transition={{ type: "spring", stiffness: 140, damping: 12 }}
  />
  <p className="font-semibold text-gray-800 mt-2">Patient Interaction</p>
</motion.div>

          {/* Middle Sections */}
          <div className="relative flex flex-row justify-between gap-6 w-full z-10 group">
            <img
              src="/image/arrow.png"
              alt="Arrow"
              className="absolute top-37 left-0 w-full scale-x-110 -translate-y-1/2 z-1 group-hover:-z-2 pointer-events-none"
            />

            {sections.map((section, index) => (
              <motion.div
                key={index}
                className={clsx(
                  "relative border-2 border-dashed rounded-lg px-4 py-6 text-center shadow-sm bg-white w-55 h-[280px]",
                  section.borderColor
                )}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                variants={fadeScale}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                whileHover={{ scale: 1.05 }}
              >
                {/* Grid layout */}
                <div className="grid grid-rows-[1fr_auto_1fr] h-full">
                  {/* Top Icons */}
                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
                    {section.topItems.map((item, i) => (
                      <motion.div
                        key={i}
                        className="flex flex-col items-center relative"
                        initial={{ opacity: 0, y: -20 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                      >
                        <div
                          className={clsx(
                            "absolute -top-2 left-3 w-10 h-10 rounded-full opacity-50 z-0",
                            section.bgCircle
                          )}
                        ></div>
                        <img
                          src={item.icon}
                          alt={item.label}
                          className="w-10 h-10 z-10 mb-1 relative"
                        />
                        <span className="text-sm text-gray-800 text-center">
                          {item.label}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Center Button */}
                  <motion.div
                    className="relative top-2 flex justify-center items-center mb-4"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 }}
                  >
                    <div
                      className={clsx(
                        "absolute inset-0 rounded-full blur-2xl opacity-60 z-0 w-[140px] h-[50px]",
                        section.bgGlow
                      )}
                    ></div>
                    <button
                      className={clsx(
                        "relative bg-white shadow-md font-bold py-3 px-6 rounded-sm z-10",
                        section.buttonColor
                      )}
                    >
                      {section.title}
                    </button>
                  </motion.div>

                  {/* Bottom Icons */}
                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
                    {section.bottomItems.map((item, i) => (
                      <motion.div
                        key={i}
                        className={clsx(
                          "flex flex-col top-5 items-center relative",
                          item.span && "col-span-2"
                        )}
                        initial={{ opacity: 0, y: 20 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                      >
                        <div
                          className={clsx(
                            "absolute -top-2 w-10 h-10 rounded-full opacity-50 z-0",
                            item.span ? "left-1/2 -translate-x-[80%]" : "left-3",
                            section.bgCircle
                          )}
                        ></div>
                        <img
                          src={item.icon}
                          alt={item.label}
                          className="w-10 h-10 z-10 mb-1 relative"
                        />
                        <span className="text-sm text-gray-800 text-center">
                          {item.label}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: Friction Score */}
          <motion.div
  className="text-center w-36 shrink-0 z-10"
  whileHover={{ scale: 1.08 }}
  transition={{ type: "spring", stiffness: 150, damping: 12 }}
>
  <motion.img
  src="/image/Friction.png"
  alt="Friction Score"
  className="w-30 mx-auto mb-0"
  whileHover={{ y: -8, }}
  transition={{ type: "spring", stiffness: 120, damping: 12 }}
/>

</motion.div>
        </div>

        {/* Bottom Text */}
        <motion.p
          className="text-center text-cyan-400 font-medium mt-8 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          Thub analyzes every step of the patient journey to identify and
          eliminate friction—enhancing patient experience, improving operational
          efficiency, and accelerating revenue for health systems.
        </motion.p>
      </div>
    </section>
  );
};

export default PatientJourneyDesktop;
