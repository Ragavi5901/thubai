import React, { useState, useEffect, useRef } from "react";

const slides = [
  {
    title: "Increase Revenue",
    text: "Increase patient in-take, reduce denials and accelerate revenue growth.",
    image: "/image/IncreaseRevenue.png",
  },
  {
    image: "/image/ContestedAccounts.png",
    title: "Reduce Contested Accounts",
    text: "Identify and resolve disputes early to reduce contested accounts, accelerate cash flow, and protect revenue integrity.",
  },
  {
    image: "/image/HighRiskAccounts.png",
    title: "Identify High Risk Account",
    text: "Use real-time data to flag high risk accounts before it turns into a contested account.",
  },
  {
    image: "/image/IncreasePatientIntake.png",
    title: "Increase patient intake",
    text: "Engage across channels to onboard more patients and reduce missed opportunities.",
  },
  {
    image: "/image/Retention.png",
    title: "Increase Patient Retention",
    text: "Deliver timely follow-ups and care continuity to improve long-term loyalty.",
  },
];

export default function Slider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const autoplayRef = useRef(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    startAutoplay();
    return stopAutoplay;
  }, []);

  function startAutoplay() {
    stopAutoplay();
    autoplayRef.current = setInterval(() => {
      if (!pausedRef.current) {
        setActiveIndex((prev) => (prev + 1) % slides.length);
      }
    }, 5000);
  }

  function stopAutoplay() {
    if (autoplayRef.current) clearInterval(autoplayRef.current);
  }

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="w-full relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative h-[60vw] sm:h-[400px]">
        {slides.map((slide, i) => {
          const offset = (i - activeIndex + slides.length) % slides.length;
          const isActive = offset === 0;

          return (
            <div
              key={i}
              className="absolute top-0 transition-all duration-700 ease-in-out cursor-pointer rounded-xl overflow-hidden shadow-lg"
              style={{
                left: isActive
                  ? "0%"
                  : window.innerWidth < 640
                  ? "100%"
                  : `${40 + offset * 8}%`,
                width: window.innerWidth < 640 ? "100%" : isActive ? "70%" : "28%",
                height: "100%",
                zIndex: slides.length - offset,
                borderRadius: "12px",
                padding: "4px",
                background:
                  "linear-gradient(to bottom, rgba(255, 255, 255, 0.4), rgba(0, 180, 255, 0.9), rgba(0, 140, 255, 0.4))",
              }}
              onClick={() => setActiveIndex(i)}
            >
              <div
                className="h-full w-full bg-cover bg-center rounded-md relative"
                style={{
                  backgroundImage: `url(${slide.image})`,
                }}
              >
                {isActive && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/70 via-transparent to-transparent rounded-md pointer-events-none" />
                    <div className="absolute bottom-4 left-4 right-4 text-white text-left">
                      <h2 className="text-2xl font-bold drop-shadow-lg">
                        {slide.title}
                      </h2>
                      <p className="mt-1 text-sm sm:text-base drop-shadow-md">
                        {slide.text}
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })}

        {/* Prev Button */}
        <button
          onClick={prevSlide}
          className="absolute left-2 top-1/2 z-50 -translate-y-1/2 text-blue-600 p-2 shadow-lg"
        >
          ◀
        </button>

        {/* Next Button */}
        <button
          onClick={nextSlide}
          className="absolute right-2 top-1/2 z-50 -translate-y-1/2  text-blue-600 p-2 shadow-lg"
        >
          ▶
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="flex justify-center mt-4 space-x-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIndex(idx)}
            className={`w-2 h-2 rounded-full transition-all ${
              idx === activeIndex ? "bg-blue-500 scale-110" : "bg-gray-400"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
