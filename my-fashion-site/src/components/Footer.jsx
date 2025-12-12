import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  FaInstagram, 
  FaPinterest, 
  FaLinkedin, 
  FaArrowUp,
  FaExternalLinkAlt 
} from "react-icons/fa";
import { FiMail, FiPhone } from "react-icons/fi";

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const quickLinks = [
    { label: "Bridal", href: "#bridal" },
    { label: "Evening Wear", href: "#evening" },
    { label: "Ready-to-Wear", href: "#shop" },
    { label: "Custom Design", href: "#custom" },
    { label: "Our Process", href: "#process" },
    { label: "About", href: "#about" },
  ];

  const socialLinks = [
    { icon: <FaInstagram />, href: "https://instagram.com", label: "Instagram" },
    { icon: <FaPinterest />, href: "https://pinterest.com", label: "Pinterest" },
    { icon: <FaLinkedin />, href: "https://linkedin.com", label: "LinkedIn" },
  ];

  const contactInfo = [
    { icon: <FiMail />, text: "hello@luxefashion.com" },
    { icon: <FiPhone />, text: "+1 (555) 123-4567" },
  ];

  return (
    <footer className="bg-black text-white pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-display font-bold mb-2">Luxe Fashion</h2>
              <p className="text-gray-400 text-sm max-w-xs">
                Crafting timeless elegance through sustainable luxury and bespoke design.
              </p>
            </div>
            
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">
                Contact Us
              </h3>
              {contactInfo.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-gray-400 hover:text-white transition">
                  {item.icon}
                  <span className="text-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Collections</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition flex items-center gap-2 group"
                  >
                    <span>{link.label}</span>
                    <FaExternalLinkAlt className="w-3 h-3 opacity-0 group-hover:opacity-100 transition" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Stay Inspired</h3>
            <p className="text-gray-400 mb-4 text-sm">
              Subscribe for exclusive previews, styling guides, and early access to new collections.
            </p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg focus:outline-none focus:border-white transition"
              />
              <button
                type="submit"
                className="w-full px-4 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition"
              >
                Subscribe
              </button>
            </form>
          </div>

          {/* Social & Hours */}
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold mb-6">Connect</h3>
              <div className="flex gap-4">
                {socialLinks.map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="w-12 h-12 flex items-center justify-center bg-gray-900 rounded-full hover:bg-gray-800 transition group"
                    aria-label={social.label}
                  >
                    <span className="text-xl group-hover:scale-110 transition">
                      {social.icon}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">
                Studio Hours
              </h3>
              <div className="space-y-2 text-sm text-gray-400">
                <p>Monday - Friday: 9AM - 6PM</p>
                <p>Saturday: 10AM - 4PM</p>
                <p>Sunday: Appointment Only</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-500 text-sm">
            © {currentYear} Luxe Fashion. All rights reserved.
          </div>
          
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <a href="/privacy" className="hover:text-white transition">Privacy Policy</a>
            <a href="/terms" className="hover:text-white transition">Terms of Service</a>
            <a href="/accessibility" className="hover:text-white transition">Accessibility</a>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ 
          opacity: showScrollTop ? 1 : 0, 
          scale: showScrollTop ? 1 : 0.8 
        }}
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-40 w-12 h-12 bg-white text-black rounded-full shadow-2xl flex items-center justify-center hover:bg-gray-100 transition"
        aria-label="Scroll to top"
      >
        <FaArrowUp className="w-5 h-5" />
      </motion.button>
    </footer>
  );
}