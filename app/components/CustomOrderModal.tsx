"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronRight, ChevronLeft, Check, Upload, Gift, Cake, Heart, Sparkles, Users } from "lucide-react";
import { trackFormSubmission } from "../lib/analytics";

interface CustomOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedCategory?: string | null;
}

const categories = [
  { name: "Resin Frame", icon: Gift },
  { name: "Hamper", icon: Gift },
  { name: "Polaroid", icon: Gift },
  { name: "Bouquet", icon: Gift },
  { name: "Wallet Card", icon: Gift },
];

const occasions = [
  { name: "Birthday", icon: Cake, emoji: "🎂" },
  { name: "Anniversary", icon: Heart, emoji: "💑" },
  { name: "Valentine", icon: Heart, emoji: "❤️" },
  { name: "Friendship", icon: Users, emoji: "🤝" },
];

export default function CustomOrderModal({ isOpen, onClose, preSelectedCategory }: CustomOrderModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    isSpecialOccasion: null as boolean | null,
    occasion: "",
    category: preSelectedCategory || "",
    request: "",
    image: null as File | null,
  });
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setFormData({
        name: "",
        contact: "",
        isSpecialOccasion: null,
        occasion: "",
        category: preSelectedCategory || "",
        request: "",
        image: null,
      });
      setShowSuccess(false);
    }
  }, [isOpen, preSelectedCategory]);

  const totalSteps = formData.isSpecialOccasion ? 5 : 4;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = () => {
    // Track form submission
    trackFormSubmission({
      name: formData.name,
      contact: formData.contact,
      occasion: formData.isSpecialOccasion ? formData.occasion : "None",
      category: formData.category,
      request: formData.request || "None",
    });

    setShowSuccess(true);
    
    // Open WhatsApp after a short delay
    setTimeout(() => {
      const message = `Hi, I want to customise a product 💝

Name: ${formData.name}
Contact: ${formData.contact}
${formData.isSpecialOccasion ? `Occasion: ${formData.occasion}` : "Occasion: None"}
Category: ${formData.category}
Request: ${formData.request || "None"}`;

      const encodedMessage = encodeURIComponent(message);
      window.open(`https://wa.me/919999999999?text=${encodedMessage}`, "_blank");
    }, 1500);
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.name.trim() && formData.contact.trim().length >= 10;
      case 2:
        return formData.isSpecialOccasion !== null;
      case 3:
        return formData.isSpecialOccasion ? formData.occasion !== "" : true;
      case 4:
        return formData.category !== "";
      case 5:
        return true;
      default:
        return false;
    }
  };

  const getStepTitle = () => {
    switch (step) {
      case 1:
        return "Your Details";
      case 2:
        return "Special Occasion?";
      case 3:
        return formData.isSpecialOccasion ? "Select Occasion" : "Select Category";
      case 4:
        return formData.isSpecialOccasion ? "Select Category" : "Special Request";
      case 5:
        return "Special Request";
      default:
        return "";
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg glass rounded-3xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#ff6b9d] to-[#d4af37] p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white">Customise Your Gift</h2>
                  <p className="text-white/80 text-sm mt-1">Step {step} of {totalSteps}: {getStepTitle()}</p>
                </div>
                <button
                  onClick={onClose}
                  className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              {/* Progress Bar */}
              <div className="mt-4 flex gap-2">
                {Array.from({ length: totalSteps }).map((_, i) => (
                  <div
                    key={i}
                    className={`flex-1 h-1 rounded-full transition-all duration-300 ${
                      i < step ? "bg-white" : "bg-white/30"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="p-6 max-h-[60vh] overflow-y-auto">
              {showSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#ff6b9d] to-[#d4af37] flex items-center justify-center">
                    <Check className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Request Received! 💖</h3>
                  <p className="text-gray-400 mb-4">
                    Your custom request has been received. We will contact you shortly on WhatsApp.
                  </p>
                  <p className="text-sm text-[#ff6b9d]">Opening WhatsApp...</p>
                </motion.div>
              ) : (
                <AnimatePresence mode="wait">
                  {/* Step 1: Name & Contact */}
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Your Name *</label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Enter your name"
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#ff6b9d]/50 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Contact Number *</label>
                        <input
                          type="tel"
                          value={formData.contact}
                          onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                          placeholder="Enter your WhatsApp number"
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#ff6b9d]/50 transition-colors"
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* Step 2: Special Occasion */}
                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <p className="text-gray-300 text-center mb-6">Is this gift for a special occasion?</p>
                      <div className="grid grid-cols-2 gap-4">
                        <button
                          onClick={() => setFormData({ ...formData, isSpecialOccasion: true })}
                          className={`p-6 rounded-xl border-2 transition-all duration-300 ${
                            formData.isSpecialOccasion === true
                              ? "border-[#ff6b9d] bg-[#ff6b9d]/10"
                              : "border-white/10 hover:border-white/30"
                          }`}
                        >
                          <Sparkles className="w-8 h-8 mx-auto mb-2 text-[#ff6b9d]" />
                          <span className="text-white font-medium">Yes</span>
                        </button>
                        <button
                          onClick={() => setFormData({ ...formData, isSpecialOccasion: false, occasion: "" })}
                          className={`p-6 rounded-xl border-2 transition-all duration-300 ${
                            formData.isSpecialOccasion === false
                              ? "border-[#ff6b9d] bg-[#ff6b9d]/10"
                              : "border-white/10 hover:border-white/30"
                          }`}
                        >
                          <Gift className="w-8 h-8 mx-auto mb-2 text-[#d4af37]" />
                          <span className="text-white font-medium">No</span>
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3: Select Occasion (if yes) OR Category (if no) */}
                  {step === 3 && (
                    <>
                      {formData.isSpecialOccasion === true ? (
                        <motion.div
                          key="step3-occasion"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          className="grid grid-cols-2 gap-4"
                        >
                          {occasions.map((occasion) => (
                            <button
                              key={occasion.name}
                              onClick={() => setFormData({ ...formData, occasion: occasion.name })}
                              className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                                formData.occasion === occasion.name
                                  ? "border-[#ff6b9d] bg-[#ff6b9d]/10"
                                  : "border-white/10 hover:border-white/30"
                              }`}
                            >
                              <span className="text-3xl mb-2 block">{occasion.emoji}</span>
                              <span className="text-white font-medium text-sm">{occasion.name}</span>
                            </button>
                          ))}
                        </motion.div>
                      ) : formData.isSpecialOccasion === false ? (
                        <motion.div
                          key="step3-category"
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          className="grid grid-cols-2 gap-4"
                        >
                          {categories.map((category) => (
                            <button
                              key={category.name}
                              onClick={() => setFormData({ ...formData, category: category.name })}
                              className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                                formData.category === category.name
                                  ? "border-[#ff6b9d] bg-[#ff6b9d]/10"
                                  : "border-white/10 hover:border-white/30"
                              }`}
                            >
                              <category.icon className="w-6 h-6 mx-auto mb-2 text-[#d4af37]" />
                              <span className="text-white font-medium text-sm">{category.name}</span>
                            </button>
                          ))}
                        </motion.div>
                      ) : null}
                    </>
                  )}

                  {/* Step 4: Select Category (if yes was selected in step 2) */}
                  {step === 4 && formData.isSpecialOccasion === true && (
                    <motion.div
                      key="step4-category"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="grid grid-cols-2 gap-4"
                    >
                      {categories.map((category) => (
                        <button
                          key={category.name}
                          onClick={() => setFormData({ ...formData, category: category.name })}
                          className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                            formData.category === category.name
                              ? "border-[#ff6b9d] bg-[#ff6b9d]/10"
                              : "border-white/10 hover:border-white/30"
                          }`}
                        >
                          <category.icon className="w-6 h-6 mx-auto mb-2 text-[#d4af37]" />
                          <span className="text-white font-medium text-sm">{category.name}</span>
                        </button>
                      ))}
                    </motion.div>
                  )}

                  {/* Step 4 (No occasion) OR Step 5 (Yes occasion): Special Request */}
                  {((step === 4 && formData.isSpecialOccasion === false) || (step === 5 && formData.isSpecialOccasion === true)) && (
                    <motion.div
                      key="step-request"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Special Request (Optional)
                        </label>
                        <textarea
                          value={formData.request}
                          onChange={(e) => setFormData({ ...formData, request: e.target.value })}
                          placeholder="Tell us about any specific requirements, colors, themes, or messages you'd like..."
                          rows={4}
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#ff6b9d]/50 transition-colors resize-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Upload Reference Image (Optional)
                        </label>
                        <div className="relative">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setFormData({ ...formData, image: e.target.files?.[0] || null })}
                            className="hidden"
                            id="image-upload"
                          />
                          <label
                            htmlFor="image-upload"
                            className="flex items-center justify-center gap-2 w-full px-4 py-3 border-2 border-dashed border-white/20 rounded-xl text-gray-400 hover:border-[#ff6b9d]/50 hover:text-white transition-colors cursor-pointer"
                          >
                            <Upload className="w-5 h-5" />
                            {formData.image ? formData.image.name : "Click to upload image"}
                          </label>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {!showSuccess && (
              <div className="p-6 border-t border-white/10 flex justify-between">
                <button
                  onClick={handleBack}
                  disabled={step === 1}
                  className={`px-6 py-2 rounded-full border border-white/20 text-white flex items-center gap-2 transition-all ${
                    step === 1 
                      ? "opacity-30 cursor-not-allowed" 
                      : "hover:bg-white/10 cursor-pointer"
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back
                </button>
                <button
                  onClick={handleNext}
                  disabled={!isStepValid()}
                  className={`px-6 py-2 rounded-full bg-gradient-to-r from-[#ff6b9d] to-[#d4af37] text-white flex items-center gap-2 transition-all ${
                    isStepValid()
                      ? "hover:shadow-lg hover:shadow-[#ff6b9d]/30 cursor-pointer hover:scale-105"
                      : "opacity-50 cursor-not-allowed"
                  }`}
                >
                  {step === totalSteps ? "Submit 💬" : "Next"}
                  {step !== totalSteps && <ChevronRight className="w-4 h-4" />}
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
