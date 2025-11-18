"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle } from "lucide-react";

interface HubSpotFormProps {
  formUrl: string;
  onFormSubmit?: () => void;
}

export default function HubSpotBookingForm({
  formUrl,
  onFormSubmit,
}: HubSpotFormProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showManualConfirm, setShowManualConfirm] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const formReadyTimer = useRef<NodeJS.Timeout | null>(null);

  const handleFormSuccess = useCallback(() => {
    setIsSubmitted(true);
    setShowManualConfirm(false);

    // Call the onFormSubmit callback
    if (onFormSubmit) {
      setTimeout(() => {
        onFormSubmit();
      }, 3000);
    }
  }, [onFormSubmit]);

  useEffect(() => {
    // Listen for messages from the iframe
    const handleMessage = (event: MessageEvent) => {
      console.log("📨 Received message:", {
        origin: event.origin,
        data: event.data,
      });

      // Check if message is from HubSpot
      if (
        event.origin.includes("hsforms.com") ||
        event.origin.includes("hubspot") ||
        event.origin.includes("share-eu1") ||
        event.origin.includes("2fow6y")
      ) {
        console.log("✅ Message from HubSpot:", event.data);

        // Handle different HubSpot events
        if (event.data.type === "hsFormCallback") {
          console.log("📋 HubSpot callback event:", event.data.eventName);

          if (event.data.eventName === "onFormSubmitted") {
            console.log("🎉 Form submitted successfully!");
            handleFormSuccess();
          }

          if (event.data.eventName === "onFormReady") {
            console.log("✅ Form is ready");
            // Show manual confirm button after form is ready and user has time to fill it
            formReadyTimer.current = setTimeout(() => {
              setShowManualConfirm(true);
            }, 5000); // Show after 5 seconds
          }
        }

        // Handle form submission (alternative event name)
        if (
          event.data.eventName === "onFormSubmit" ||
          event.data.type === "hsFormSubmit"
        ) {
          console.log("🎉 Form submit detected!");
          handleFormSuccess();
        }

        // HubSpot sometimes sends height updates
        if (event.data.type === "hsFormHeight" && iframeRef.current) {
          const height = event.data.height;
          if (height) {
            iframeRef.current.style.height = `${height}px`;
          }
        }
      }
    };

    window.addEventListener("message", handleMessage);

    return () => {
      window.removeEventListener("message", handleMessage);
      if (formReadyTimer.current) {
        clearTimeout(formReadyTimer.current);
      }
    };
  }, [handleFormSuccess]);

  const handleManualConfirm = () => {
    console.log("👆 Manual confirmation clicked");
    handleFormSuccess();
  };

  return (
    <div className="hubspot-form-wrapper relative">
      {/* Loading State */}
      <AnimatePresence>
        {isLoading && !isSubmitted && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900/80 backdrop-blur-sm rounded-lg z-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="w-12 h-12 border-4 border-gold-400/20 border-t-gold-400 rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-400 text-sm animate-pulse">
              Loading booking form...
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Message */}
      <AnimatePresence>
        {isSubmitted && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center bg-gray-900/95 backdrop-blur-sm rounded-lg z-30"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <div className="text-center p-8">
              <motion.div
                className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
              >
                <svg
                  className="w-8 h-8 text-green-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </motion.div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Thank You! 🎉
              </h3>
              <p className="text-gray-400 mb-4">
                Your booking request has been submitted successfully.
              </p>
              <p className="text-sm text-gray-500">
                We&apos;ll contact you shortly to confirm your appointment.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HubSpot Form iFrame */}
      <div className="relative min-h-[500px]">
        <iframe
          ref={iframeRef}
          src={formUrl}
          width="100%"
          height="650"
          frameBorder="0"
          className={`rounded-lg transition-opacity duration-300 ${
            isLoading ? "opacity-0" : "opacity-100"
          }`}
          onLoad={() => {
            console.log("✅ Form iframe loaded");
            setIsLoading(false);
          }}
          title="Booking Form"
          allow="payment"
        />
      </div>

      {/* Manual Confirmation Button - Shows after form is ready */}
      <AnimatePresence>
        {showManualConfirm && !isSubmitted && !isLoading && (
          <motion.div
            className="mt-4 bg-gold-500/10 border border-gold-400/30 rounded-lg p-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-gray-300 mb-3">
                  <strong>Submitted the form?</strong> If the button above
                  didn&apos;t work, click here to close this window:
                </p>
                <button
                  onClick={handleManualConfirm}
                  className="w-full px-4 py-2 bg-gold-500 hover:bg-gold-400 text-black font-semibold rounded-lg transition-all hover:scale-105 active:scale-95"
                >
                  ✓ I&apos;ve Submitted the Form
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .hubspot-form-wrapper iframe {
          border-radius: 0.5rem;
          background: transparent;
        }
      `}</style>
    </div>
  );
}
