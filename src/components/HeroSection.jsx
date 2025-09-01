const HeroSection = ({ onOpenDemo, onHighlightSections }) => {
  return (
    <section id="hero" className="relative pt-4">
      {/* Desktop background */}
      <div
        className="hidden lg:block absolute top-60 bottom-0 left-0 w-full h-[500px] bg-no-repeat bg-bottom bg-cover z-0"
        style={{ backgroundImage: "url('/image/hero_bg.png')" }}
      />

      {/* Mobile background */}
      <div
        className="block lg:hidden absolute top-70 left-0 w-full h-full bg-no-repeat bg-center bg-contain z-0"
        style={{ backgroundImage: "url('/image/hero_bg.png')" }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-20">
        <div className="flex flex-col lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center">
          {/* Text content */}
          <div className="text-center lg:text-left mb-10 lg:mb-0">
            <h1 className="text-2xl sm:text-2xl font-bold text-gray-900 leading-tight mb-6">
              <span className="block">
                Eliminate Friction In Patient Interactions
              </span>
              <span className="block">Accelerate Revenue</span>
            </h1>

            <p className="text-base sm:text-lg text-gray-600 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Thub uses Agentic AI to streamline patient interactions across pre
              visit, during visit, and post visit touchpoints reducing delays,
              improving experience, and accelerating revenue growth.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={onOpenDemo}
                className="bg-[#F84D87] text-white px-6 py-3 rounded-lg hover:bg-pink-600 transition-colors font-semibold shadow-md"
              >
                Schedule a Demo →
              </button>

              {/* Updated Explore Features Button */}
             <button 
  onClick={onHighlightSections} 
  className="border-2 border-[#00CFFF] text-[#00CFFF] px-6 py-3 rounded-xl bg-cyan-50 transition-colors font-semibold shadow-sm"
>
  Explore Features
</button>

            </div>
          </div>

          {/* Logo */}
          <div className="flex justify-center lg:justify-end">
            <img
              src="/image/Hero_logo.png"
              alt="Hero Illustration"
              className="w-[500px] sm:w-[280px] lg:w-[500px] h-auto object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
