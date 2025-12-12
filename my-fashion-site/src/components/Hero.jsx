// src/components/Hero.jsx
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Play, Pause, Volume2, VolumeX, Sparkles, Calendar, ArrowRight, Star, Award } from "lucide-react";

const heroMedia = [
  {
    type: "video",
    src: "https://cdn.coverr.co/videos/coverr-fashion-walk-3770/1080p.mp4",
    poster: "https://images.unsplash.com/photo-1520975698519-59eff49a27e3?q=80&w=1200&auto=format&fit=crop",
    fallback: "https://images.unsplash.com/photo-1520975698519-59eff49a27e3?q=80&w=1200&auto=format&fit=crop",
    credit: "Paris Fashion Week 2024"
  },
  {
    type: "image",
    src: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1200&auto=format&fit=crop",
    alt: "Couture Workspace",
    credit: "Studio"
  },
  {
    type: "image",
    src: "https://images.unsplash.com/photo-1566206091558-7f218b696731?q=80&w=1200&auto=format&fit=crop",
    alt: "Handmade Embroidery Detail",
    credit: "Artisan Craftsmanship"
  }
];

const collections = [
  { name: "Eclipse Collection", season: "AW 2024" },
  { name: "Royal Silk", season: "SS 2024" },
  { name: "Urban Muse", season: "FW 2024" }
];

