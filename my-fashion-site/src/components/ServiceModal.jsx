// src/components/ServiceModal.jsx
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, 
  Clock, 
  CheckCircle, 
  Calendar, 
  Star, 
  Users, 
  Award,
  ChevronRight,
  Phone,
  MessageCircle,
  ShoppingBag,
  ArrowRight,
  Sparkles,
  Tag,
  Shield,
  Heart,
  Share2,
  Download,
  Info,
  ChevronLeft,
  ChevronDown,
  ExternalLink
} from "lucide-react";

export default function ServiceModal({ service, close }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isFavorited, setIsFavorited] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [expandedSections, setExpandedSections] = useState([]);

  // Close on ESC key
  useEffect(() => {
    const handler = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [close]);

  // Reset state when service changes
  useEffect(() => {
    setCurrentStep(0);
    setIsFavorited(false);
    setShowShareMenu(false);
    setActiveTab("overview");
    setExpandedSections([]);
  }, [service]);

  if (!service) return null;

  const handleShare = async (method) => {
    const shareData = {
      title: service.title,
      text: service.shortDesc,
      url: window.location.href,
    };

    try {
      switch (method) {
        case "copy":
          await navigator.clipboard.writeText(window.location.href);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
          break;
        case "whatsapp":
          const message = `Check out this service: ${service.title} - ${window.location.href}`;
          window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank");
          break;
        case "email":
          window.open(`mailto:?subject=${service.title}&body=${window.location.href}`);
          break;
        default:
          await navigator.share(shareData);
      }
    } catch (err) {
      console.log("Share failed:", err);
    }
  };

  const toggleSection = (section) => {
    setExpandedSections(prev =>
      prev.includes(section)
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const handleBooking = () => {
    const message = `Hello, I'm interested in booking your "${service.title}" service. Can you provide more details and availability?`;
    const whatsappUrl = `https://wa.me/233591940822?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: Info },
    { id: "process", label: "Process", icon: ChevronRight },
    { id: "included", label: "Included", icon: CheckCircle },
    { id: "pricing", label: "Pricing", icon: Tag },
  ];

  const stats = [
    { icon: Users, label: "Clients Served", value: service.clients || "250+" },
    { icon: Star, label: "Client Rating", value: service.rating || "4.9/5" },
    { icon: Award, label: "Awards", value: service.awards || "12" },
    { icon: Clock, label: "Avg. Duration", value: service.duration || "4-6 weeks" },
  ];

  const shareMethods = [
    { icon: MessageCircle, label: "WhatsApp", action: () => handleShare("whatsapp") },
    { icon: Share2, label: "Share", action: () => handleShare("share") },
    { icon: Download, label: "Copy Link", action: () => handleShare("copy") },
  ];

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={close}
      >
        {/* Backdrop with blur */}
        <motion.div
          className="absolute inset-0 bg-black/70 backdrop-blur-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />

        {/* MODAL CONTAINER */}
        <motion.div
          className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 40 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* HEADER */}
          <div className="relative h-48 md:h-56 overflow-hidden">
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            
            {/* Header Actions */}
            <div className="absolute top-4 right-4 flex gap-2">
              <button
                onClick={() => setIsFavorited(!isFavorited)}
                className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors"
                aria-label={isFavorited ? "Remove from favorites" : "Add to favorites"}
              >
                <Heart className={`w-5 h-5 ${isFavorited ? 'fill-red-500 text-red-500' : 'text-white'}`} />
              </button>
              
              <div className="relative">
                <button
                  onClick={() => setShowShareMenu(!showShareMenu)}
                  className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors"
                  aria-label="Share service"
                >
                  <Share2 className="w-5 h-5 text-white" />
                </button>
                
                {/* Share Menu */}
                <AnimatePresence>
                  {showShareMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 top-12 w-48 bg-white rounded-lg shadow-lg border border-gray-100 overflow-hidden z-10"
                    >
                      {shareMethods.map((method, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            method.action();
                            setShowShareMenu(false);
                          }}
                          className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors"
                        >
                          <method.icon className="w-4 h-4 text-gray-600" />
                          <span className="text-sm">{method.label}</span>
                          {method.label === "Copy Link" && copied && (
                            <span className="ml-auto text-xs text-green-600">Copied!</span>
                          )}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              <button
                onClick={close}
                className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Header Content */}
            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">
                    {service.title}
                  </h2>
                  <p className="text-white/90">{service.tagline || "Premium Service"}</p>
                </div>
                <span className="px-3 py-1.5 bg-brand-gold text-black text-sm font-semibold rounded-full">
                  {service.price}
                </span>
              </div>
            </div>
          </div>

          {/* TABS */}
          <div className="border-b border-gray-200">
            <div className="flex overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 min-w-[120px] px-4 py-4 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? "border-brand-gold text-brand-gold"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <tab.icon className="w-4 h-4" />
                    {tab.label}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* CONTENT */}
          <div className="overflow-y-auto max-h-[calc(90vh-400px)] p-6">
            <AnimatePresence mode="wait">
              {/* OVERVIEW TAB */}
              {activeTab === "overview" && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Service Description</h3>
                    <p className="text-gray-600 leading-relaxed">{service.longDesc}</p>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {stats.map((stat, index) => (
                      <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
                        <stat.icon className="w-6 h-6 text-brand-gold mx-auto mb-2" />
                        <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                        <div className="text-sm text-gray-600">{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Best For */}
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Best For</h3>
                    <div className="flex flex-wrap gap-2">
                      {service.bestFor?.map((item, index) => (
                        <span
                          key={index}
                          className="px-3 py-1.5 bg-brand-gold/10 text-brand-gold rounded-full text-sm"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* PROCESS TAB */}
              {activeTab === "process" && (
                <motion.div
                  key="process"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h3 className="text-lg font-semibold mb-6">Process Timeline</h3>
                  
                  {/* Timeline Steps */}
                  <div className="relative">
                    {/* Timeline Line */}
                    <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200"></div>
                    
                    {/* Steps */}
                    <div className="space-y-8">
                      {service.timeline?.map((step, index) => (
                        <div key={index} className="relative flex gap-6">
                          {/* Step Indicator */}
                          <div className="relative z-10">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                              index <= currentStep
                                ? "bg-brand-gold text-white"
                                : "bg-gray-100 text-gray-400"
                            }`}>
                              {index + 1}
                            </div>
                          </div>
                          
                          {/* Step Content */}
                          <div className="flex-1 pt-2">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-semibold text-gray-900">Step {index + 1}</h4>
                              <span className="text-sm text-gray-500">{step.duration}</span>
                            </div>
                            <p className="text-gray-600">{step.description}</p>
                            
                            {/* Expandable Details */}
                            {step.details && (
                              <button
                                onClick={() => toggleSection(`step-${index}`)}
                                className="mt-2 text-sm text-brand-gold hover:text-brand-gold/80 flex items-center gap-1"
                              >
                                {expandedSections.includes(`step-${index}`) ? "Show Less" : "Show Details"}
                                <ChevronDown className={`w-4 h-4 transition-transform ${
                                  expandedSections.includes(`step-${index}`) ? "rotate-180" : ""
                                }`} />
                              </button>
                            )}
                            
                            {/* Details Content */}
                            <AnimatePresence>
                              {expandedSections.includes(`step-${index}`) && step.details && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="mt-3 pl-4 border-l-2 border-brand-gold/20"
                                >
                                  <ul className="space-y-2 text-gray-600">
                                    {step.details.map((detail, detailIndex) => (
                                      <li key={detailIndex} className="flex items-start gap-2">
                                        <ChevronRight className="w-4 h-4 text-brand-gold mt-1 flex-shrink-0" />
                                        <span>{detail}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* INCLUDED TAB */}
              {activeTab === "included" && (
                <motion.div
                  key="included"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h3 className="text-lg font-semibold mb-6">What's Included</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    {service.includes?.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg"
                      >
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium text-gray-900 mb-1">{item.title}</h4>
                          <p className="text-sm text-gray-600">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Guarantees */}
                  <div className="mt-8 p-6 bg-gradient-to-r from-brand-gold/5 to-brand-gold/10 rounded-xl border border-brand-gold/20">
                    <h4 className="font-semibold mb-3 flex items-center gap-2">
                      <Shield className="w-5 h-5 text-brand-gold" />
                      Our Guarantee
                    </h4>
                    <p className="text-gray-600">
                      Every service includes our quality assurance guarantee. We stand behind our 
                      craftsmanship and ensure complete satisfaction with your final garment.
                    </p>
                  </div>
                </motion.div>
              )}

              {/* PRICING TAB */}
              {activeTab === "pricing" && (
                <motion.div
                  key="pricing"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h3 className="text-lg font-semibold mb-6">Pricing & Packages</h3>
                  
                  <div className="space-y-6">
                    {/* Base Price */}
                    <div className="p-6 bg-gray-50 rounded-xl">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="font-semibold text-gray-900">Standard Package</h4>
                          <p className="text-sm text-gray-600">Includes all essential services</p>
                        </div>
                        <div className="text-2xl font-bold text-brand-gold">{service.price}</div>
                      </div>
                      <ul className="space-y-2">
                        {service.includes?.slice(0, 3).map((item, index) => (
                          <li key={index} className="flex items-center gap-2 text-gray-600">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            {item.title}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Add-ons */}
                    <div>
                      <h4 className="font-semibold mb-4">Available Add-ons</h4>
                      <div className="space-y-3">
                        {service.addOns?.map((addon, index) => (
                          <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                            <div>
                              <div className="font-medium">{addon.title}</div>
                              <div className="text-sm text-gray-500">{addon.description}</div>
                            </div>
                            <span className="font-semibold text-brand-gold">{addon.price}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* FOOTER CTA */}
          <div className="border-t border-gray-200 p-6 bg-gray-50">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <h4 className="font-semibold text-gray-900">Ready to Begin?</h4>
                <p className="text-sm text-gray-600">Book your consultation to start the process</p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleBooking}
                  className="px-6 py-3 bg-brand-gold text-black font-semibold rounded-lg hover:bg-brand-gold/90 transition-all flex items-center justify-center gap-3"
                >
                  <MessageCircle className="w-5 h-5" />
                  Book via WhatsApp
                </button>
                
                <a
                  href="#booking"
                  onClick={close}
                  className="px-6 py-3 border-2 border-brand-gold text-brand-gold font-semibold rounded-lg hover:bg-brand-gold hover:text-white transition-all flex items-center justify-center gap-3"
                >
                  <Calendar className="w-5 h-5" />
                  Book Consultation
                </a>
              </div>
            </div>
            
            {/* Quick Contact */}
            <div className="mt-4 pt-4 border-t border-gray-200 text-center">
              <p className="text-sm text-gray-600">
                Questions?{" "}
                <a href="tel:+233591940822" className="text-brand-gold hover:underline">
                  Call +233 591 940 822
                </a>
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}