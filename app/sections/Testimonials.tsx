"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Birthday Gift",
    image: "/images/testimonials/1.jpg",
    content: "The resin frame I ordered for my sister's birthday was absolutely stunning! The attention to detail and quality exceeded my expectations. She loved it so much!",
    rating: 5,
  },
  {
    id: 2,
    name: "Rahul Verma",
    role: "Anniversary Surprise",
    image: "/images/testimonials/2.jpg",
    content: "Ordered a custom hamper for our anniversary. The packaging, the products, everything was perfect. My wife was in tears of joy. Highly recommend The Manmeshi!",
    rating: 5,
  },
  {
    id: 3,
    name: "Ananya Patel",
    role: "Friendship Day",
    image: "/images/testimonials/3.jpg",
    content: "The polaroid set I got for my best friend was such a hit! The vintage aesthetic and personal touches made it so special. Will definitely order again!",
    rating: 5,
  },
  {
    id: 4,
    name: "Karan Malhotra",
    role: "Valentine's Day",
    image: "/images/testimonials/4.jpg",
    content: "The wallet card with our photo was the perfect Valentine's gift. My girlfriend carries it everywhere. Such a thoughtful and unique present!",
    rating: 5,
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  const next = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-8">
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
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6">
            What Our <span className="gradient-text">Customers Say</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Real stories from real customers who trusted us with their special moments.
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="relative h-[400px] sm:h-[350px] overflow-hidden">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.3 },
                }}
                className="absolute inset-0"
              >
                <div className="h-full glass rounded-3xl p-8 sm:p-12 flex flex-col items-center text-center">
                  {/* Quote Icon */}
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#ff6b9d]/20 to-[#d4af37]/20 flex items-center justify-center mb-6">
                    <Quote className="w-6 h-6 text-[#ff6b9d]" />
                  </div>

                  {/* Rating */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#d4af37] text-[#d4af37]" />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-lg sm:text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl">
                    &ldquo;{testimonials[currentIndex].content}&rdquo;
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#ff6b9d]/20 to-[#d4af37]/20 flex items-center justify-center">
                      <span className="text-2xl">👤</span>
                    </div>
                    <div className="text-left">
                      <h4 className="font-semibold text-white">
                        {testimonials[currentIndex].name}
                      </h4>
                      <p className="text-sm text-[#ff6b9d]">
                        {testimonials[currentIndex].role}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > currentIndex ? 1 : -1);
                    setCurrentIndex(index);
                  }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? "w-8 bg-gradient-to-r from-[#ff6b9d] to-[#d4af37]"
                      : "bg-white/30 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
