// src/components/About.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";

export default function About() {
  const [activeTimeline, setActiveTimeline] = useState(0);

  const timelineData = [
    {
      year: "2016",
      title: "First Collection",
      description: "A small capsule of bespoke dresses showcased at a local fashion event, marking the beginning of the brand's aesthetic identity.",
      icon: "🎨"
    },
    {
      year: "2018",
      title: "Fashion Founded",
      description: "The designer opened a private studio dedicated to couture tailoring and one-of-one craftsmanship.",
      icon: "🏛️"
    },
    {
      year: "2021",
      title: "Bridal Expansion",
      description: "Launch of the bridal couture line, introducing hand-embroidered lace, pearl detailing, and modern ceremonial silhouettes.",
      icon: "👰"
    },
    {
      year: "2023",
      title: "Editorial Recognition",
      description: "Featured in multiple international publications for innovative design direction and couture craftsmanship.",
      icon: "📰"
    }
  ];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden relative">
      
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-brand-gold/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-gold/5 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* IMAGE SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative group"
          >
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="/images/admin.jpg"
                alt="Designer Portrait - Creative Director of Fashion Name"
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            
            {/* Floating info card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              viewport={{ once: true }}
              className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg border border-gray-100 max-w-xs"
            >
              <p className="text-sm font-medium text-gray-800">"Clothing is a dialogue between body, memory, and emotion."</p>
              <p className="text-xs text-gray-500 mt-1">— Designer's Philosophy</p>
            </motion.div>
          </motion.div>

          {/* TEXT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* Section badge */}
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-block px-4 py-2 bg-brand-gold/10 text-brand-gold rounded-full text-sm font-medium mb-6"
            >
              The Vision
            </motion.span>

            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 leading-tight">
              About the <span className="text-brand-gold">Designer</span>
            </h2>

            <div className="space-y-4 text-gray-700">
              <p className="text-lg leading-relaxed">
                Rooted in a deep love for craftsmanship, our fashion was founded on 
                the belief that clothing is a dialogue — between body, memory, and 
                emotion.
              </p>
              <p className="text-lg leading-relaxed">
                Each silhouette blends classic couture principles with modern 
                refinement, offering garments that feel both timeless and intimately personal.
              </p>
              <p className="text-lg leading-relaxed">
                The designer's journey began with childhood sketches and hand-sewn pieces, 
                evolving through years of study, experimentation, and mentorship.
              </p>
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              viewport={{ once: true }}
              className="grid grid-cols-3 gap-6 mt-10 pt-8 border-t border-gray-200"
            >
              {[
                { value: "7+", label: "Years Experience" },
                { value: "500+", label: "Garments Created" },
                { value: "24+", label: "Awards" }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <p className="text-3xl font-bold text-brand-gold">{stat.value}</p>
                  <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>

            {/* Signature */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 1 }}
              viewport={{ once: true }}
              className="mt-10 pt-8 border-t border-gray-200"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-brand-gold/20 to-brand-gold/5 rounded-full flex items-center justify-center">
                  <span className="text-brand-gold text-lg">✍️</span>
                </div>
                <div>
                  <p className="text-2xl font-display italic text-gray-900 mb-1">
                    [Mrs. Ewurama Okoh]
                    <span className="block text-sm font-normal not-italic text-brand-gold mt-1">
                      Creative Director & Founder
                    </span>
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* TIMELINE SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-50px" }}
          className="mt-32 pt-20 border-t border-gray-200"
        >
          <div className="text-center mb-14">
            <span className="inline-block px-4 py-2 bg-brand-gold/10 text-brand-gold rounded-full text-sm font-medium mb-4">
              Our Journey
            </span>
            <h3 className="text-3xl md:text-4xl font-display font-bold">
              Milestones & <span className="text-brand-gold">Growth</span>
            </h3>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              A timeline of our evolution from a small capsule collection to international recognition.
            </p>
          </div>

          {/* Interactive Timeline */}
          <div className="relative max-w-4xl mx-auto">
            {/* Progress line */}
            <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-gold via-brand-gold/50 to-brand-gold/20"></div>
            
            {/* Timeline items */}
            <div className="space-y-16 relative">
              {timelineData.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  className={`relative flex flex-col md:flex-row items-center ${
                    index % 2 === 0 ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline node */}
                  <button
                    onClick={() => setActiveTimeline(index)}
                    className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 z-10 ${
                      activeTimeline === index 
                        ? 'bg-brand-gold border-brand-gold scale-110 shadow-lg shadow-brand-gold/30'
                        : 'bg-white border-brand-gold/40 hover:border-brand-gold hover:scale-105'
                    }`}
                  >
                    <span className="text-lg">{item.icon}</span>
                  </button>

                  {/* Content card */}
                  <div className={`flex-1 ${
                    index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16'
                  } mt-4 md:mt-0`}>
                    <div className={`bg-white p-6 rounded-2xl shadow-lg border border-gray-100 transition-all duration-300 ${
                      activeTimeline === index ? 'ring-2 ring-brand-gold/20' : 'hover:shadow-xl'
                    }`}>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-semibold text-brand-gold bg-brand-gold/10 px-3 py-1 rounded-full">
                          {item.year}
                        </span>
                        <span className="text-2xl">{item.icon}</span>
                      </div>
                      <h4 className="text-xl font-bold text-gray-900 mb-2">
                        {item.title}
                      </h4>
                      <p className="text-gray-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Navigation dots */}
          <div className="flex justify-center gap-3 mt-12">
            {timelineData.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveTimeline(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  activeTimeline === index 
                    ? 'bg-brand-gold w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to milestone ${index + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}