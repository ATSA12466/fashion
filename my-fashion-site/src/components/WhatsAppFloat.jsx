// src/components/WhatsAppFloat.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaWhatsapp, 
  FaTimes, 
  FaChevronUp,
  FaComments,
  FaPhoneAlt 
} from "react-icons/fa";

export default function WhatsAppFloat({
  number = "233591940822",
  message = "Hello, I would like to make an inquiry about your fashion collection.",
  businessHours = "9:00 AM - 6:00 PM (GMT)",
  timezone = "GMT+0"
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isBusinessHours, setIsBusinessHours] = useState(true);

  // Check business hours (example logic)
  useEffect(() => {
    const checkBusinessHours = () => {
      const now = new Date();
      const hours = now.getHours();
      const isWeekday = now.getDay() >= 1 && now.getDay() <= 5;
      
      // Assuming business hours 9 AM - 6 PM GMT
      setIsBusinessHours(isWeekday && hours >= 9 && hours < 18);
    };

    checkBusinessHours();
    const interval = setInterval(checkBusinessHours, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  const handleWhatsAppClick = () => {
    // Analytics tracking (optional)
    console.log('WhatsApp clicked');
    // You can add Google Analytics or other tracking here
  };

  const quickMessages = [
    { text: "Book a consultation", message: "Hello, I'd like to book a consultation." },
    { text: "Request a quote", message: "Can I get a quote for custom designs?" },
    { text: "Check availability", message: "What's the current lead time for orders?" },
    { text: "Track my order", message: "I'd like to check the status of my order." }
  ];

  const contactMethods = [
    { 
      icon: <FaWhatsapp className="w-5 h-5" />, 
      label: "WhatsApp Chat", 
      description: "Instant reply during business hours",
      href: `https://wa.me/${number}?text=${encodeURIComponent(message)}`,
      color: "bg-[#25D366] hover:bg-[#1DA851]",
      isActive: true
    },
    { 
      icon: <FaPhoneAlt className="w-5 h-5" />, 
      label: "Call Us", 
      description: "Speak directly with our team",
      href: `tel:${number}`,
      color: "bg-purple-600 hover:bg-purple-700",
      isActive: true
    }
  ];

  return (
    <>
      {/* Main WhatsApp Float Button */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed right-6 bottom-6 z-50"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Quick Message Menu */}
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute bottom-20 right-0 mb-4 w-80 bg-white rounded-2xl shadow-2xl overflow-hidden"
                >
                  {/* Header */}
                  <div className="p-4 bg-gradient-to-r from-green-500 to-green-600 text-white">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-white/20 rounded-full">
                          <FaComments className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-bold text-lg">Quick Chat</h3>
                          <p className="text-sm opacity-90">We're here to help!</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setIsOpen(false)}
                        className="p-2 hover:bg-white/20 rounded-full transition"
                        aria-label="Close menu"
                      >
                        <FaTimes className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Status Indicator */}
                  <div className={`p-3 ${isBusinessHours ? 'bg-green-50' : 'bg-amber-50'}`}>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${isBusinessHours ? 'bg-green-500' : 'bg-amber-500'}`} />
                      <span className="text-sm font-medium">
                        {isBusinessHours ? 'Online now • Replies within minutes' : 'Offline • We\'ll reply when we\'re back'}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mt-1">
                      Hours: {businessHours} ({timezone})
                    </p>
                  </div>

                  {/* Quick Message Buttons */}
                  <div className="p-4 border-b">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">
                      Quick messages
                    </h4>
                    <div className="space-y-2">
                      {quickMessages.map((item, idx) => (
                        <a
                          key={idx}
                          href={`https://wa.me/${number}?text=${encodeURIComponent(item.message)}`}
                          target="_blank"
                          rel="noreferrer"
                          onClick={handleWhatsAppClick}
                          className="block p-3 text-left bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors group"
                        >
                          <div className="font-medium text-gray-800">{item.text}</div>
                          <div className="text-xs text-gray-500 mt-1 group-hover:text-gray-700">
                            Tap to send
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Contact Methods */}
                  <div className="p-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">
                      Contact options
                    </h4>
                    <div className="space-y-3">
                      {contactMethods.map((method, idx) => (
                        <a
                          key={idx}
                          href={method.href}
                          target="_blank"
                          rel="noreferrer"
                          onClick={handleWhatsAppClick}
                          className={`flex items-center gap-4 p-3 text-white rounded-lg transition-all hover:shadow-lg ${method.color}`}
                        >
                          <div className="p-2 bg-white/20 rounded-full">
                            {method.icon}
                          </div>
                          <div className="flex-1">
                            <div className="font-semibold">{method.label}</div>
                            <div className="text-sm opacity-90">{method.description}</div>
                          </div>
                          <FaChevronUp className="w-4 h-4 rotate-45 opacity-80" />
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Custom Message */}
                  <div className="p-4 bg-gray-50">
                    <p className="text-sm text-gray-600 mb-2">
                      Or send us a custom message:
                    </p>
                    <a
                      href={`https://wa.me/${number}`}
                      target="_blank"
                      rel="noreferrer"
                      onClick={handleWhatsAppClick}
                      className="inline-flex items-center justify-center w-full py-2.5 border-2 border-green-500 text-green-600 hover:bg-green-50 font-medium rounded-lg transition-colors"
                    >
                      Open WhatsApp
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Main Button */}
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              animate={isHovered ? { scale: 1.1 } : { scale: 1 }}
              whileTap={{ scale: 0.95 }}
              className={`
                relative flex items-center justify-center
                ${isBusinessHours 
                  ? 'bg-[#25D366] hover:bg-[#1DA851]' 
                  : 'bg-gray-500 hover:bg-gray-600'
                }
                text-white
                ${isOpen ? 'w-14 h-14' : 'w-14 h-14 sm:w-auto sm:h-auto sm:px-5 sm:py-3'}
                rounded-full
                shadow-2xl
                transition-all
                duration-300
                group
                overflow-hidden
              `}
              aria-label={isOpen ? "Close chat menu" : "Open chat menu"}
            >
              {/* Glow effect */}
              <motion.span
                className="absolute inset-0 rounded-full"
                animate={{
                  boxShadow: isBusinessHours 
                    ? ['0 0 0 0 rgba(37, 211, 102, 0.7)', '0 0 0 20px rgba(37, 211, 102, 0)']
                    : 'none'
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              />

              {/* Notification badge */}
              {!isBusinessHours && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-amber-500 rounded-full border-2 border-white" />
              )}

              {/* Icon */}
              <div className="relative z-10">
                {isOpen ? (
                  <FaTimes className="w-6 h-6" />
                ) : (
                  <FaWhatsapp className="w-6 h-6 sm:w-5 sm:h-5" />
                )}
              </div>

              {/* Label (shown on hover/desktop when menu is closed) */}
              {!isOpen && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={isHovered ? { opacity: 1, width: 'auto' } : { opacity: 0, width: 0 }}
                  className="hidden sm:block overflow-hidden whitespace-nowrap ml-2 font-semibold text-sm"
                >
                  {isBusinessHours ? 'Chat with us' : 'Leave a message'}
                </motion.span>
              )}

              {/* Hover shimmer effect */}
              <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-20 bg-white transition-opacity duration-300" />
            </motion.button>

            {/* Close button when menu is open */}
            {isOpen && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={() => setIsVisible(false)}
                className="absolute -top-2 -right-2 w-6 h-6 bg-gray-800 text-white rounded-full flex items-center justify-center text-xs hover:bg-gray-900 transition-colors shadow-lg"
                aria-label="Hide chat button"
              >
                ×
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Show hidden button (optional) */}
      {!isVisible && (
        <button
          onClick={() => setIsVisible(true)}
          className="fixed right-6 bottom-6 z-50 p-3 bg-gray-800 text-white rounded-full shadow-lg hover:bg-gray-900 transition-colors"
          aria-label="Show chat button"
        >
          <FaWhatsapp className="w-5 h-5" />
        </button>
      )}
    </>
  );
}