// src/components/SketchSlider.jsx
import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";

const SLIDES = [
  {
    id: 1,
    title: "Concept Sketch",
    subtitle: "The initial vision — pure imagination.",
    img: "https://via.placeholder.com/900x900?text=Sketch+Illustration",
    description: "Each design begins with a hand-drawn sketch, capturing the raw emotion and silhouette that will define the final piece.",
    color: "from-blue-50 to-indigo-100",
    step: "Step 1"
  },
  {
    id: 2,
    title: "Fabric Selection",
    subtitle: "Textures, drape, and tone define the soul of the piece.",
    img: "https://via.placeholder.com/900x900?text=Fabric+Textures",
    description: "Luxury fabrics are carefully selected for their weight, drape, and sustainability credentials.",
    color: "from-amber-50 to-orange-100",
    step: "Step 2"
  },
  {
    id: 3,
    title: "Final Piece",
    subtitle: "Crafted through precision, artistry, and couture finishing.",
    img: "https://via.placeholder.com/900x900?text=Final+Collection",
    description: "Meticulous construction and hand-finishing techniques bring the vision to life.",
    color: "from-emerald-50 to-green-100",
    step: "Step 3"
  },
  {
    id: 4,
    title: "Pattern Making",
    subtitle: "Precision engineering meets artistic vision.",
    img: "https://via.placeholder.com/900x900?text=Pattern+Design",
    description: "Technical patterns are drafted to ensure perfect fit and movement.",
    color: "from-purple-50 to-pink-100",
    step: "Step 4"
  },
  {
    id: 5,
    title: "Quality Control",
    subtitle: "Every detail scrutinized, every seam perfected.",
    img: "https://via.placeholder.com/900x900?text=Quality+Check",
    description: "Each garment undergoes rigorous quality checks before reaching you.",
    color: "from-rose-50 to-red-100",
    step: "Step 5"
  }
];

const SlideIndicator = ({ index, total, setIndex }) => (
  <div className="flex items-center justify-center gap-2 mt-8">
    {Array.from({ length: total }).map((_, i) => (
      <button
        key={i}
        onClick={() => setIndex(i)}
        className="focus:outline-none"
        aria-label={`Go to slide ${i + 1}`}
      >
        <motion.div
          className={`h-1.5 rounded-full transition-all duration-300 ${
            i === index ? "bg-black w-8" : "bg-gray-300 w-2 hover:bg-gray-400"
          }`}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
        />
      </button>
    ))}
  </div>
);

