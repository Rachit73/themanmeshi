"use client";

import { useState, useEffect } from "react";
import Navigation from "./components/Navigation";
import Hero from "./sections/Hero";
import Categories from "./sections/Categories";
import Gallery from "./sections/Gallery";
import Occasions from "./sections/Occasions";
import Testimonials from "./sections/Testimonials";
import Instagram from "./sections/Instagram";
import CustomOrderModal from "./components/CustomOrderModal";
import AIChatbot from "./components/AIChatbot";
import WhatsAppButton from "./components/WhatsAppButton";
import SmoothScroll from "./components/SmoothScroll";
import { trackVisitor } from "./lib/analytics";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [preSelectedCategory, setPreSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    trackVisitor();
  }, []);

  const handleCustomOrderClick = () => {
    setPreSelectedCategory(null);
    setIsModalOpen(true);
  };

  const handleCategoryClick = (category: string) => {
    setPreSelectedCategory(category);
    setIsModalOpen(true);
  };

  return (
    <SmoothScroll>
    <main className="min-h-screen bg-[#0a0a0a] overflow-x-hidden">
      <Navigation onCustomOrderClick={handleCustomOrderClick} />
      <Hero onCustomOrderClick={handleCustomOrderClick} />
      <Categories onCategoryClick={handleCategoryClick} />
      <Gallery />
      <Occasions />
      <Testimonials />
      <Instagram />
      
      {/* Footer */}
      <footer className="py-12 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4">
            The <span className="gradient-text">Manmeshi</span>
          </h3>
          <p className="text-gray-400 mb-6 max-w-md mx-auto">
            Creating memories, one personalised gift at a time. Handcrafted with love for your special moments.
          </p>
          <div className="flex justify-center gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-[#ff6b9d] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#ff6b9d] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#ff6b9d] transition-colors">Contact Us</a>
          </div>
          <p className="text-gray-600 text-sm mt-8">
            © {new Date().getFullYear()} The Manmeshi. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Modals & Floating Buttons */}
      <CustomOrderModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        preSelectedCategory={preSelectedCategory}
      />
      <AIChatbot />
      <WhatsAppButton />
    </main>
    </SmoothScroll>
  );
}
