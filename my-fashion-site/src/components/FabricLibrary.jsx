// src/components/FabricLibrary.jsx
import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, Grid, List, ZoomIn, Download, Bookmark, Share2, Thermometer, Droplets, Wind, Sparkles, Ruler, Palette, Heart, ChevronRight, Info } from "lucide-react";

const fabrics = [
  {
    id: "silk-organza",
    name: "Silk Organza",
    tagline: "The Couture Canvas",
    desc: "Lightweight, sheer and perfect for layering in couture silhouettes. Known for its crisp texture and structural integrity, ideal for voluminous gowns and detailed overlays.",
    img: "https://via.placeholder.com/800x600/f8f3e3/333333?text=Silk+Organza",
    category: "Silks",
    texture: "Crisp, Sheer",
    weight: "Lightweight (30gsm)",
    drape: "High Structure",
    stretch: "None",
    care: "Dry Clean Only",
    origin: "Italy",
    price: "Premium",
    bestFor: ["Bridal Gowns", "Evening Wear", "Overlays"],
    colors: ["Pure White", "Ivory", "Blush", "Champagne"],
    temperature: "Breathable",
    season: "All Seasons",
    stock: "Available",
    swatch: true
  },
  {
    id: "italian-crepe",
    name: "Italian Crepe",
    tagline: "Elegance in Motion",
    desc: "Elegant drape with a matte, structured finish ideal for gowns. Features a pebbled texture that hides seams beautifully, offering fluid movement and sophisticated fall.",
    img: "https://via.placeholder.com/800x600/e8e2d9/333333?text=Italian+Crepe",
    category: "Crepes",
    texture: "Matte, Pebbled",
    weight: "Medium (120gsm)",
    drape: "Fluid",
    stretch: "Minimal",
    care: "Dry Clean Preferred",
    origin: "Italy",
    price: "Luxury",
    bestFor: ["Day-to-Evening", "Cocktail Dresses", "Suits"],
    colors: ["Black", "Navy", "Burgundy", "Charcoal", "Dusty Rose"],
    temperature: "Breathable",
    season: "Year-Round",
    stock: "Limited",
    swatch: true
  },
  {
    id: "lace-applique",
    name: "Lace Appliqué",
    tagline: "Artistry in Thread",
    desc: "Hand-detailed lace with dimensional embroidery for bridal pieces. Each motif is meticulously crafted, offering intricate patterns with exquisite detail and romantic appeal.",
    img: "https://via.placeholder.com/800x600/fffaf0/333333?text=Lace+Appliqué",
    category: "Laces",
    texture: "Embroidered, Textured",
    weight: "Medium (90gsm)",
    drape: "Delicate",
    stretch: "Slight",
    care: "Hand Wash",
    origin: "France",
    price: "Couture",
    bestFor: ["Bridal Wear", "Special Occasion", "Accent Pieces"],
    colors: ["Ivory", "White", "Blush", "Ecru"],
    temperature: "Delicate",
    season: "Spring/Summer",
    stock: "Made-to-Order",
    swatch: false
  },
  {
    id: "french-velvet",
    name: "French Velvet",
    tagline: "Opulent Touch",
    desc: "Luxurious cut velvet with rich depth and light-reflective qualities. Perfect for statement pieces and evening wear that demands attention and sophistication.",
    img: "https://via.placeholder.com/800x600/1a1a2e/FFFFFF?text=French+Velvet",
    category: "Velvets",
    texture: "Plush, Lustrous",
    weight: "Heavy (200gsm)",
    drape: "Rich Fall",
    stretch: "None",
    care: "Professional Clean Only",
    origin: "France",
    price: "Luxury",
    bestFor: ["Evening Gowns", "Jackets", "Drapes"],
    colors: ["Emerald", "Royal Blue", "Bordeaux", "Black"],
    temperature: "Warm",
    season: "Fall/Winter",
    stock: "Available",
    swatch: true
  },
  {
    id: "japanese-denim",
    name: "Japanese Denim",
    tagline: "Modern Heritage",
    desc: "Artisanal selvedge denim with superior construction and unique character. Each yard tells a story through its weave and natural indigo variations.",
    img: "https://via.placeholder.com/800x600/4a4e69/FFFFFF?text=Japanese+Denim",
    category: "Denims",
    texture: "Textured, Durable",
    weight: "Medium-Heavy (14oz)",
    drape: "Structured",
    stretch: "Minimal",
    care: "Machine Wash",
    origin: "Japan",
    price: "Premium",
    bestFor: ["Tailoring", "Statement Pieces", "Custom Jeans"],
    colors: ["Indigo", "Mid-Wash", "Black", "Grey"],
    temperature: "All-Weather",
    season: "All Seasons",
    stock: "Available",
    swatch: true
  },
  {
    id: "cashmere-blend",
    name: "Cashmere Blend",
    tagline: "Cloud-Like Comfort",
    desc: "Ultra-soft cashmere blended with silk for warmth without weight. The perfect fabric for luxurious separates and cozy, elegant layers.",
    img: "https://via.placeholder.com/800x600/f5f0e6/333333?text=Cashmere+Blend",
    category: "Wools",
    texture: "Soft, Fuzzy",
    weight: "Light-Medium (180gsm)",
    drape: "Fluid",
    stretch: "Natural Give",
    care: "Dry Clean Only",
    origin: "Scotland",
    price: "Luxury",
    bestFor: ["Coats", "Cardigans", "Dresses", "Trousers"],
    colors: ["Camel", "Grey", "Navy", "Cream"],
    temperature: "Warm",
    season: "Fall/Winter",
    stock: "Available",
    swatch: true
  }
];

