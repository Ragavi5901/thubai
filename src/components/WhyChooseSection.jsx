import React from "react";
import { BsArrowRight } from "react-icons/bs";
import { motion } from "framer-motion";

export default function WhyChooseThub({ onOpenDemo }) {
  const features = [
    {
      title: "The Patient Journey Is Fragmented",
      desc: "Interactions are spread across calls, check-ins, reviews, and more—causing blind spots and delays. Thub unifies these touchpoints into a single stream of actionable insights.",
    },
    {
      title: "Every Missed Interaction Hurts",
      desc: "Dropped calls, missed follow-ups, and billing errors lead to revenue loss and poor experiences. Thub detects these friction points in real time and helps resolve them before they escalate.",
    },
    {
      title: "Thub Turns Chaos Into Clarity",
      desc: "Manual reviews and disconnected data slows decision making. Thub automates transcription, scoring and insights—giving your team clarity, speed, and confidence to act.",
    },
  ];

  return (
    <section id="why-us" className=" py-16 pt-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col gap-1">
          {/* BUTTON with fade-in */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative inline-flex items-center justify-center md:justify-center md:mr-20 mb-0"
          >
            <div className="absolute w-48 h-16 bg-pink-300 rounded-lg blur-2xl opacity-60"></div>
            <button className="inline-flex items-center bg-white rounded-lg shadow-md px-2 py-1 relative z-10 hover:scale-105 transition-transform">
              <img
                src="/image/sun.png"
                alt="Thunder"
                className="w-5 h-5 items-center justify-center"
              />
              <span className="text-pink-500 pl-5 font-rubik font-semibold text-[28px]">
               Why Choose Thub 
              </span>
            </button>
          </motion.div>

          {/* GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* IMAGE with float animation */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative flex flex-col items-center order-2 md:order-1"
            >
              <motion.img
                src="/image/Group.png"
                alt="Patient"
                className="object-cover  h-[350px] "
                style={{ clipPath: "ellipse(50% 70% at 50% 50%)" }}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>

            {/* TEXT with stagger reveal */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0, x: 40 },
                visible: {
                  opacity: 1,
                  x: 0,
                  transition: { staggerChildren: 0.3 },
                },
              }}
              className="space-y-6 order-3 md:order-2"
            >
              {features.map((item, i) => (
                <motion.div
                  key={i}
                  variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                  className="flex items-start gap-4 group hover:translate-x-2 transition-transform"
                >
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm ring-1 ring-gray-100 flex-shrink-0 group-hover:scale-110 transition-transform">
                    <div className="w-3 h-3 rounded-full bg-gradient-to-tr from-blue-400 to-cyan-300" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1 group-hover:text-cyan-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* CTA Section with entrance + hover */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-1 bg-pink-100 rounded-2xl p-4 grid grid-cols-1 md:grid-cols-3 items-center gap-6"
        >
          <h2 className="text-[#F84D87] font-bold text-2xl text-center md:text-left">
            <span>Experience Thub Healthcare </span>
            <span className="block">AI In Action</span>
          </h2>

          <div className="flex justify-center">
            <motion.img
              src="/image/Schedule.png"
              alt="Doctor"
              className="w-30 h-30"
              whileHover={{ rotate: 5, scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}
            />
          </div>

          <div className="flex justify-center md:justify-end">
            <motion.button
            onClick={onOpenDemo}
              whileHover={{ scale: 1.05, backgroundColor: "#db376d" }}
              transition={{ duration: 0.2 }}
              className="flex items-center bg-[#F84D87] text-white font-medium px-6 py-3 rounded-lg shadow"
            >
              Schedule a Demo
              <BsArrowRight className="ml-2" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
