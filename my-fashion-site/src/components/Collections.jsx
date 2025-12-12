// src/components/Collections.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Heart, Share2, ShoppingBag, Eye, Maximize, Tag, Calendar, ArrowRight, Info } from "lucide-react";

const collections = [
  {
    id: "eclipse",
    title: "Eclipse Collection",
    tagline: "Where shadow meets light",
    desc: "A deep exploration of shadow and light — merging sculpted velvet silhouettes with high-contrast elegance. Inspired by lunar phases and nocturnal beauty.",
    season: "AW 2024",
    priceRange: "GHS 1,200 - 4,500",
    thumb: "https://via.placeholder.com/900x1200/1a1a2e/FFFFFF?text=Eclipse+Preview",
    images: [
      { src: "https://via.placeholder.com/900x1200/1a1a2e/FFFFFF?text=Eclipse+Look+1", alt: "Eclipse Collection - Velvet Evening Gown" },
      { src: "https://via.placeholder.com/900x1200/2d2d44/FFFFFF?text=Eclipse+Look+2", alt: "Eclipse Collection - Structured Blazer Dress" },
      { src: "https://via.placeholder.com/900x1200/0f0f1f/FFFFFF?text=Eclipse+Look+3", alt: "Eclipse Collection - Asymmetric Silk Dress" },
      { src: "https://via.placeholder.com/900x1200/333354/FFFFFF?text=Eclipse+Look+4", alt: "Eclipse Collection - High-Low Tulle Skirt" },
    ],
    materials: ["Italian Velvet", "French Silk", "Hand-Embroidered Lace"],
    colors: ["Midnight Black", "Moonstone Gray", "Silver Dust"],
    availability: "Made-to-Order",
    likes: 156,
    shares: 42
  },
  {
    id: "royal-silk",
    title: "Royal Silk Collection",
    tagline: "Ceremony redefined",
    desc: "A celebration of timeless femininity — pure mulberry silks, hand-embroidered pearl details, and silhouettes crafted for ceremony and wonder.",
    season: "SS 2024",
    priceRange: "GHS 2,500 - 6,800",
    thumb: "https://via.placeholder.com/900x1200/f8f3e3/333333?text=Royal+Silk+Preview",
    images: [
      { src: "https://via.placeholder.com/900x1200/f8f3e3/333333?text=RoyalSilk+Look+1", alt: "Royal Silk Collection - Pearl Embellished Gown" },
      { src: "https://via.placeholder.com/900x1200/fffaf0/333333?text=RoyalSilk+Look+2", alt: "Royal Silk Collection - Silk Chiffon Dress" },
      { src: "https://via.placeholder.com/900x1200/f5f0e6/333333?text=RoyalSilk+Look+3", alt: "Royal Silk Collection - Beaded Bolero Set" },
      { src: "https://via.placeholder.com/900x1200/e8e2d9/333333?text=RoyalSilk+Look+4", alt: "Royal Silk Collection - Silk Satin Skirt" },
    ],
    materials: ["Pure Mulberry Silk", "Freshwater Pearls", "Chantilly Lace"],
    colors: ["Ivory White", "Champagne", "Blush Pink"],
    availability: "Limited Edition",
    likes: 234,
    shares: 89
  },
  {
    id: "urban-muse",
    title: "Urban Muse Collection",
    tagline: "Street elegance, couture soul",
    desc: "Where street echoes meet couture craftsmanship. Fluid fabrics meet structured cuts — bold, confident, expressive.",
    season: "FW 2024",
    priceRange: "GHS 980 - 3,200",
    thumb: "https://via.placeholder.com/900x1200/4a4e69/FFFFFF?text=Urban+Muse+Preview",
    images: [
      { src: "https://via.placeholder.com/900x1200/4a4e69/FFFFFF?text=UrbanMuse+Look+1", alt: "Urban Muse Collection - Tailored Jumpsuit" },
      { src: "https://via.placeholder.com/900x1200/5d5d7e/FFFFFF?text=UrbanMuse+Look+2", alt: "Urban Muse Collection - Asymmetric Blazer" },
      { src: "https://via.placeholder.com/900x1200/3b3b5d/FFFFFF?text=UrbanMuse+Look+3", alt: "Urban Muse Collection - Wide-Leg Trousers" },
      { src: "https://via.placeholder.com/900x1200/6d6d8a/FFFFFF?text=UrbanMuse+Look+4", alt: "Urban Muse Collection - Structured Coat" },
    ],
    materials: ["Technical Wool", "Japanese Denim", "Italian Leather"],
    colors: ["Graphite", "Dusty Rose", "Ocean Blue"],
    availability: "Ready-to-Wear",
    likes: 189,
    shares: 67
  },
];

