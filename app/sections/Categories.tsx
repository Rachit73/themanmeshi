"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Frame, Package, ImageIcon, Flower2, CreditCard } from "lucide-react";

interface CategoriesProps {
  onCategoryClick: (category: string) => void;
}

const categories = [
  {
    name: "Resin Frames",
    description: "Preserve memories in crystal clear resin",
    icon: Frame,
    gradient: "from-pink-500/20 to-purple-500/20",
  },
  {
    name: "Hampers",
    description: "Curated gift collections for every occasion",
    icon: Package,
    gradient: "from-amber-500/20 to-orange-500/20",
  },
  {
    name: "Polaroids",
    description: "Vintage style instant photo keepsakes",
    icon: ImageIcon,
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
  {
    name: "Bouquets",
    description: "Everlasting floral arrangements",
    icon: Flower2,
    gradient: "from-rose-500/20 to-pink-500/20",
  },
  {
    name: "Wallet Cards",
    description: "Personalised cards they can carry everywhere",
    icon: CreditCard,
    gradient: "from-emerald-500/20 to-teal-500/20",
  },
];

export default function Categories({ onCategoryClick }: CategoriesProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="categories" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#ff6b9d] text-sm font-medium uppercase tracking-widest">
            What We Offer
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6">
            Our <span className="gradient-text">Categories</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Discover our range of handcrafted personalised gifts, each designed to make your special moments unforgettable.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.03, y: -5 }}
              onClick={() => onCategoryClick(category.name)}
              className="group relative cursor-pointer"
            >
              <div className="relative p-6 rounded-2xl glass overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-[#ff6b9d]/20 h-full">
                {/* Gradient Background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                {/* Glow Effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#ff6b9d]/10 to-[#d4af37]/10 blur-xl" />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#ff6b9d]/20 to-[#d4af37]/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <category.icon className="w-7 h-7 text-[#ff6b9d]" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-[#ff6b9d] transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-gray-400">
                    {category.description}
                  </p>
                </div>

                {/* Border Glow */}
                <div className="absolute inset-0 rounded-2xl border border-white/5 group-hover:border-[#ff6b9d]/30 transition-colors duration-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
