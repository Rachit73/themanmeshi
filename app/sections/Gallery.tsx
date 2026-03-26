"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X, ZoomIn, Frame, Package, ImageIcon, Flower2, CreditCard } from "lucide-react";

// Gallery items with icons and colors instead of external images
const galleryItems = [
  { 
    id: 1, 
    alt: "Crystal Resin Frame with Photo", 
    category: "Resin Frames", 
    height: "h-64",
    icon: Frame,
    bgColor: "from-purple-900/80 to-pink-900/80",
    iconColor: "text-pink-400"
  },
  { 
    id: 2, 
    alt: "Luxury Gift Hamper Box", 
    category: "Hampers", 
    height: "h-80",
    icon: Package,
    bgColor: "from-amber-900/80 to-orange-900/80",
    iconColor: "text-amber-400"
  },
  { 
    id: 3, 
    alt: "Vintage Polaroid Collection", 
    category: "Polaroids", 
    height: "h-56",
    icon: ImageIcon,
    bgColor: "from-blue-900/80 to-cyan-900/80",
    iconColor: "text-cyan-400"
  },
  { 
    id: 4, 
    alt: "Beautiful Flower Bouquet", 
    category: "Bouquets", 
    height: "h-72",
    icon: Flower2,
    bgColor: "from-rose-900/80 to-pink-900/80",
    iconColor: "text-rose-400"
  },
  { 
    id: 5, 
    alt: "Personalised Wallet Insert", 
    category: "Wallet Cards", 
    height: "h-60",
    icon: CreditCard,
    bgColor: "from-emerald-900/80 to-teal-900/80",
    iconColor: "text-emerald-400"
  },
  { 
    id: 6, 
    alt: "Ocean Theme Resin Art", 
    category: "Resin Frames", 
    height: "h-80",
    icon: Frame,
    bgColor: "from-indigo-900/80 to-blue-900/80",
    iconColor: "text-blue-400"
  },
  { 
    id: 7, 
    alt: "Premium Gift Box with Ribbon", 
    category: "Hampers", 
    height: "h-64",
    icon: Package,
    bgColor: "from-violet-900/80 to-purple-900/80",
    iconColor: "text-violet-400"
  },
  { 
    id: 8, 
    alt: "Memory Scrapbook with Photos", 
    category: "Polaroids", 
    height: "h-72",
    icon: ImageIcon,
    bgColor: "from-fuchsia-900/80 to-pink-900/80",
    iconColor: "text-fuchsia-400"
  },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<typeof galleryItems[0] | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="gallery" className="py-24 px-4 sm:px-6 lg:px-8">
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
            Our Work
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-6">
            Gallery <span className="gradient-text">Collection</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Browse through our portfolio of handcrafted personalised gifts that have brought smiles to countless faces.
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`break-inside-avoid ${item.height}`}
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedImage(item)}
                className="relative h-full rounded-xl overflow-hidden cursor-pointer group"
              >
                {/* Icon Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.bgColor} flex items-center justify-center`}>
                  <item.icon className={`w-20 h-20 ${item.iconColor} opacity-80`} />
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-xs text-[#ff6b9d] uppercase tracking-wider mb-1">
                    {item.category}
                  </span>
                  <h4 className="text-white font-medium">{item.alt}</h4>
                </div>

                {/* Zoom Icon */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ZoomIn className="w-5 h-5 text-white" />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>

              {/* Image Container */}
              <div className={`relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br ${selectedImage.bgColor} flex items-center justify-center`}>
                <selectedImage.icon className={`w-32 h-32 ${selectedImage.iconColor} opacity-80`} />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                  <h3 className="text-2xl font-semibold mb-1">{selectedImage.alt}</h3>
                  <p className="text-[#ff6b9d]">{selectedImage.category}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
