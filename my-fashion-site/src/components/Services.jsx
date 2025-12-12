// src/components/Services.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  Package, 
  Heart, 
  Star, 
  Scissors, 
  Palette,
  Users,
  Award,
  Clock,
  TrendingUp,
  Zap,
  ArrowRight,
  ChevronRight,
  Filter,
  Search,
  Play,
  BookOpen,
  Calendar,
  Phone,
  MessageCircle,
  ExternalLink
} from "lucide-react";
import ServiceModal from "./ServiceModal";

const services = [
  {
    key: "couture",
    title: "Custom Couture",
    tagline: "One-of-a-kind luxury",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1200&auto=format&fit=crop",
    icon: Sparkles,
    short: "One-of-a-kind couture created through sculpting, fittings & artisanal finishing.",
    longDesc: "Our couture program is designed for women seeking one-of-a-kind garments crafted through fittings, toile development, premium fabrics, and exquisite finishing. Each piece is a collaborative journey between designer and client, resulting in truly unique wearable art.",
    price: "From GHS 2,500",
    duration: "4-8 weeks",
    whatsapp: `https://wa.me/233591940822?text=Hello%2C+I+would+like+to+book+a+Custom+Couture+consultation.`,
    timeline: [
      { step: "Initial consultation & silhouette direction", duration: "1-2 hours" },
      { step: "Measurement session", duration: "1 hour" },
      { step: "Fabric selection", duration: "2 hours" },
      { step: "Toile (mock-up) fitting", duration: "1.5 hours" },
      { step: "Final garment construction", duration: "3-4 weeks" },
      { step: "Final fitting & delivery", duration: "2 hours" }
    ],
    includes: [
      { title: "3–5 fittings", description: "Comprehensive fitting sessions" },
      { title: "Custom patternmaking", description: "Individualized patterns" },
      { title: "Exclusive fabric sourcing", description: "Global fabric selection" },
      { title: "Hand finishing", description: "Artisanal detailing" },
      { title: "Personal delivery", description: "White-glove service" }
    ],
    bestFor: ["Special Events", "Red Carpet", "Weddings", "Executive Wardrobe"],
    clients: "150+",
    rating: "4.9/5",
    awards: "5",
    featured: true,
    addOns: [
      { title: "Embellishment Package", price: "+GHS 800", description: "Hand-beading and embroidery" },
      { title: "Travel Fittings", price: "+GHS 1,200", description: "International client service" }
    ]
  },

  {
    key: "ready",
    title: "Ready-to-Wear",
    tagline: "Luxury essentials",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop",
    icon: Package,
    short: "Small-batch luxury garments with couture-level finishing.",
    longDesc: "Refined essentials and modern silhouettes made in limited quantities for timeless style. Our ready-to-wear collection combines accessibility with couture sensibility.",
    price: "From GHS 850",
    duration: "1-2 weeks",
    whatsapp: `https://wa.me/233591940822?text=Hello%2C+I+am+interested+in+your+Ready-to-Wear+collection.`,
    timeline: [
      { step: "Browse collection", duration: "Flexible" },
      { step: "Try-on session", duration: "1 hour" },
      { step: "Tailoring (optional)", duration: "3-5 days" },
      { step: "Delivery", duration: "1-2 days" }
    ],
    includes: [
      { title: "Fit adjustments", description: "Minor alterations included" },
      { title: "Care instructions", description: "Detailed garment care" },
      { title: "Garment storage bag", description: "Premium storage solution" }
    ],
    bestFor: ["Everyday Luxury", "Business Attire", "Travel Wardrobe"],
    clients: "300+",
    rating: "4.8/5",
    awards: "3"
  },

  {
    key: "bridal",
    title: "Bridal & Ceremony",
    tagline: "Memorable moments",
    image: "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?q=80&w=1200&auto=format&fit=crop",
    icon: Heart,
    short: "Refined silhouettes crafted for life's most meaningful moments.",
    longDesc: "Every bridal gown is shaped through careful fittings, premium lacework and hand embellishment. We create timeless pieces that honor tradition while embracing modern elegance.",
    price: "From GHS 3,500",
    duration: "6-12 months",
    whatsapp: `https://wa.me/233591940822?text=Hello%2C+I+would+like+to+book+a+Bridal+consultation.`,
    timeline: [
      { step: "Consultation & design", duration: "2-3 hours" },
      { step: "Fabric & lace selection", duration: "2 hours" },
      { step: "Toile fitting", duration: "1.5 hours" },
      { step: "Dress construction", duration: "4-6 months" },
      { step: "Embellishment", duration: "2-3 weeks" },
      { step: "Final fitting", duration: "2 hours" }
    ],
    includes: [
      { title: "Veil options", description: "Custom veil design" },
      { title: "Hand-beading", description: "Intricate beadwork" },
      { title: "Embroidered lace", description: "Premium lace selection" },
      { title: "Final steaming", description: "Professional preparation" }
    ],
    bestFor: ["Weddings", "Engagements", "Anniversaries", "Formal Events"],
    clients: "200+",
    rating: "4.9/5",
    awards: "8",
    featured: true
  },

  {
    key: "styling",
    title: "Styling & Consultation",
    tagline: "Personal expression",
    image: "https://images.unsplash.com/photo-1520006403909-838d6b92c22e?q=80&w=1200&auto=format&fit=crop",
    icon: Star,
    short: "Elevated wardrobe curation, editorial styling & event look creation.",
    longDesc: "We build cohesive looks tailored to your branding, personality or event aesthetic. Our styling service transforms your existing wardrobe while introducing key pieces that define your signature style.",
    price: "From GHS 1,200",
    duration: "2-4 weeks",
    whatsapp: `https://wa.me/233591940822?text=Hello%2C+I+want+to+book+a+Styling+session.`,
    timeline: [
      { step: "Profile review", duration: "1 hour" },
      { step: "Style direction", duration: "2 hours" },
      { step: "Look creation", duration: "2-3 weeks" },
      { step: "Final fitting", duration: "1 hour" }
    ],
    includes: [
      { title: "Lookbook creation", description: "Digital style guide" },
      { title: "Accessory coordination", description: "Complete accessory styling" },
      { title: "Studio direction", description: "Photoshoot coordination" }
    ],
    bestFor: ["Brand Building", "Personal Branding", "Event Styling", "Wardrobe Refresh"],
    clients: "180+",
    rating: "4.7/5",
    awards: "2"
  },

  {
    key: "alter",
    title: "Precision Alterations",
    tagline: "Perfect fit",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1200&auto=format&fit=crop",
    icon: Scissors,
    short: "Expert tailoring for flawless fit, structure & silhouette.",
    longDesc: "From hems to reshaping, corsetry and luxury tailoring adjustments. Our expert tailors bring couture-level precision to every alteration, ensuring your garments fit perfectly.",
    price: "From GHS 150",
    duration: "3-7 days",
    whatsapp: `https://wa.me/233591940822?text=Hello%2C+I+need+alteration+services.`,
    timeline: [
      { step: "Assessment", duration: "30 minutes" },
      { step: "Pinning session", duration: "45 minutes" },
      { step: "Tailoring", duration: "2-5 days" },
      { step: "Final fitting", duration: "30 minutes" }
    ],
    includes: [
      { title: "Hems", description: "All hem types" },
      { title: "Reshaping", description: "Full garment reconstruction" },
      { title: "Zip replacement", description: "Premium zipper installation" },
      { title: "Corset tightening", description: "Structural adjustments" }
    ],
    bestFor: ["Garment Updates", "Vintage Restoration", "Perfect Fit", "Size Changes"],
    clients: "500+",
    rating: "4.8/5",
    awards: "1"
  },

  {
    key: "capsules",
    title: "Made-to-Order Capsules",
    tagline: "Brand creation",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1200&auto=format&fit=crop",
    icon: Palette,
    short: "Mini collections crafted in limited runs for individuals & small brands.",
    longDesc: "We design, pattern, sample and produce bespoke micro-collections (5–50 units). Perfect for influencers, small boutiques, or individuals wanting a coordinated wardrobe.",
    price: "From GHS 8,500",
    duration: "8-12 weeks",
    whatsapp: `https://wa.me/233591940822?text=Hello%2C+I+want+to+discuss+a+Made-to-Order+Capsule.`,
    timeline: [
      { step: "Design brief", duration: "2-3 hours" },
      { step: "Sketches & mood boards", duration: "1 week" },
      { step: "Samples", duration: "2-3 weeks" },
      { step: "Fittings & adjustments", duration: "1 week" },
      { step: "Production", duration: "4-6 weeks" },
      { step: "Delivery", duration: "1 week" }
    ],
    includes: [
      { title: "Tech packs", description: "Production documentation" },
      { title: "Quality control", description: "Every piece inspected" },
      { title: "Packaging", description: "Branded packaging" },
      { title: "Small-run production", description: "Limited quantity manufacturing" }
    ],
    bestFor: ["Influencers", "Boutiques", "Personal Brands", "Limited Editions"],
    clients: "50+",
    rating: "4.9/5",
    awards: "4"
  }
];

