"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import {
  ArrowForward,
  CheckCircle,
  KeyboardArrowDown,
} from "@mui/icons-material";

export default function OperatorHeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isNavigating, setIsNavigating] = useState(false);
  const router = useRouter();
  const images = ["/assets/grp-trek1.jpg", "/assets/grp-trek2.jpg"];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const handleNavigate = () => {
    setIsNavigating(true);
    setTimeout(() => {
      router.push("/auth/signup?role=operator");
    }, 400);
  };

  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-28 sm:pt-24 sm:pb-24">
      {/* Auto-scrolling Background Images */}
      {images.map((image, index) => (
        <div
          key={image}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentImageIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${image})` }}
          />
        </div>
      ))}

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-[#2F6F4E]/30" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-block bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3 mb-6"
        >
          <span className="text-white font-semibold text-sm flex items-center gap-2">
            🏔️ Built for Trek Operators
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-tight"
        >
          Grow Your Trekking{" "}
          <span className="bg-gradient-to-r from-yellow-200 to-yellow-400 bg-clip-text text-transparent">
            Business
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg sm:text-xl text-gray-200 mb-8 max-w-3xl mx-auto px-1"
        >
          Join India's leading trekking platform. Reach thousands of adventure
          seekers, manage bookings effortlessly, and grow beyond Instagram and
          offline channels.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-12"
        >
          <motion.button
            onClick={handleNavigate}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group w-full sm:w-auto bg-gradient-to-r from-[#2F6F4E] to-[#1a4029] text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2"
          >
            <motion.span
              animate={
                isNavigating ? { opacity: 0, x: -20 } : { opacity: 1, x: 0 }
              }
              transition={{ duration: 0.3 }}
              className="inline-block"
            >
              Get Started Free
            </motion.span>
            <motion.div
              animate={
                isNavigating ? { opacity: 0, x: 20 } : { opacity: 1, x: 0 }
              }
              transition={{ duration: 0.3 }}
            >
              <ArrowForward className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.div>
          </motion.button>
          <button className="w-full sm:w-auto bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/20 transition-all duration-300">
            View Success Stories
          </button>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto mb-10"
        >
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">
            <div className="flex items-center justify-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-yellow-400" />
              <span className="text-white font-semibold">
                Verified Platform
              </span>
            </div>
            <p className="text-gray-300 text-sm">Trusted by 150+ operators</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
            <div className="flex items-center justify-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-yellow-400" />
              <span className="text-white font-semibold">Zero Commission</span>
            </div>
            <p className="text-gray-300 text-sm">Keep 100% of your earnings</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
            <div className="flex items-center justify-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-yellow-400" />
              <span className="text-white font-semibold">24/7 Support</span>
            </div>
            <p className="text-gray-300 text-sm">Always here to help you</p>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="absolute bottom-10 sm:bottom-8 left-1/2 transform -translate-x-1/2"
      >
        {/* Mobile scroll indicator */}
        <div className="flex flex-col items-center gap-2 sm:hidden">
          <span className="text-white text-sm font-medium">
            Scroll to explore
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.4, repeat: Infinity }}
            className="w-6 h-6 rounded-full border border-white/40 bg-white/10 backdrop-blur-sm flex items-center justify-center"
          >
            <KeyboardArrowDown className="text-white" />
          </motion.div>
        </div>

        {/* Desktop scroll indicator */}
        <div className="hidden sm:flex flex-col items-center gap-2">
          <span className="text-white text-sm font-medium">
            Scroll to explore
          </span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/50 rounded-full p-1"
          >
            <div className="w-1 h-3 bg-white rounded-full mx-auto" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
