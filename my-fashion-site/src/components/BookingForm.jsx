// src/components/BookingForm.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, MessageCircle, CheckCircle, Clock, AlertCircle, Phone, Copy } from "lucide-react";

const SERVICES = [
  { 
    id: "custom-couture", 
    name: "Custom Couture", 
    icon: "👗",
    description: "Fully bespoke garments tailored to your measurements"
  },
  { 
    id: "ready-to-wear", 
    name: "Ready-to-Wear", 
    icon: "🧥",
    description: "Select from our curated collection with minor alterations"
  },
  { 
    id: "bridal-ceremony", 
    name: "Bridal & Ceremony", 
    icon: "👰",
    description: "Wedding, engagement, and special occasion wear"
  },
  { 
    id: "styling", 
    name: "Styling & Consultation", 
    icon: "✨",
    description: "Personal styling and wardrobe planning"
  },
  { 
    id: "alterations", 
    name: "Precision Alterations", 
    icon: "📏",
    description: "Expert alterations and adjustments"
  },
  { 
    id: "capsule", 
    name: "Made-to-Order Capsule", 
    icon: "👜",
    description: "Seasonal capsule collections made to order"
  }
];

const WHATSAPP_NUMBER = "233591940822";
const BUSINESS_HOURS = {
  weekdays: "9:00 AM - 6:00 PM",
  saturday: "10:00 AM - 4:00 PM",
  sunday: "Closed"
};

function formatWhatsAppMessage({ name, contact, date, service, notes, serviceIcon }) {
  const lines = [
    `🌟 *NEW BOOKING REQUEST* 🌟`,
    ``,
    `*Name:* ${name || "-"}`,
    `*Contact:* ${contact || "-"}`,
    `*Preferred Date:* ${date ? new Date(date).toLocaleDateString('en-GB', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    }) : "-"}`,
    `*Service:* ${serviceIcon} ${service || "-"}`,
    ``,
    `*Notes:* ${notes || "No additional notes provided."}`,
    ``,
    `_This booking was submitted via our website._`,
    `Please confirm availability and reply to this message.`,
    ``,
    `Thank you! 🙏`
  ];
  return encodeURIComponent(lines.join("\n"));
}