export default function SketchSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [direction, setDirection] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  const goToSlide = (index) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Auto-play functionality
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        nextSlide();
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, nextSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === " ") {
        e.preventDefault();
        setIsPlaying(!isPlaying);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [prevSlide, nextSlide, isPlaying]);

  const currentSlide = SLIDES[currentIndex];

  return (
    <section 
      id="process" 
      className="py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden"
      aria-label="Design process slider"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-black text-white text-sm font-medium rounded-full mb-6">
            Creative Process
          </span>
          
          <h2 className="text-5xl font-display font-bold mb-6 text-gray-900">
            From Sketch to Finish
          </h2>
          
          <p className="text-gray-600 text-lg max-w-3xl mx-auto mb-4">
            Witness the journey of a garment — from initial concept to final masterpiece, 
            each step infused with artistry and precision.
          </p>
          
          <div className="text-gray-500 text-sm">
            {currentIndex + 1} of {SLIDES.length} steps
          </div>
        </motion.div>

        {/* MAIN CONTENT */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          
          {/* MAIN SLIDE DISPLAY */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div 
              className={`relative rounded-3xl overflow-hidden shadow-2xl ${currentSlide.color} bg-gradient-to-br`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              {/* STEP BADGE */}
              <div className="absolute top-6 left-6 z-10">
                <motion.span 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="inline-block px-4 py-2 bg-white/90 backdrop-blur-sm text-black text-sm font-semibold rounded-full shadow-lg"
                >
                  {currentSlide.step}
                </motion.span>
              </div>

              {/* NAVIGATION ARROWS */}
              <div className="absolute top-1/2 left-4 right-4 z-10 -translate-y-1/2 flex justify-between">
                <motion.button
                  onClick={prevSlide}
                  className="p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white focus:outline-none focus:ring-2 focus:ring-black"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-5 h-5" />
                </motion.button>
                <motion.button
                  onClick={nextSlide}
                  className="p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white focus:outline-none focus:ring-2 focus:ring-black"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-5 h-5" />
                </motion.button>
              </div>

              {/* IMAGE */}
              <div className="relative h-[500px] overflow-hidden">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.img
                    key={currentSlide.id}
                    src={currentSlide.img}
                    alt={currentSlide.title}
                    className="w-full h-full object-cover"
                    initial={{ 
                      opacity: 0, 
                      x: direction === 1 ? 100 : -100,
                      scale: 1.1 
                    }}
                    animate={{ 
                      opacity: 1, 
                      x: 0,
                      scale: 1 
                    }}
                    exit={{ 
                      opacity: 0, 
                      x: direction === 1 ? -100 : 100,
                      scale: 0.9 
                    }}
                    transition={{ 
                      duration: 0.7,
                      ease: "easeInOut" 
                    }}
                    onLoad={() => setImageLoaded(true)}
                    loading="lazy"
                  />
                </AnimatePresence>

                {/* LOADING OVERLAY */}
                {!imageLoaded && (
                  <div className="absolute inset-0 bg-gray-200 animate-pulse" />
                )}
              </div>

              {/* SLIDE INFO */}
              <div className="p-8 bg-white/95 backdrop-blur-sm">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">
                          {currentSlide.title}
                        </h3>
                        <p className="text-gray-600 text-lg font-medium">
                          {currentSlide.subtitle}
                        </p>
                      </div>
                      <span className="text-4xl font-display text-gray-300">
                        0{currentIndex + 1}
                      </span>
                    </div>
                    
                    <p className="text-gray-600">
                      {currentSlide.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* CONTROLS */}
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="flex items-center gap-2 px-5 py-2.5 bg-black text-white rounded-full hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 transition-all"
                aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Auto-play
                  </>
                )}
              </button>
              
              <SlideIndicator 
                index={currentIndex} 
                total={SLIDES.length} 
                setIndex={goToSlide} 
              />
            </div>
          </div>

          {/* SLIDE SELECTOR SIDEBAR */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Process Steps
            </h3>
            
            <div className="space-y-3">
              {SLIDES.map((slide, index) => (
                <motion.button
                  key={slide.id}
                  onClick={() => goToSlide(index)}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ x: 4 }}
                  className={`w-full text-left p-5 rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 ${
                    currentIndex === index
                      ? "bg-black text-white shadow-xl transform -translate-y-1"
                      : "bg-white text-gray-700 shadow-md hover:shadow-lg hover:bg-gray-50"
                  }`}
                  aria-current={currentIndex === index ? "step" : undefined}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${
                          currentIndex === index 
                            ? "bg-white text-black" 
                            : "bg-gray-100 text-gray-600"
                        }`}>
                          {index + 1}
                        </span>
                        <div className="font-semibold">{slide.title}</div>
                      </div>
                      <div className={`text-sm mt-2 pl-9 ${
                        currentIndex === index ? "text-gray-200" : "text-gray-500"
                      }`}>
                        {slide.subtitle}
                      </div>
                    </div>
                    {currentIndex === index && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-2 h-2 bg-white rounded-full"
                      />
                    )}
                  </div>
                </motion.button>
              ))}
            </div>

            {/* TIMELINE PROGRESS */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Start</span>
                <span className="font-medium">
                  {Math.round(((currentIndex + 1) / SLIDES.length) * 100)}% Complete
                </span>
                <span>Finish</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-black"
                  initial={{ width: "0%" }}
                  animate={{ width: `${((currentIndex + 1) / SLIDES.length) * 100}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}