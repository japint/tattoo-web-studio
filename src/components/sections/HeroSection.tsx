"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { X, Calendar } from "lucide-react";
import HubSpotBookingForm from "@/components/forms/HubSpotBookingForm";

export default function HeroSection() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  // Smooth scroll to section
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const handleBookAppointment = () => setIsBookingModalOpen(true);
  const handleViewGallery = () => scrollToSection("gallery");
  const closeBookingModal = () => {
    setIsBookingModalOpen(false);
  };

  const handleFormSubmit = () => {
    // Show success message and close modal after 3 seconds
    setTimeout(() => {
      closeBookingModal();
    }, 3000);
  };

  // Add this temporarily to your HeroSection.tsx to debug
  useEffect(() => {
    console.log("Environment Variables:", {
      portalId: process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID,
      formId: process.env.NEXT_PUBLIC_HUBSPOT_FORM_ID,
      region: process.env.NEXT_PUBLIC_HUBSPOT_REGION,
    });
  }, []);

  return (
    <section
      id="home"
      className="scroll-snap-section relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Hero Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/img6.jpg"
          alt="Tattoo Studio Hero Background"
          fill
          className="object-cover"
          priority
          sizes="100vw"
          quality={85}
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDA..."
        />

        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          onError={(e) => (e.currentTarget.style.display = "none")}
        >
          <source src="/images/video3.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className="absolute inset-0 bg-black bg-opacity-60"></div>
      </div>

      <div className="absolute inset-0 bg-tattoo-pattern opacity-20"></div>

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <motion.h1
          className="text-5xl md:text-7xl font-display font-bold mb-6 text-shadow-lg"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
        >
          <span className="text-gradient animate-glow">INK REBELLION</span>
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto text-shadow"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
        >
          Premium Tattoo Studio • Custom Designs • Professional Artists
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
          <motion.button
            className="btn-primary group relative overflow-hidden"
            onClick={handleBookAppointment}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10 flex items-center justify-center space-x-2">
              <Calendar size={20} />
              <span>Book Appointment</span>
            </span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-gold-600 to-gold-400"
              initial={{ x: "-100%" }}
              whileHover={{ x: "0%" }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>

          <motion.button
            className="btn-secondary group relative overflow-hidden"
            onClick={handleViewGallery}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10 flex items-center justify-center space-x-2">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span>View Gallery</span>
            </span>
            <motion.div
              className="absolute inset-0 bg-white/10"
              initial={{ x: "-100%" }}
              whileHover={{ x: "0%" }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
        </motion.div>
      </div>

      {/* Booking Modal */}
      <AnimatePresence>
        {isBookingModalOpen && (
          <motion.div
            className="fixed inset-0 z-[200] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={closeBookingModal}
            />

            <motion.div
              className="relative bg-gray-900 rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gold-400/20"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            >
              <button
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-10"
                onClick={closeBookingModal}
                aria-label="Close modal"
              >
                <X size={24} />
              </button>

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Book Your <span className="text-gold-400">Appointment</span>
                </h3>
                <p className="text-gray-400">
                  Let&apos;s create something amazing together
                </p>
              </div>

              {/* HubSpot Form with shareable URL */}
              <HubSpotBookingForm
                formUrl="https://2fow6y.share-eu1.hsforms.com/2__BjSd3GQqyEimVik3_2NQ"
                onFormSubmit={handleFormSubmit}
              />

              <div className="mt-6 pt-6 border-t border-gray-700 text-center">
                <p className="text-gray-400 text-sm mb-2">
                  Or call us directly:
                </p>
                <a
                  href="tel:0954-048-9964"
                  className="text-gold-400 font-semibold hover:text-gold-300 transition-colors text-lg"
                >
                  0954-048-9964
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