export default function BookingForm() {
  const [form, setForm] = useState({
    name: "",
    contact: "",
    date: "",
    service: SERVICES[0].name,
    notes: "",
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [step, setStep] = useState(1); // Multi-step form
  const [selectedServiceIcon, setSelectedServiceIcon] = useState(SERVICES[0].icon);
  const [copied, setCopied] = useState(false);

  // Pre-fill date with tomorrow as default
  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const formatted = tomorrow.toISOString().split('T')[0];
    setForm(prev => ({ ...prev, date: formatted }));
  }, []);

  const validateStep = (currentStep) => {
    const newErrors = {};
    
    if (currentStep === 1) {
      if (!form.name.trim()) newErrors.name = "Please enter your full name";
      if (!form.contact.trim()) {
        newErrors.contact = "Please enter your email or WhatsApp number";
      } else if (!isValidContact(form.contact)) {
        newErrors.contact = "Please enter a valid email or phone number";
      }
    }
    
    if (currentStep === 2) {
      if (!form.date) newErrors.date = "Please select a preferred date";
      const selectedDate = new Date(form.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.date = "Please select a future date";
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isValidContact = (contact) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[+]?[\d\s\-()]+$/;
    return emailRegex.test(contact) || phoneRegex.test(contact.replace(/\s/g, ''));
  };

  const handleChange = (field) => (e) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleServiceSelect = (service) => {
    setForm(prev => ({ ...prev, service: service.name }));
    setSelectedServiceIcon(service.icon);
  };

  const nextStep = () => {
    if (validateStep(step)) {
      setStep(prev => prev + 1);
      window.scrollBy({ top: 200, behavior: 'smooth' });
    }
  };

  const prevStep = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep(step)) return;
    
    setSubmitting(true);

    // Find selected service icon
    const serviceData = SERVICES.find(s => s.name === form.service);
    const serviceIcon = serviceData?.icon || "👗";

    // Prepare WhatsApp message
    const msg = formatWhatsAppMessage({ ...form, serviceIcon });
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;

    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Open WhatsApp
    const newWindow = window.open(waUrl, "_blank");
    
    if (newWindow) {
      // Success state
      setSuccess(true);
      // Reset form after success
      setTimeout(() => {
        setForm({
          name: "",
          contact: "",
          date: new Date(new Date().setDate(new Date().getDate() + 1)).toISOString().split('T')[0],
          service: SERVICES[0].name,
          notes: "",
        });
        setStep(1);
        setSuccess(false);
      }, 5000);
    } else {
      // Fallback: Show message for clipboard
      const plainMsg = decodeURIComponent(msg);
      await navigator.clipboard.writeText(plainMsg);
      alert("WhatsApp couldn't open. Message copied to clipboard. Please paste it in WhatsApp manually.");
    }
    
    setSubmitting(false);
  };

  const handleCopyMessage = async () => {
    const serviceData = SERVICES.find(s => s.name === form.service);
    const msg = formatWhatsAppMessage({ ...form, serviceIcon: serviceData?.icon || "👗" });
    const plainMsg = decodeURIComponent(msg);
    
    try {
      await navigator.clipboard.writeText(plainMsg);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      alert("Failed to copy message. Please try again.");
    }
  };

  const steps = [
    { number: 1, title: "Your Details", icon: "👤" },
    { number: 2, title: "Service & Date", icon: "📅" },
    { number: 3, title: "Review & Send", icon: "✉️" }
  ];

  return (
    <section id="booking" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-brand-gold/10 text-brand-gold rounded-full text-sm font-medium mb-4">
            <Calendar className="w-4 h-4" />
            Book Appointment
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Schedule Your <span className="text-brand-gold">Consultation</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Begin your bespoke journey. Select a service, choose your preferred date, 
            and we'll connect via WhatsApp to confirm your appointment.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Progress & Info */}
          <div className="lg:col-span-1">
            {/* Progress Steps */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 mb-6">
              <h3 className="font-display font-semibold text-lg mb-4">Booking Steps</h3>
              <div className="space-y-4">
                {steps.map((s) => (
                  <div
                    key={s.number}
                    className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                      step >= s.number
                        ? "bg-brand-gold/10 text-brand-gold border border-brand-gold/20"
                        : "text-gray-400"
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      step > s.number ? "bg-brand-gold text-white" : 
                      step === s.number ? "bg-brand-gold/20 text-brand-gold" : 
                      "bg-gray-100 text-gray-400"
                    }`}>
                      {step > s.number ? "✓" : s.icon}
                    </div>
                    <div>
                      <p className="font-medium">Step {s.number}</p>
                      <p className="text-sm">{s.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
              <h3 className="font-display font-semibold text-lg mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Business Hours
              </h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="font-medium">{BUSINESS_HOURS.weekdays}</span>
                </li>
                <li className="flex justify-between">
                  <span>Saturday</span>
                  <span className="font-medium">{BUSINESS_HOURS.saturday}</span>
                </li>
                <li className="flex justify-between text-gray-400">
                  <span>Sunday</span>
                  <span>{BUSINESS_HOURS.sunday}</span>
                </li>
              </ul>
              <div className="mt-6 pt-6 border-t border-gray-100">
                <p className="text-sm text-gray-500">
                  <AlertCircle className="w-4 h-4 inline mr-1" />
                  Response time: Usually within 2-4 hours during business days
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
            >
              {/* Form Header */}
              <div className="bg-gradient-to-r from-brand-gold/5 to-brand-gold/10 p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-display font-bold">Consultation Request</h3>
                    <p className="text-gray-600 mt-1">Complete the form below to book</p>
                  </div>
                  <MessageCircle className="w-12 h-12 text-brand-gold/30" />
                </div>
              </div>

              <form onSubmit={handleSubmit} className="p-6">
                <AnimatePresence mode="wait">
                  {/* Step 1: Personal Details */}
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={form.name}
                          onChange={handleChange("name")}
                          className={`w-full p-4 rounded-lg border ${
                            errors.name ? "border-red-400 bg-red-50" : "border-gray-200"
                          } focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 transition`}
                          placeholder="Enter your full name"
                          autoFocus
                        />
                        {errors.name && (
                          <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Contact Information *
                        </label>
                        <input
                          type="text"
                          value={form.contact}
                          onChange={handleChange("contact")}
                          className={`w-full p-4 rounded-lg border ${
                            errors.contact ? "border-red-400 bg-red-50" : "border-gray-200"
                          } focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 transition`}
                          placeholder="Email or WhatsApp number (e.g., +233 591 940 822)"
                        />
                        {errors.contact && (
                          <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {errors.contact}
                          </p>
                        )}
                        <p className="mt-2 text-sm text-gray-500">
                          We'll use this to confirm your appointment
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={nextStep}
                        className="w-full py-4 bg-brand-gold text-white rounded-lg font-medium hover:bg-brand-gold/90 transition flex items-center justify-center gap-2"
                      >
                        Continue to Service Selection
                        <span>→</span>
                      </button>
                    </motion.div>
                  )}

                  {/* Step 2: Service & Date */}
                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-4">
                          Select Service *
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                          {SERVICES.map((service) => (
                            <button
                              type="button"
                              key={service.id}
                              onClick={() => handleServiceSelect(service)}
                              className={`p-4 rounded-lg border text-left transition-all ${
                                form.service === service.name
                                  ? "border-brand-gold bg-brand-gold/5 ring-2 ring-brand-gold/20"
                                  : "border-gray-200 hover:border-brand-gold/50"
                              }`}
                            >
                              <div className="flex items-center gap-3 mb-2">
                                <span className="text-xl">{service.icon}</span>
                                <span className="font-medium">{service.name}</span>
                              </div>
                              <p className="text-sm text-gray-600">{service.description}</p>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Preferred Date *
                        </label>
                        <input
                          type="date"
                          value={form.date}
                          onChange={handleChange("date")}
                          className={`w-full p-4 rounded-lg border ${
                            errors.date ? "border-red-400 bg-red-50" : "border-gray-200"
                          } focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 transition`}
                          min={new Date().toISOString().split('T')[0]}
                        />
                        {errors.date && (
                          <p className="mt-2 text-sm text-red-500 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {errors.date}
                          </p>
                        )}
                      </div>

                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={prevStep}
                          className="flex-1 py-4 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition"
                        >
                          ← Back
                        </button>
                        <button
                          type="button"
                          onClick={nextStep}
                          className="flex-1 py-4 bg-brand-gold text-white rounded-lg font-medium hover:bg-brand-gold/90 transition"
                        >
                          Review & Continue →
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3: Review & Submit */}
                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      {/* Success State */}
                      <AnimatePresence>
                        {success && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="bg-green-50 border border-green-200 rounded-xl p-6"
                          >
                            <div className="flex items-center gap-4">
                              <CheckCircle className="w-12 h-12 text-green-500" />
                              <div>
                                <h4 className="font-display font-bold text-green-800 text-lg">
                                  Booking Submitted Successfully!
                                </h4>
                                <p className="text-green-600 mt-1">
                                  WhatsApp has opened with your booking details. Please send the message to confirm.
                                  We'll respond within 2-4 hours.
                                </p>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Review Details */}
                      <div className="bg-gray-50 rounded-xl p-6">
                        <h4 className="font-display font-semibold text-lg mb-4">Review Your Booking</h4>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                            <div>
                              <p className="text-sm text-gray-500">Name</p>
                              <p className="font-medium">{form.name}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => setStep(1)}
                              className="text-sm text-brand-gold hover:underline"
                            >
                              Edit
                            </button>
                          </div>
                          
                          <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                            <div>
                              <p className="text-sm text-gray-500">Contact</p>
                              <p className="font-medium">{form.contact}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => setStep(1)}
                              className="text-sm text-brand-gold hover:underline"
                            >
                              Edit
                            </button>
                          </div>
                          
                          <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                            <div>
                              <p className="text-sm text-gray-500">Service</p>
                              <div className="flex items-center gap-2">
                                <span>{selectedServiceIcon}</span>
                                <p className="font-medium">{form.service}</p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => setStep(2)}
                              className="text-sm text-brand-gold hover:underline"
                            >
                              Edit
                            </button>
                          </div>
                          
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="text-sm text-gray-500">Preferred Date</p>
                              <p className="font-medium">
                                {new Date(form.date).toLocaleDateString('en-GB', {
                                  weekday: 'long',
                                  year: 'numeric',
                                  month: 'long',
                                  day: 'numeric'
                                })}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => setStep(2)}
                              className="text-sm text-brand-gold hover:underline"
                            >
                              Edit
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Notes */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Additional Notes (Optional)
                        </label>
                        <textarea
                          value={form.notes}
                          onChange={handleChange("notes")}
                          rows={3}
                          placeholder="Add measurements, event details, fabric preferences, or special requests..."
                          className="w-full p-4 rounded-lg border border-gray-200 focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 transition resize-none"
                        />
                      </div>

                      {/* Submit Actions */}
                      <div className="space-y-4">
                        <button
                          type="submit"
                          disabled={submitting}
                          className="w-full py-4 bg-brand-gold text-white rounded-lg font-medium hover:bg-brand-gold/90 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                        >
                          {submitting ? (
                            <>
                              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                              Opening WhatsApp...
                            </>
                          ) : (
                            <>
                              <MessageCircle className="w-5 h-5" />
                              Send via WhatsApp & Confirm Booking
                            </>
                          )}
                        </button>

                        <div className="flex gap-3">
                          <button
                            type="button"
                            onClick={prevStep}
                            className="flex-1 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition"
                          >
                            ← Back
                          </button>
                          <button
                            type="button"
                            onClick={handleCopyMessage}
                            className="flex-1 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition flex items-center justify-center gap-2"
                          >
                            <Copy className="w-4 h-4" />
                            {copied ? "Copied!" : "Copy Message"}
                          </button>
                        </div>
                      </div>

                      {/* Contact Alternative */}
                      <div className="pt-6 border-t border-gray-200">
                        <p className="text-center text-gray-600 text-sm">
                          Prefer to contact us directly?{" "}
                          <a
                            href={`https://wa.me/${WHATSAPP_NUMBER}`}
                            target="_blank"
                            rel="noreferrer"
                            className="text-brand-gold font-medium hover:underline inline-flex items-center gap-1"
                          >
                            <Phone className="w-4 h-4" />
                            WhatsApp: +233 591 940 822
                          </a>
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </motion.div>

            {/* Footer Note */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-6 bg-blue-50 border border-blue-100 rounded-xl p-4"
            >
              <p className="text-sm text-blue-800 flex items-start gap-2">
                <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                Your information is secure. We only use it to coordinate your appointment and won't share it with third parties.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}