export default function Hero() {
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showControls, setShowControls] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const controlsTimeout = useRef(null);

  const currentMedia = heroMedia[currentMediaIndex];

  // Auto-rotate media
  useEffect(() => {
    const interval = setInterval(() => {
      if (currentMedia.type === "video" && isPlaying) return;
      setCurrentMediaIndex((prev) => (prev + 1) % heroMedia.length);
    }, 8000);

    return () => clearInterval(interval);
  }, [currentMedia.type, isPlaying]);

  // Handle video controls
  useEffect(() => {
    if (currentMedia.type === "video" && videoRef.current) {
      if (isPlaying) {
        videoRef.current.play().catch(() => setIsPlaying(false));
      } else {
        videoRef.current.pause();
      }
      videoRef.current.muted = isMuted;
    }
  }, [currentMedia, isPlaying, isMuted]);

  // Handle scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const progress = Math.min(scrollY / (windowHeight * 0.5), 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-hide controls
  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeout.current) clearTimeout(controlsTimeout.current);
    controlsTimeout.current = setTimeout(() => setShowControls(false), 3000);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const nextMedia = () => {
    setCurrentMediaIndex((prev) => (prev + 1) % heroMedia.length);
    setIsPlaying(currentMedia.type !== "video");
  };

  const prevMedia = () => {
    setCurrentMediaIndex((prev) => (prev - 1 + heroMedia.length) % heroMedia.length);
    setIsPlaying(currentMedia.type !== "video");
  };

  const scrollToCollections = () => {
    const element = document.getElementById('collections');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header 
      className="relative h-screen min-h-[700px] max-h-[1200px] flex items-center justify-center text-white overflow-hidden"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onTouchStart={handleMouseMove}
    >
      {/* Media Background */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentMediaIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            {currentMedia.type === "video" ? (
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted={isMuted}
                playsInline
                poster={currentMedia.poster}
                onLoadedData={() => setHasLoaded(true)}
                onEnded={() => nextMedia()}
              >
                <source src={currentMedia.src} type="video/mp4" />
                <img 
                  src={currentMedia.fallback} 
                  alt="Video fallback" 
                  className="w-full h-full object-cover"
                />
              </video>
            ) : (
              <img
                src={currentMedia.src}
                alt={currentMedia.alt}
                className="w-full h-full object-cover"
                loading="eager"
                onLoad={() => setHasLoaded(true)}
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent" />
        
        {/* Animated Shimmer Effect */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-gold/5 to-transparent"
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
        </div>
      </div>

      {/* Media Controls */}
      <AnimatePresence>
        {showControls && currentMedia.type === "video" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-6 bg-black/40 backdrop-blur-sm rounded-full px-6 py-3 border border-white/10"
          >
            <button
              onClick={prevMedia}
              className="p-2 hover:text-brand-gold transition-colors"
              aria-label="Previous media"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={togglePlay}
              className="p-2 hover:text-brand-gold transition-colors"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <Pause className="w-6 h-6" />
              ) : (
                <Play className="w-6 h-6" />
              )}
            </button>

            <button
              onClick={toggleMute}
              className="p-2 hover:text-brand-gold transition-colors"
              aria-label={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? (
                <VolumeX className="w-5 h-5" />
              ) : (
                <Volume2 className="w-5 h-5" />
              )}
            </button>

            <button
              onClick={nextMedia}
              className="p-2 hover:text-brand-gold transition-colors"
              aria-label="Next media"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <div className="text-sm text-gray-300 ml-4">
              {currentMedia.credit}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Media Indicators */}
      <div className="absolute bottom-8 right-8 z-20 hidden md:block">
        <div className="flex flex-col gap-2">
          {heroMedia.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentMediaIndex(index)}
              className={`w-2 h-8 rounded-full transition-all ${
                index === currentMediaIndex
                  ? "bg-brand-gold scale-110"
                  : "bg-white/30 hover:bg-white/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Loading Overlay */}
      <AnimatePresence>
        {!hasLoaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-40 bg-gray-900 flex items-center justify-center"
          >
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-brand-gold/30 border-t-brand-gold rounded-full animate-spin mb-4"></div>
              <p className="text-gray-300">Loading ...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Top Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap items-center gap-4 mb-8"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm border border-white/20">
              <Sparkles className="w-4 h-4 text-brand-gold" />
              New Collection
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm border border-white/20">
              <Award className="w-4 h-4 text-brand-gold" />
              Award-Winning Craftsmanship
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm border border-white/20">
              <Calendar className="w-4 h-4 text-brand-gold" />
              Bookings Open
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="mb-6"
          >
            <div className="text-sm uppercase tracking-[0.2em] text-gray-300 mb-6 font-light">
              Luxury Bespoke Womenswear
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[0.9] mb-6">
              <span className="block">Where Art</span>
              <span className="relative inline-block">
                <span className="relative z-10">Becomes</span>
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-brand-gold via-amber-200 to-brand-gold bg-[length:200%_auto] bg-clip-text text-transparent"
                  animate={{ backgroundPosition: ['0% center', '200% center'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  Becomes
                </motion.span>
              </span>
              <span className="block">Wearable</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-200/90 max-w-2xl mt-8 leading-relaxed">
              Hand-crafted materials, couture details, and timeless silhouettes 
              that celebrate the art of personal expression through fashion.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <button
              onClick={scrollToCollections}
              className="group relative px-8 py-4 bg-brand-gold text-black font-semibold rounded-lg hover:bg-brand-gold/90 transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-3">
                Explore Collection
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            </button>

            <a
              href="#booking"
              className="group px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-lg hover:border-white hover:bg-white/10 transition-all duration-300 flex items-center gap-3"
            >
              <Calendar className="w-5 h-5" />
              Book a Consultation
            </a>

            <a
              href="#fabrics"
              className="px-6 py-4 text-white hover:text-brand-gold transition-colors flex items-center gap-2"
            >
              <span className="text-sm">Explore Fabric Library</span>
              <ChevronDown className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Featured Collections */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-16 pt-8 border-t border-white/20"
          >
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">Featured Collections</h3>
                <div className="flex flex-wrap gap-4">
                  {collections.map((collection, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Star className="w-3 h-3 text-brand-gold" />
                      <span className="text-sm text-gray-300">
                        {collection.name} • {collection.season}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="text-sm text-gray-400">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  Currently Accepting Orders
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Progress Indicator */}
      <div className="absolute bottom-0 left-0 right-0 h-1 z-20">
        <motion.div
          className="h-full bg-gradient-to-r from-brand-gold via-amber-200 to-brand-gold"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: scrollProgress }}
          transition={{ type: "spring", stiffness: 100 }}
        />
      </div>

      {/* Scroll Down Indicator */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        onClick={scrollToCollections}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 group"
        aria-label="Scroll to collections"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-sm text-gray-300 tracking-widest">EXPLORE</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-10 h-16 border-2 border-white/30 rounded-full p-2 group-hover:border-brand-gold transition-colors"
          >
            <div className="w-1 h-4 bg-white/50 rounded-full mx-auto group-hover:bg-brand-gold transition-colors" />
          </motion.div>
        </div>
      </motion.button>

      {/* Ambient Audio Toggle (Optional) */}
      <button
        onClick={toggleMute}
        className="absolute top-8 right-8 z-20 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center border border-white/10 hover:border-white/30 transition-colors"
        aria-label={isMuted ? "Enable ambient sound" : "Mute ambient sound"}
      >
        {isMuted ? (
          <VolumeX className="w-5 h-5" />
        ) : (
          <Volume2 className="w-5 h-5" />
        )}
      </button>

      {/* Page Indicator */}
      <div className="absolute top-8 left-8 z-20 hidden lg:block">
        <div className="text-sm font-mono text-gray-300">
          <span className="text-brand-gold">01</span>
          <span className="mx-2">/</span>
          <span className="text-gray-400">06</span>
        </div>
      </div>
    </header>
  );
}