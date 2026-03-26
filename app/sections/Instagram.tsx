"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Camera } from "lucide-react";

const instagramPosts = [
  { id: 1, likes: 234 },
  { id: 2, likes: 189 },
  { id: 3, likes: 312 },
  { id: 4, likes: 156 },
  { id: 5, likes: 278 },
  { id: 6, likes: 201 },
];

export default function Instagram() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full glass">
            <Camera className="w-5 h-5 text-[#ff6b9d]" />
            <span className="text-sm text-gray-300">@themanmeshi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Follow Us on <span className="gradient-text">Instagram</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-8">
            Get inspired by our latest creations and behind-the-scenes moments. Join our community of gift lovers!
          </p>
          <motion.a
            href="https://instagram.com/themanmeshi"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[#ff6b9d] to-[#d4af37] text-white font-medium rounded-full hover:shadow-lg hover:shadow-[#ff6b9d]/30 transition-all duration-300"
          >
            <Camera className="w-5 h-5" />
            Follow Us
            <ExternalLink className="w-4 h-4" />
          </motion.a>
        </motion.div>

        {/* Instagram Feed - Horizontal Scroll */}
        <div className="relative">
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
            {instagramPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex-shrink-0 w-64 snap-start"
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer"
                >
                  {/* Placeholder Image */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#1a0a2e] to-[#2a1a3e] flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-white/5 flex items-center justify-center">
                        <Camera className="w-8 h-8 text-white/60" />
                      </div>
                      <p className="text-xs text-gray-500">Instagram Post</p>
                    </div>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center">
                      <Camera className="w-8 h-8 text-white mx-auto mb-2" />
                      <p className="text-white text-sm font-medium">{post.likes} likes</p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Gradient Overlays for Scroll Indication */}
          <div className="absolute left-0 top-0 bottom-4 w-16 bg-gradient-to-r from-[#0a0a0a] to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-4 w-16 bg-gradient-to-l from-[#0a0a0a] to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  );
}