const categories = ["All", "Silks", "Crepes", "Laces", "Velvets", "Denims", "Wools"];
const filters = {
  season: ["All Seasons", "Spring/Summer", "Fall/Winter", "Year-Round"],
  weight: ["Lightweight", "Medium", "Heavy"],
  price: ["All", "Premium", "Luxury", "Couture"]
};

export default function FabricLibrary() {
  const [activeFabric, setActiveFabric] = useState(fabrics[0]);
  const [viewMode, setViewMode] = useState("grid"); // grid or list
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSeason, setSelectedSeason] = useState("All Seasons");
  const [selectedWeight, setSelectedWeight] = useState("All");
  const [selectedPrice, setSelectedPrice] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [bookmarkedFabrics, setBookmarkedFabrics] = useState(new Set());
  const [zoomedImage, setZoomedImage] = useState(null);
  const [showSwatchModal, setShowSwatchModal] = useState(false);

  // Filter fabrics based on selected filters
  const filteredFabrics = fabrics.filter(fabric => {
    // Search filter
    if (searchQuery && !fabric.name.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !fabric.desc.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    
    // Category filter
    if (selectedCategory !== "All" && fabric.category !== selectedCategory) {
      return false;
    }
    
    // Season filter
    if (selectedSeason !== "All Seasons" && fabric.season !== selectedSeason) {
      return false;
    }
    
    // Weight filter
    if (selectedWeight !== "All" && !fabric.weight.toLowerCase().includes(selectedWeight.toLowerCase())) {
      return false;
    }
    
    // Price filter
    if (selectedPrice !== "All" && fabric.price !== selectedPrice) {
      return false;
    }
    
    return true;
  });

  const toggleBookmark = (fabricId) => {
    const newBookmarks = new Set(bookmarkedFabrics);
    if (newBookmarks.has(fabricId)) {
      newBookmarks.delete(fabricId);
    } else {
      newBookmarks.add(fabricId);
    }
    setBookmarkedFabrics(newBookmarks);
  };

  const handleShare = async (fabric) => {
    const shareData = {
      title: fabric.name,
      text: fabric.desc,
      url: window.location.href + `#fabric-${fabric.id}`,
    };
    
    try {
      await navigator.share(shareData);
    } catch (err) {
      await navigator.clipboard.writeText(`${fabric.name} - ${window.location.href}`);
      alert("Fabric information copied to clipboard!");
    }
  };

  const handleSwatchRequest = (fabric) => {
    const message = `Hello, I'd like to request a swatch of ${fabric.name}. Can you send me more information?`;
    const whatsappUrl = `https://wa.me/233591940822?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedSeason("All Seasons");
    setSelectedWeight("All");
    setSelectedPrice("All");
  };

  const FabricCard = ({ fabric }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${
        activeFabric.id === fabric.id ? 'ring-2 ring-brand-gold' : ''
      }`}
      onClick={() => setActiveFabric(fabric)}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={fabric.img}
          alt={fabric.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          loading="lazy"
        />
        
        {/* Overlay buttons */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setZoomedImage(fabric);
            }}
            className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors"
            aria-label="Zoom image"
          >
            <ZoomIn className="w-5 h-5 text-gray-900" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleBookmark(fabric.id);
            }}
            className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors"
            aria-label={bookmarkedFabrics.has(fabric.id) ? "Remove bookmark" : "Bookmark fabric"}
          >
            <Heart className={`w-5 h-5 ${bookmarkedFabrics.has(fabric.id) ? 'fill-red-500 text-red-500' : 'text-gray-900'}`} />
          </button>
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          <span className="px-3 py-1 bg-black/80 text-white text-xs font-medium rounded-full">
            {fabric.category}
          </span>
          <span className={`px-3 py-1 text-xs font-medium rounded-full ${
            fabric.stock === "Available" 
              ? "bg-green-500/90 text-white" 
              : fabric.stock === "Limited"
              ? "bg-yellow-500/90 text-white"
              : "bg-gray-500/90 text-white"
          }`}>
            {fabric.stock}
          </span>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="font-display font-bold text-lg text-gray-900">{fabric.name}</h3>
            <p className="text-sm text-brand-gold">{fabric.tagline}</p>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleBookmark(fabric.id);
            }}
            className="text-gray-400 hover:text-red-500 transition-colors"
          >
            <Heart className={`w-5 h-5 ${bookmarkedFabrics.has(fabric.id) ? 'fill-red-500 text-red-500' : ''}`} />
          </button>
        </div>
        
        <p className="text-gray-600 text-sm line-clamp-2 mb-3">{fabric.desc}</p>
        
        <div className="flex flex-wrap gap-2 mb-3">
          {fabric.colors.slice(0, 2).map((color, i) => (
            <span key={i} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
              {color}
            </span>
          ))}
          {fabric.bestFor.slice(0, 1).map((use, i) => (
            <span key={i} className="px-2 py-1 bg-brand-gold/10 text-brand-gold text-xs rounded">
              {use}
            </span>
          ))}
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            setActiveFabric(fabric);
          }}
          className="w-full py-2.5 bg-brand-gold/10 text-brand-gold rounded-lg font-medium hover:bg-brand-gold/20 transition text-sm flex items-center justify-center gap-2"
        >
          View Details
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );

  return (
    <section id="fabrics" className="py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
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
            <Palette className="w-4 h-4" />
            Material Library
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Explore Our <span className="text-brand-gold">Fabric Library</span>
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            Discover premium textiles curated for couture, bridal and bespoke creations. 
            Each fabric is selected for its unique texture, drape, and story.
          </p>
        </motion.div>

        {/* Controls */}
        <div className="mb-8 bg-white rounded-xl shadow-lg border border-gray-100 p-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search fabrics by name, type, or property..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 outline-none transition"
              />
            </div>

            {/* View Toggle */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`px-4 py-2.5 rounded-lg flex items-center gap-2 ${
                  showFilters 
                    ? 'bg-brand-gold text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Filter className="w-4 h-4" />
                Filters
              </button>
              
              <div className="flex border border-gray-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2.5 ${viewMode === "grid" ? 'bg-brand-gold text-white' : 'bg-white text-gray-700'}`}
                  aria-label="Grid view"
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2.5 ${viewMode === "list" ? 'bg-brand-gold text-white' : 'bg-white text-gray-700'}`}
                  aria-label="List view"
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Filters Panel */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-6 mt-6 border-t border-gray-200">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full p-2.5 border border-gray-200 rounded-lg focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 outline-none transition"
                    >
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Season</label>
                    <select
                      value={selectedSeason}
                      onChange={(e) => setSelectedSeason(e.target.value)}
                      className="w-full p-2.5 border border-gray-200 rounded-lg focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 outline-none transition"
                    >
                      {filters.season.map(season => (
                        <option key={season} value={season}>{season}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Weight</label>
                    <select
                      value={selectedWeight}
                      onChange={(e) => setSelectedWeight(e.target.value)}
                      className="w-full p-2.5 border border-gray-200 rounded-lg focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 outline-none transition"
                    >
                      {filters.weight.map(weight => (
                        <option key={weight} value={weight}>{weight}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                    <select
                      value={selectedPrice}
                      onChange={(e) => setSelectedPrice(e.target.value)}
                      className="w-full p-2.5 border border-gray-200 rounded-lg focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 outline-none transition"
                    >
                      {filters.price.map(price => (
                        <option key={price} value={price}>{price}</option>
                      ))}
                    </select>
                  </div>
                </div>
                
                <div className="flex justify-between items-center pt-6 mt-6 border-t border-gray-200">
                  <div className="text-sm text-gray-600">
                    Showing {filteredFabrics.length} of {fabrics.length} fabrics
                  </div>
                  <button
                    onClick={clearFilters}
                    className="px-4 py-2 text-gray-600 hover:text-gray-900 text-sm"
                  >
                    Clear All Filters
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Fabrics Grid/List */}
          <div className={`lg:col-span-2 ${viewMode === "grid" ? 'grid grid-cols-1 md:grid-cols-2 gap-6' : 'space-y-4'}`}>
            {filteredFabrics.length > 0 ? (
              filteredFabrics.map((fabric) => (
                viewMode === "grid" ? (
                  <FabricCard key={fabric.id} fabric={fabric} />
                ) : (
                  <div
                    key={fabric.id}
                    className={`bg-white rounded-xl shadow-lg border border-gray-100 p-4 transition-all duration-300 hover:shadow-xl cursor-pointer ${
                      activeFabric.id === fabric.id ? 'ring-2 ring-brand-gold' : ''
                    }`}
                    onClick={() => setActiveFabric(fabric)}
                  >
                    <div className="flex gap-4">
                      <img
                        src={fabric.img}
                        alt={fabric.name}
                        className="w-24 h-24 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-display font-bold text-lg">{fabric.name}</h3>
                            <p className="text-sm text-brand-gold">{fabric.tagline}</p>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleBookmark(fabric.id);
                            }}
                          >
                            <Heart className={`w-5 h-5 ${bookmarkedFabrics.has(fabric.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                          </button>
                        </div>
                        <p className="text-gray-600 text-sm mt-2 line-clamp-2">{fabric.desc}</p>
                        <div className="flex flex-wrap gap-2 mt-3">
                          {fabric.colors.slice(0, 3).map((color, i) => (
                            <span key={i} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                              {color}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              ))
            ) : (
              <div className="col-span-2 text-center py-12">
                <p className="text-gray-500">No fabrics found matching your criteria.</p>
                <button
                  onClick={clearFilters}
                  className="mt-4 px-4 py-2 bg-brand-gold text-white rounded-lg"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>

          {/* Active Fabric Details */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden sticky top-24">
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={activeFabric.img}
                  alt={activeFabric.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setZoomedImage(activeFabric)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors shadow-lg"
                  aria-label="Zoom image"
                >
                  <ZoomIn className="w-5 h-5 text-gray-900" />
                </button>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display font-bold text-gray-900">{activeFabric.name}</h3>
                    <p className="text-brand-gold mt-1">{activeFabric.tagline}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => toggleBookmark(activeFabric.id)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      aria-label={bookmarkedFabrics.has(activeFabric.id) ? "Remove bookmark" : "Bookmark fabric"}
                    >
                      <Heart className={`w-5 h-5 ${bookmarkedFabrics.has(activeFabric.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
                    </button>
                    <button
                      onClick={() => handleShare(activeFabric)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      aria-label="Share fabric"
                    >
                      <Share2 className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                </div>

                <p className="text-gray-600 mb-6">{activeFabric.desc}</p>

                {/* Fabric Properties */}
                <div className="space-y-4 mb-6">
                  <h4 className="font-semibold text-gray-900">Properties</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-2 text-sm">
                      <Thermometer className="w-4 h-4 text-gray-400" />
                      <span>Temperature: {activeFabric.temperature}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Droplets className="w-4 h-4 text-gray-400" />
                      <span>Care: {activeFabric.care}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Wind className="w-4 h-4 text-gray-400" />
                      <span>Drape: {activeFabric.drape}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Ruler className="w-4 h-4 text-gray-400" />
                      <span>Weight: {activeFabric.weight}</span>
                    </div>
                  </div>
                </div>

                {/* Color Palette */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Available Colors</h4>
                  <div className="flex flex-wrap gap-2">
                    {activeFabric.colors.map((color, i) => (
                      <span key={i} className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full text-sm">
                        {color}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Best For */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Best For</h4>
                  <div className="flex flex-wrap gap-2">
                    {activeFabric.bestFor.map((use, i) => (
                      <span key={i} className="px-3 py-1.5 bg-brand-gold/10 text-brand-gold rounded-full text-sm">
                        {use}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <button
                    onClick={() => handleSwatchRequest(activeFabric)}
                    className="w-full py-3.5 bg-brand-gold text-white rounded-lg font-medium hover:bg-brand-gold/90 transition flex items-center justify-center gap-3"
                  >
                    <Sparkles className="w-5 h-5" />
                    {activeFabric.swatch ? "Request Swatch" : "Inquire About Availability"}
                  </button>
                  <button
                    onClick={() => handleShare(activeFabric)}
                    className="w-full py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition flex items-center justify-center gap-2"
                  >
                    <Share2 className="w-5 h-5" />
                    Share Fabric
                  </button>
                </div>
              </div>
            </div>
          </div>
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
              { value: "50+", label: "Fabric Varieties" },
              { value: "12", label: "Countries Sourced" },
              { value: "Free", label: "Swatch Service" },
              { value: "Custom", label: "Color Matching" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl font-bold text-brand-gold mb-2">{stat.value}</p>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-brand-gold/10 to-brand-gold/5 rounded-2xl p-8 text-center border border-brand-gold/20">
            <h3 className="text-2xl font-display font-bold mb-3">
              Need Help Choosing the Right Fabric?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Our fabric specialists are available for consultation to help you select 
              the perfect material for your project.
            </p>
            <button
              onClick={() => handleSwatchRequest(activeFabric)}
              className="px-8 py-3.5 bg-brand-gold text-white rounded-lg font-medium hover:bg-brand-gold/90 transition flex items-center gap-3 mx-auto"
            >
              <Sparkles className="w-5 h-5" />
              Schedule Fabric Consultation
            </button>
          </div>
        </motion.div>
      </div>

      {/* Zoom Modal */}
      <AnimatePresence>
        {zoomedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-lg flex items-center justify-center p-4"
            onClick={() => setZoomedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={zoomedImage.img}
                alt={zoomedImage.name}
                className="w-full h-auto rounded-lg shadow-2xl"
              />
              <button
                onClick={() => setZoomedImage(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors"
              >
                <X className="w-5 h-5 text-gray-900" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}