import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProductSection from './components/ProductSection';
import BenefitsSection from './components/BenefitsSection';
import CapabilitiesSection from './components/CapabilitiesSection';
import WhyChooseSection from './components/WhyChooseSection';
import StorySection from './components/StorySection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsAndConditions from './components/TermsAndConditions';

// Import modal
import ScheduleDemoModal from './components/ScheduleDemoModal';

import './App.css';
import './components/highlight.css'; 

const storyData = {
  button: {
    icon: "/image/sun.png",
    label: "Our Story",
    glowColor: "bg-pink-300",
    fontSize: "text-[28px]",
  },
  logo: {
    src: "/image/logo.png",
    alt: "Logo",
    maxHeightDesktop: 400,
    maxHeightMobile: 250,
  },
  paragraphs: [
    "At Thub, we believe every patient interaction is a chance to build trust, deliver clarity, and recover value. But in today’s fragmented healthcare landscape, conversations are scattered—across phone calls, walk-ins, chat, reviews, and billing. Critical signals get lost. Revenue slips through the cracks. Patient experience suffers.",
    "We started Thub with a simple but powerful vision:",
    "Rooted in healthcare and powered by intelligent automation, Thub is built to decode the noise, surface friction, and empower teams to act—across the entire patient journey, from pre-visit to post-visit.",
    "Let's reimagine frictionless healthcare—one conversation at a time.",
  ],
  quote: {
    text: "To turn every interaction into insight, and every insight into a solution.",
    color: "#F84D87",
    bgImage: "/image/quote.png",
  }
};

const App = () => {
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [highlightedMenu, setHighlightedMenu] = useState(null);

  const highlightSections = () => {
    const sections = ["product", "benefits", "capabilities", "why-us", "story"];
    sections.forEach((id, idx) => {
      setTimeout(() => setHighlightedMenu(id), idx * 500);  // highlight one by one
      setTimeout(() => setHighlightedMenu(null), idx * 500 + 400); // remove highlight
    });
  };
  return (
    <Router>
      <div className="bg-white">
        <Routes>
          <Route
            path="/"
            element={
              <>
              <Header 
                  onOpenDemo={() => setIsDemoOpen(true)} 
                  highlightedMenu={highlightedMenu} 
                />
                <HeroSection 
                  onOpenDemo={() => setIsDemoOpen(true)} 
                  onHighlightSections={highlightSections} 
                />
                <ProductSection />
                <BenefitsSection />
                <CapabilitiesSection />
                <WhyChooseSection onOpenDemo={() => setIsDemoOpen(true)} />
                <StorySection data={storyData} />
                <ContactSection />
                <Footer />
                <ScheduleDemoModal
                  isOpen={isDemoOpen}
                  onClose={() => setIsDemoOpen(false)}
                />
              </>
            }
          />

          <Route
            path="/privacy-policy"
            element={
              <>
                <Header onOpenDemo={() => setIsDemoOpen(true)} onHighlightSections={highlightSections} />
                <PrivacyPolicy />
                <Footer />
                <ScheduleDemoModal
                  isOpen={isDemoOpen}
                  onClose={() => setIsDemoOpen(false)}
                />
              </>
            }
          />

          <Route
            path="/terms-and-conditions"
            element={
              <>
                <Header onOpenDemo={() => setIsDemoOpen(true)} onHighlightSections={highlightSections} />
                <TermsAndConditions />
                <Footer />
                <ScheduleDemoModal
                  isOpen={isDemoOpen}
                  onClose={() => setIsDemoOpen(false)}
                />
              </>
            }
          />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