const categories = [
  { id: "all", label: "All Services", icon: Package },
  { id: "featured", label: "Featured", icon: Star },
  { id: "couture", label: "Couture", icon: Sparkles },
  { id: "bridal", label: "Bridal", icon: Heart },
  { id: "styling", label: "Styling", icon: Users },
  { id: "production", label: "Production", icon: TrendingUp }
];

export default function Services() {
  const [activeService, setActiveService] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const filteredServices = services.filter(service => {
    // Category filter
    if (activeCategory === "featured" && !service.featured) return false;
    if (activeCategory === "couture" && service.key !== "couture") return false;
    if (activeCategory === "bridal" && service.key !== "bridal") return false;
    if (activeCategory === "styling" && !["styling", "consultation"].includes(service.key)) return false;
    if (activeCategory === "production" && !["capsules", "ready"].includes(service.key)) return false;
    
    // Search filter
    if (searchQuery && !service.title.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !service.short.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    
    return true;
  });

  const stats = [
    { icon: Users, value: "1000+", label: "Clients Served" },
    { icon: Award, value: "23", label: "Industry Awards" },
    { icon: Clock, value: "98%", label: "On-Time Delivery" },
    { icon: TrendingUp, value: "4.8/5", label: "Client Rating" }
  ];

  const handleQuickBooking = (service) => {
    const message = `Hi, I'd like to book a consultation for ${service.title}. Can you tell me about availability?`;
    const url = `https://wa.me/233591940822?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-gold/5 rounded-full translate-y-1/2 -translate-x-1/3 blur-3xl"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-brand-gold/10 text-brand-gold rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            Our Services
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Craftsmanship & <span className="text-brand-gold">Expertise</span>
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            From bespoke couture to expert alterations, discover our comprehensive range of luxury fashion services designed for exceptional quality and personal attention.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
        >
          {stats.map((stat, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 text-center">
              <stat.icon className="w-8 h-8 text-brand-gold mx-auto mb-3" />
              <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Controls */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search services..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 outline-none transition"
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-4 py-2.5 rounded-lg flex items-center gap-2 ${
                showFilters 
                  ? 'bg-brand-gold text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Filter className="w-4 h-4" />
              Filter Services
            </button>
          </div>

          {/* Category Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="flex flex-wrap gap-3 justify-center">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className={`px-5 py-2.5 rounded-full flex items-center gap-2 transition-all ${
                        activeCategory === category.id
                          ? "bg-brand-gold text-white shadow-lg shadow-brand-gold/25"
                          : "bg-white text-gray-700 border border-gray-200 hover:border-brand-gold/50"
                      }`}
                    >
                      <category.icon className="w-4 h-4" />
                      {category.label}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, index) => (
            <motion.div
              key={service.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              {/* Service Card */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
                {/* Image */}
                <div 
                  className="relative aspect-[4/3] overflow-hidden cursor-pointer"
                  onClick={() => setActiveService(service)}
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center transform group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 text-gray-900" />
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {service.featured && (
                      <span className="px-3 py-1 bg-gradient-to-r from-brand-gold to-amber-200 text-black text-xs font-semibold rounded-full">
                        Featured
                      </span>
                    )}
                    <span className="px-3 py-1 bg-black/80 text-white text-xs font-medium rounded-full">
                      {service.duration}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <service.icon className="w-6 h-6 text-brand-gold" />
                        <h3 className="text-xl font-display font-bold text-gray-900 group-hover:text-brand-gold transition-colors">
                          {service.title}
                        </h3>
                      </div>
                      <p className="text-sm text-brand-gold">{service.tagline}</p>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6 line-clamp-2">{service.short}</p>

                  {/* Quick Info */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Starting Price</span>
                      <span className="font-semibold text-gray-900">{service.price}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Duration</span>
                      <span className="font-medium">{service.duration}</span>
                    </div>
                  </div>

                  {/* Best For Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {service.bestFor.slice(0, 2).map((item, i) => (
                      <span key={i} className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                        {item}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => setActiveService(service)}
                      className="flex-1 py-3 bg-brand-gold text-white rounded-lg font-medium hover:bg-brand-gold/90 transition flex items-center justify-center gap-2"
                    >
                      <BookOpen className="w-4 h-4" />
                      View Details
                    </button>
                    <button
                      onClick={() => handleQuickBooking(service)}
                      className="px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition flex items-center justify-center"
                      aria-label="Quick book"
                    >
                      <MessageCircle className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredServices.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No services found</h3>
            <p className="text-gray-500 mb-6">Try adjusting your search or filters</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("all");
              }}
              className="px-6 py-3 bg-brand-gold text-white rounded-lg font-medium hover:bg-brand-gold/90 transition"
            >
              Clear Filters
            </button>
          </motion.div>
        )}

        {/* Consultation CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 pt-16 border-t border-gray-200"
        >
          <div className="bg-gradient-to-r from-brand-gold/10 to-brand-gold/5 rounded-2xl p-8 text-center border border-brand-gold/20">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-left">
                <h3 className="text-2xl font-display font-bold mb-3">
                  Need Help Choosing a Service?
                </h3>
                <p className="text-gray-600">
                  Our consultants are available to help you select the perfect service for your needs.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#booking"
                  className="px-8 py-3.5 bg-brand-gold text-black font-semibold rounded-lg hover:bg-brand-gold/90 transition flex items-center justify-center gap-3"
                >
                  <Calendar className="w-5 h-5" />
                  Book Free Consultation
                </a>
                <a
                  href="tel:+233591940822"
                  className="px-8 py-3.5 border-2 border-brand-gold text-brand-gold font-semibold rounded-lg hover:bg-brand-gold hover:text-white transition flex items-center justify-center gap-3"
                >
                  <Phone className="w-5 h-5" />
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Service Modal */}
      <ServiceModal service={activeService} close={() => setActiveService(null)} />
    </section>
  );
}