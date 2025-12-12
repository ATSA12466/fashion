// src/components/Testimonials.jsx
import React, { useState, useEffect, useCallback } from "react";
import { 
  FaChevronLeft, 
  FaChevronRight, 
  FaQuoteLeft, 
  FaStar,
  FaPause,
  FaPlay
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Nadia Mensah",
    role: "Bride — Custom Bridal Gown",
    photo: "https://via.placeholder.com/400x400?text=Nadia",
    quote: "I had imagined my wedding dress for years, but what the My Fashion Site created was beyond anything I ever dreamed of. Every bead, every curve, every fitting felt like magic. I have never felt more beautiful.",
    rating: 5,
    date: "March 2024",
    category: "Bridal"
  },
  {
    id: 2,
    name: "Ama Oforiwa",
    role: "Corporate Client — Couture Evening Wear",
    photo: "https://via.placeholder.com/400x400?text=Ama",
    quote: "Their craftsmanship is unmatched. My gown was structured yet effortless — I received compliments the entire night. This team understands a woman's body like no other.",
    rating: 5,
    date: "February 2024",
    category: "Evening Wear"
  },
  {
    id: 3,
    name: "Jennifer Adwoa",
    role: "Editorial Stylist — Fashion Magazine",
    photo: "https://via.placeholder.com/400x400?text=Jennifer",
    quote: "Working with this fashion house is every stylist's dream. The garments photograph beautifully, the tailoring is precise, and the attention to detail is couture-level. A true creative partner.",
    rating: 5,
    date: "January 2024",
    category: "Editorial"
  },
  {
    id: 4,
    name: "Esi Dela",
    role: "Ready-to-Wear Client",
    photo: "https://via.placeholder.com/400x400?text=Esi",
    quote: "I've never worn ready-to-wear pieces that felt this luxurious. Even without custom tailoring, the fit and finish exceeded my expectations. These pieces have become staples in my wardrobe.",
    rating: 5,
    date: "December 2023",
    category: "Ready-to-Wear"
  },
  {
    id: 5,
    name: "Chloe Parker",
    role: "Fashion Influencer",
    photo: "https://via.placeholder.com/400x400?text=Chloe",
    quote: "The sustainability practices combined with incredible design make this brand a leader. Each piece tells a story of craftsmanship and care for our planet.",
    rating: 5,
    date: "November 2023",
    category: "Sustainable Fashion"
  }
];

const StarRating = ({ rating }) => (
  <div className="flex justify-center gap-1 mb-3">
    {[...Array(5)].map((_, i) => (
      <FaStar 
        key={i} 
        className={`w-4 h-4 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`} 
      />
    ))}
  </div>
);

