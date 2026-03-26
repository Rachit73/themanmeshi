"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Cake, Heart, Sparkles, Users } from "lucide-react";

const occasions = [
  {
    name: "Birthday",
    icon: Cake,
    description: "Make their special day unforgettable with personalised birthday gifts that capture precious memories and celebrate another year of life.",
    features: ["Custom age resin frames", "Birthday hampers", "Personalised cards"],
    color: "from-pink-500 to-rose-500",
    bgColor: "from-pink-900/60 to-rose-900/60",
  },
  {
    name: "Anniversary",
    icon: Heart,
    description: "Celebrate your love story with romantic, customised gifts that commemorate your journey together and the years to come.",
    features: ["Couple resin frames", "Memory hampers", "Love-themed bouquets"],
    color: "from-red-500 to-pink-500",
    bgColor: "from-red-900/60 to-pink-900/60",
  },
  {
    name: "Valentine",
    icon: Sparkles,
    description: "Express your love with heartfelt, handcrafted gifts that speak the language of romance and devotion.",
    features: ["Heart-shaped resin art", "Romantic hampers", "Love polaroids"],
    color: "from-rose-400 to-red-500",
    bgColor: "from-rose-900/60 to-red-900/60",
  },
  {
    name: "Friendship",
    icon: Users,
    description: "Honor your bond with thoughtful gifts that celebrate the friendship that makes life brighter and more meaningful.",
    features: ["Best friend frames", "Friendship hampers", "Matching keepsakes"],
    color: "from-amber-400 to-orange-500",
    bgColor: "from-amber-900/60 to-orange-900/60",
  },
];

export default function Occasions() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="occasions" className="py-24 px-4 sm:px-6 lg:px-8">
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
            Perfect For
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6">
            Every <span className="gradient-text">Occasion</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            From birthdays to anniversaries, we create personalised gifts that make every celebration extraordinary.
          </p>
        </motion.div>

        {/* Occasions Grid */}
        <div className="space-y-16">
          {occasions.map((occasion, index) => (
            <motion.div
              key={occasion.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`flex flex-col ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } items-center gap-8 lg:gap-16`}
            >
              {/* Image Side */}
              <div className="w-full lg:w-1/2">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className={`relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br ${occasion.bgColor} flex items-center justify-center`}
                >
                  <occasion.icon className="w-24 h-24 text-white/80" />
                  <div className={`absolute inset-0 bg-gradient-to-br ${occasion.color} opacity-20`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <occasion.icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-white font-medium">{occasion.name} Collection</span>
                    </div>
                  </div>
                  <div className="absolute inset-0 border border-white/10 rounded-2xl" />
                </motion.div>
              </div>

              {/* Content Side */}
              <div className="w-full lg:w-1/2">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${occasion.color} flex items-center justify-center`}>
                    <occasion.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold">{occasion.name}</h3>
                </div>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {occasion.description}
                </p>
                <ul className="space-y-3">
                  {occasion.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-300">
                      <div className="w-2 h-2 rounded-full bg-[#ff6b9d]" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