export default function Collections() {
  const [activeCollection, setActiveCollection] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [likedCollections, setLikedCollections] = useState(new Set());
  const [filter, setFilter] = useState("all");
  const [hoveredCard, setHoveredCard] = useState(null);

  const filters = [
    { id: "all", label: "All Collections" },
    { id: "ready-to-wear", label: "Ready-to-Wear" },
    { id: "made-to-order", label: "Made-to-Order" },
    { id: "limited", label: "Limited Edition" },
  ];

  const filteredCollections = filter === "all" 
    ? collections 
    : collections.filter(col => col.availability.toLowerCase().includes(filter.toLowerCase()));

  const handlePrevImage = () => {
    if (activeCollection) {
      setSelectedImageIndex(prev => 
        prev === 0 ? activeCollection.images.length - 1 : prev - 1
      );
    }
  };

  const handleNextImage = () => {
    if (activeCollection) {
      setSelectedImageIndex(prev => 
        prev === activeCollection.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const handleKeyDown = (e) => {
    if (!activeCollection) return;
    if (e.key === "ArrowLeft") handlePrevImage();
    if (e.key === "ArrowRight") handleNextImage();
    if (e.key === "Escape") setActiveCollection(null);
  };

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activeCollection]);

  const toggleLike = (collectionId) => {
    const newLiked = new Set(likedCollections);
    if (newLiked.has(collectionId)) {
      newLiked.delete(collectionId);
    } else {
      newLiked.add(collectionId);
    }
    setLikedCollections(newLiked);
  };

  const handleShare = async (collection) => {
    const shareData = {
      title: collection.title,
      text: collection.tagline,
      url: window.location.href + `#collection-${collection.id}`,
    };
    
    try {
      await navigator.share(shareData);
    } catch (err) {
      await navigator.clipboard.writeText(`${collection.title} - ${window.location.href}`);
      alert("Collection link copied to clipboard!");
    }
  };

  const handleInquiry = (collection) => {
    const message = `Hello, I'm interested in the ${collection.title} collection. Can you tell me more about availability and pricing?`;
    const whatsappUrl = `https://wa.me/233591940822?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="collections" className="py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background decorative elements */}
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
            <ShoppingBag className="w-4 h-4" />
            Curated Collections
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Explore Our <span className="text-brand-gold">Collections</span>
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            Each collection is a narrative told through fabric, form, and fine craftsmanship. 
            Discover pieces that transcend trends and embrace timeless elegance.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((filterItem) => (
            <button
              key={filterItem.id}
              onClick={() => setFilter(filterItem.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                filter === filterItem.id
                  ? "bg-brand-gold text-white shadow-lg shadow-brand-gold/25"
                  : "bg-white text-gray-700 border border-gray-200 hover:border-brand-gold/50"
              }`}
            >
              {filterItem.label}
            </button>
          ))}
        </motion.div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCollections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
              onMouseEnter={() => setHoveredCard(collection.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Collection Card */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
                {/* Image Container */}
                <div 
                  className="relative aspect-[3/4] overflow-hidden cursor-pointer"
                  onClick={() => {
                    setActiveCollection(collection);
                    setSelectedImageIndex(0);
                  }}
                >
                  <img
                    src={collection.thumb}
                    alt={collection.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Quick Actions Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveCollection(collection);
                        setSelectedImageIndex(0);
                      }}
                      className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center transform hover:scale-110 transition-transform"
                      aria-label="Quick View"
                    >
                      <Eye className="w-5 h-5 text-gray-900" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleLike(collection.id);
                      }}
                      className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center transform hover:scale-110 transition-transform"
                      aria-label={likedCollections.has(collection.id) ? "Unlike collection" : "Like collection"}
                    >
                      <Heart className={`w-5 h-5 ${likedCollections.has(collection.id) ? 'fill-red-500 text-red-500' : 'text-gray-900'}`} />
                    </button>
                  </div>

                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    <span className="px-3 py-1 bg-black/80 text-white text-xs font-medium rounded-full">
                      {collection.season}
                    </span>
                    <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                      collection.availability === "Limited Edition" 
                        ? "bg-red-500/90 text-white" 
                        : "bg-white/90 text-gray-900"
                    }`}>
                      {collection.availability}
                    </span>
                  </div>

                  {/* View Gallery Badge */}
                  <div className="absolute bottom-4 right-4 px-3 py-2 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    View Gallery
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-display font-bold text-gray-900 group-hover:text-brand-gold transition-colors">
                        {collection.title}
                      </h3>
                      <p className="text-sm text-brand-gold mt-1">{collection.tagline}</p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleLike(collection.id);
                      }}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                      aria-label={likedCollections.has(collection.id) ? "Unlike collection" : "Like collection"}
                    >
                      <Heart className={`w-5 h-5 ${likedCollections.has(collection.id) ? 'fill-red-500 text-red-500' : ''}`} />
                    </button>
                  </div>

                  <p className="text-gray-600 mb-4 line-clamp-2">{collection.desc}</p>

                  {/* Collection Details */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Tag className="w-4 h-4" />
                      <span>From {collection.priceRange}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      <span>{collection.season}</span>
                    </div>
                  </div>

                  {/* Color & Material Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {collection.colors.slice(0, 2).map((color, i) => (
                      <span key={i} className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                        {color}
                      </span>
                    ))}
                    {collection.materials.slice(0, 1).map((material, i) => (
                      <span key={i} className="px-3 py-1 bg-brand-gold/10 text-brand-gold text-xs rounded-full">
                        {material}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        setActiveCollection(collection);
                        setSelectedImageIndex(0);
                      }}
                      className="flex-1 py-3 bg-brand-gold text-white rounded-lg font-medium hover:bg-brand-gold/90 transition flex items-center justify-center gap-2"
                    >
                      <Eye className="w-4 h-4" />
                      View Collection
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleInquiry(collection);
                      }}
                      className="px-4 py-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition flex items-center justify-center"
                      aria-label="Inquire about this collection"
                    >
                      <Info className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-20 pt-16 border-t border-gray-200"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {[
              { value: "12+", label: "Collections" },
              { value: "150+", label: "Unique Designs" },
              { value: "98%", label: "Client Satisfaction" },
              { value: "4-6", label: "Weeks Delivery" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl font-bold text-brand-gold mb-2">{stat.value}</p>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Interested in a custom collection or bespoke design? Our art specializes 
              in creating unique pieces for special occasions and personal wardrobes.
            </p>
            <button
              onClick={() => handleInquiry({ title: "Custom Collection" })}
              className="px-8 py-4 bg-white border-2 border-brand-gold text-brand-gold rounded-lg font-medium hover:bg-brand-gold hover:text-white transition-all duration-300 flex items-center gap-3 mx-auto"
            >
              Start Custom Design Process
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Collection Modal/Lightbox */}
      <AnimatePresence>
        {activeCollection && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-lg flex items-center justify-center p-4"
            onClick={() => setActiveCollection(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-6xl bg-white rounded-2xl overflow-hidden max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-white to-gray-50">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-3xl font-display font-bold text-gray-900">
                      {activeCollection.title}
                    </h3>
                    <p className="text-brand-gold mt-1">{activeCollection.tagline}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => toggleLike(activeCollection.id)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      aria-label={likedCollections.has(activeCollection.id) ? "Unlike collection" : "Like collection"}
                    >
                      <Heart className={`w-5 h-5 ${likedCollections.has(activeCollection.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
                    </button>
                    <button
                      onClick={() => handleShare(activeCollection)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      aria-label="Share collection"
                    >
                      <Share2 className="w-5 h-5 text-gray-600" />
                    </button>
                    <button
                      onClick={() => setActiveCollection(null)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      aria-label="Close"
                    >
                      <X className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                  <span className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {activeCollection.season}
                  </span>
                  <span className="flex items-center gap-2">
                    <Tag className="w-4 h-4" />
                    {activeCollection.priceRange}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    activeCollection.availability === "Limited Edition" 
                      ? "bg-red-100 text-red-700" 
                      : "bg-green-100 text-green-700"
                  }`}>
                    {activeCollection.availability}
                  </span>
                </div>
              </div>

              {/* Modal Content */}
              <div className="flex-1 overflow-auto">
                <div className="grid lg:grid-cols-2 gap-8 p-6">
                  {/* Image Gallery */}
                  <div className="space-y-4">
                    <div className="relative aspect-[3/4] overflow-hidden rounded-xl">
                      <img
                        src={activeCollection.images[selectedImageIndex].src}
                        alt={activeCollection.images[selectedImageIndex].alt}
                        className="w-full h-full object-cover"
                      />
                      
                      {/* Navigation Arrows */}
                      <button
                        onClick={handlePrevImage}
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow-lg hover:bg-white transition-colors"
                        aria-label="Previous image"
                      >
                        <ChevronLeft className="w-5 h-5 text-gray-900" />
                      </button>
                      <button
                        onClick={handleNextImage}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center shadow-lg hover:bg-white transition-colors"
                        aria-label="Next image"
                      >
                        <ChevronRight className="w-5 h-5 text-gray-900" />
                      </button>

                      {/* Image Counter */}
                      <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/70 text-white text-sm rounded-full">
                        {selectedImageIndex + 1} / {activeCollection.images.length}
                      </div>
                    </div>

                    {/* Thumbnail Strip */}
                    <div className="flex gap-3 overflow-x-auto pb-2">
                      {activeCollection.images.map((img, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedImageIndex(index)}
                          className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                            selectedImageIndex === index 
                              ? "border-brand-gold ring-2 ring-brand-gold/20" 
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                          aria-label={`View image ${index + 1}`}
                        >
                          <img
                            src={img.src}
                            alt={img.alt}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Collection Details */}
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-3">Collection Story</h4>
                      <p className="text-gray-700 leading-relaxed">{activeCollection.desc}</p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-3">Materials & Details</h4>
                      <div className="space-y-3">
                        <div>
                          <p className="text-sm text-gray-600 mb-2">Premium Materials:</p>
                          <div className="flex flex-wrap gap-2">
                            {activeCollection.materials.map((material, index) => (
                              <span key={index} className="px-3 py-1.5 bg-brand-gold/10 text-brand-gold rounded-full text-sm">
                                {material}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-2">Available Colors:</p>
                          <div className="flex flex-wrap gap-2">
                            {activeCollection.colors.map((color, index) => (
                              <span key={index} className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full text-sm">
                                {color}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* CTA Buttons */}
                    <div className="pt-6 border-t border-gray-200">
                      <div className="flex flex-col sm:flex-row gap-3">
                        <button
                          onClick={() => handleInquiry(activeCollection)}
                          className="flex-1 py-3.5 bg-brand-gold text-white rounded-lg font-medium hover:bg-brand-gold/90 transition flex items-center justify-center gap-3"
                        >
                          <ShoppingBag className="w-5 h-5" />
                          Inquire About This Collection
                        </button>
                        <button
                          onClick={() => handleShare(activeCollection)}
                          className="px-6 py-3.5 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition flex items-center justify-center gap-2"
                        >
                          <Share2 className="w-5 h-5" />
                          Share
                        </button>
                      </div>
                      <p className="text-sm text-gray-500 mt-3 text-center">
                        Custom alterations and personal fittings available upon request
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}