const TestimonialCard = ({ testimonial, direction }) => (
  <motion.div
    key={testimonial.id}
    initial={{ 
      opacity: 0, 
      x: direction === 'next' ? 100 : -100,
      scale: 0.9 
    }}
    animate={{ 
      opacity: 1, 
      x: 0,
      scale: 1 
    }}
    exit={{ 
      opacity: 0, 
      x: direction === 'next' ? -100 : 100,
      scale: 0.9 
    }}
    transition={{ duration: 0.5, ease: "easeInOut" }}
    className="w-full"
  >
    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-4xl mx-auto">
      <div className="md:flex">
        {/* Client Photo & Info */}
        <div className="md:w-2/5 p-8 md:p-10 bg-gradient-to-br from-gray-50 to-white flex flex-col items-center justify-center">
          <div className="relative mb-6">
            <div className="absolute -inset-4 bg-gradient-to-r from-brand-gold/20 to-brand-pink/20 rounded-full blur-lg" />
            <img
              src={testimonial.photo}
              alt={testimonial.name}
              className="relative w-40 h-40 rounded-full object-cover border-4 border-white shadow-xl"
              loading="lazy"
            />
          </div>
          
          <h3 className="text-2xl font-bold text-gray-900 mb-1">{testimonial.name}</h3>
          <p className="text-gray-600 mb-3">{testimonial.role}</p>
          
          <div className="flex items-center gap-2 mb-4">
            <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
              {testimonial.category}
            </span>
            <span className="text-gray-500 text-sm">{testimonial.date}</span>
          </div>
          
          <StarRating rating={testimonial.rating} />
          
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-500">Verified Purchase</p>
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mx-auto mt-2" />
          </div>
        </div>

        {/* Quote Section */}
        <div className="md:w-3/5 p-8 md:p-10 flex flex-col justify-center">
          <div className="mb-6">
            <FaQuoteLeft className="w-10 h-10 text-gray-300 mb-4" />
            <p className="text-xl text-gray-700 leading-relaxed italic">
              "{testimonial.quote}"
            </p>
          </div>
          
          {/* Additional Details */}
          <div className="mt-auto pt-6 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-500">
                <span className="font-medium text-gray-700">Experience:</span> Exceptional
              </div>
              <div className="text-sm text-gray-500">
                <span className="font-medium text-gray-700">Timeline:</span> 4-6 weeks
              </div>
              <div className="text-sm text-gray-500">
                <span className="font-medium text-gray-700">Would Recommend:</span> 100%
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [direction, setDirection] = useState('next');

  const goToSlide = useCallback((index, dir = 'next') => {
    setDirection(dir);
    setCurrentIndex(index);
  }, []);

  const prevSlide = useCallback(() => {
    goToSlide(
      currentIndex === 0 ? TESTIMONIALS.length - 1 : currentIndex - 1,
      'prev'
    );
  }, [currentIndex, goToSlide]);

  const nextSlide = useCallback(() => {
    goToSlide(
      (currentIndex + 1) % TESTIMONIALS.length,
      'next'
    );
  }, [currentIndex, goToSlide]);

  // Auto-play functionality
  useEffect(() => {
    let interval;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        nextSlide();
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === ' ') {
        e.preventDefault();
        setIsAutoPlaying(!isAutoPlaying);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [prevSlide, nextSlide, isAutoPlaying]);

  const currentTestimonial = TESTIMONIALS[currentIndex];

  return (
    <section 
      id="testimonials" 
      className="py-24 bg-gradient-to-b from-white to-gray-50 overflow-hidden"
      aria-label="Customer testimonials"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-black text-white text-sm font-medium rounded-full mb-6">
            Client Stories
          </span>
          
          <h2 className="text-5xl font-display font-bold mb-6 text-gray-900">
            Voices of Experience
          </h2>
          
          <p className="text-gray-600 text-lg max-w-3xl mx-auto mb-4">
            Discover what our clients say about their journey with us — 
            from initial consultation to final fitting.
          </p>
          
          <div className="flex items-center justify-center gap-4 mt-8">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <FaStar className="w-4 h-4 text-yellow-400" />
              <span className="font-semibold">5.0</span>
              <span>Average Rating</span>
            </div>
            <div className="w-1 h-1 bg-gray-300 rounded-full" />
            <div className="text-sm text-gray-500">
              <span className="font-semibold">{TESTIMONIALS.length}</span> Verified Reviews
            </div>
            <div className="w-1 h-1 bg-gray-300 rounded-full" />
            <div className="text-sm text-gray-500">
              <span className="font-semibold">100%</span> Would Recommend
            </div>
          </div>
        </motion.div>

        {/* Testimonial Slider */}
        <div className="relative">
          <AnimatePresence mode="wait" initial={false}>
            <TestimonialCard 
              testimonial={currentTestimonial} 
              direction={direction}
            />
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-6 mt-12">
            <motion.button
              onClick={prevSlide}
              className="p-4 bg-white shadow-lg rounded-full hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 transition-all"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Previous testimonial"
            >
              <FaChevronLeft className="w-5 h-5" />
            </motion.button>

            {/* Auto-play Toggle */}
            <motion.button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="flex items-center gap-2 px-5 py-2.5 bg-black text-white rounded-full hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              aria-label={isAutoPlaying ? "Pause slideshow" : "Play slideshow"}
            >
              {isAutoPlaying ? (
                <>
                  <FaPause className="w-4 h-4" />
                  Pause
                </>
              ) : (
                <>
                  <FaPlay className="w-4 h-4" />
                  Play
                </>
              )}
            </motion.button>

            <motion.button
              onClick={nextSlide}
              className="p-4 bg-white shadow-lg rounded-full hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 transition-all"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Next testimonial"
            >
              <FaChevronRight className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-3 mt-10">
            {TESTIMONIALS.map((_, idx) => (
              <motion.button
                key={idx}
                onClick={() => goToSlide(idx, idx > currentIndex ? 'next' : 'prev')}
                className="focus:outline-none"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                aria-label={`Go to testimonial ${idx + 1}`}
              >
                <div
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    idx === currentIndex 
                      ? "bg-black w-10" 
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              </motion.button>
            ))}
          </div>

          {/* Progress Bar */}
          <div className="max-w-md mx-auto mt-8">
            <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-black"
                initial={{ width: "0%" }}
                animate={{ 
                  width: `${((currentIndex + 1) / TESTIMONIALS.length) * 100}%` 
                }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
            <div className="flex justify-between text-sm text-gray-500 mt-2">
              <span>Testimonial {currentIndex + 1} of {TESTIMONIALS.length}</span>
              <span>{Math.round(((currentIndex + 1) / TESTIMONIALS.length) * 100)}%</span>
            </div>
          </div>
        </div>

        {/* Additional Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 pt-10 border-t border-gray-200"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "98%", label: "Client Satisfaction" },
              { value: "200+", label: "Custom Designs" },
              { value: "50+", label: "Repeat Clients" },
              { value: "4.9/5", label: "Service Rating" }
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}