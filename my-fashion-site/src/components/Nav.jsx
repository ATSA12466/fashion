// src/components/Nav.jsx
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FaBars, 
  FaTimes, 
  FaChevronDown, 
  FaCalendarAlt, 
  FaShoppingBag, 
  FaUser, 
  FaPhoneAlt,
  FaSearch,
  FaHeart,
  FaInstagram,
  FaFacebook,
  FaPinterest,
  FaTwitter
} from "react-icons/fa";

const navItems = [
  { label: "Home", href: "#", icon: null },
  { 
    label: "Collections", 
    href: "#collections",
    submenu: [
      { label: "Eclipse Collection", href: "#eclipse", season: "AW 2024" },
      { label: "Royal Silk", href: "#royal-silk", season: "SS 2024" },
      { label: "Urban Muse", href: "#urban-muse", season: "FW 2024" },
      { label: "All Collections", href: "#collections", featured: true },
    ]
  },
  { 
    label: "About Us", 
    href: "#about",
    submenu: [
      { label: "Our Story", href: "#about" },
      { label: "Craftsmanship", href: "#craftsmanship" },
      { label: "Behind the Scenes", href: "#bts" },
      { label: "Meet the Team", href: "#team" },
    ]
  },
  { label: "Fabric Library", href: "#fabrics" },
  { 
    label: "Services", 
    href: "#services",
    submenu: [
      { label: "Custom Couture", href: "#custom" },
      { label: "Bridal Wear", href: "#bridal" },
      { label: "Alterations", href: "#alterations" },
      { label: "Personal Styling", href: "#styling" },
      { label: "Made-to-Order", href: "#mto" },
    ]
  },
  { label: "Client Stories", href: "#testimonials" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [cartCount, setCartCount] = useState(3);
  const [wishlistCount, setWishlistCount] = useState(5);
  const dropdownRef = useRef(null);
  const searchRef = useRef(null);

  // Detect scroll to change navbar background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log("Searching for:", searchQuery);
      setSearchQuery("");
      setSearchOpen(false);
    }
  };

  const NavDropdown = ({ item }) => (
    <div className="relative group">
      <button
        className="flex items-center gap-1 hover:text-brand-gold transition-colors"
        onMouseEnter={() => setActiveDropdown(item.label)}
        onClick={() => setActiveDropdown(activeDropdown === item.label ? null : item.label)}
      >
        {item.label}
        <FaChevronDown className={`w-3 h-3 transition-transform ${
          activeDropdown === item.label ? "rotate-180" : ""
        }`} />
      </button>
      
      <AnimatePresence>
        {activeDropdown === item.label && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 mt-2 w-64 bg-white shadow-2xl rounded-lg overflow-hidden border border-gray-100 z-50"
            ref={dropdownRef}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <div className="py-2">
              {item.submenu.map((subItem, index) => (
                <a
                  key={index}
                  href={subItem.href}
                  className={`block px-4 py-3 hover:bg-gray-50 transition-colors ${
                    subItem.featured ? "bg-brand-gold/5 border-t border-gray-100" : ""
                  }`}
                  onClick={() => setActiveDropdown(null)}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{subItem.label}</span>
                    {subItem.season && (
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {subItem.season}
                      </span>
                    )}
                  </div>
                  {subItem.featured && (
                    <span className="text-xs text-brand-gold mt-1 block">Featured Collection</span>
                  )}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <>
      <header
        className={`
          fixed top-0 left-0 w-full z-50 transition-all duration-500
          ${scrolled 
            ? "bg-white/95 backdrop-blur-lg shadow-lg border-b border-gray-100" 
            : "bg-white"
          }
        `}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            
            {/* LOGO */}
            <motion.a
              href="#"
              className="flex items-center gap-3 group"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-gold to-amber-200 flex items-center justify-center">
                  <span className="text-white font-bold text-xl">A</span>
                </div>
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-brand-gold"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                />
              </div>
              <div className="hidden md:block">
                <div className="font-display text-xl font-bold tracking-tight">Name</div>
                <div className="text-xs text-gray-500 tracking-widest">LUXURY COUTURE</div>
              </div>
            </motion.a>

            {/* DESKTOP MENU */}
            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item, index) => (
                item.submenu ? (
                  <NavDropdown key={index} item={item} />
                ) : (
                  <a
                    key={index}
                    href={item.href}
                    className="text-sm font-medium text-gray-700 hover:text-brand-gold transition-colors"
                  >
                    {item.label}
                  </a>
                )
              ))}
            </nav>

            {/* ACTION BUTTONS */}
            <div className="flex items-center gap-4">
              {/* Search */}
              <div className="relative" ref={searchRef}>
                <button
                  onClick={() => setSearchOpen(!searchOpen)}
                  className="p-2 hover:text-brand-gold transition-colors"
                  aria-label="Search"
                >
                  <FaSearch className="w-5 h-5" />
                </button>
                
                <AnimatePresence>
                  {searchOpen && (
                    <motion.form
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 300 }}
                      exit={{ opacity: 0, width: 0 }}
                      onSubmit={handleSearch}
                      className="absolute right-0 top-full mt-2 bg-white shadow-xl rounded-lg overflow-hidden border border-gray-200"
                    >
                      <div className="flex">
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search collections, fabrics..."
                          className="flex-1 px-4 py-3 outline-none"
                          autoFocus
                        />
                        <button
                          type="submit"
                          className="px-4 bg-brand-gold text-white hover:bg-brand-gold/90 transition-colors"
                          aria-label="Submit search"
                        >
                          <FaSearch className="w-5 h-5" />
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>

              {/* Wishlist */}
              <button className="p-2 relative hover:text-brand-gold transition-colors" aria-label="Wishlist">
                <FaHeart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Cart */}
              <button className="p-2 relative hover:text-brand-gold transition-colors" aria-label="Shopping cart">
                <FaShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-brand-gold text-white text-xs rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Profile */}
              <button className="p-2 hover:text-brand-gold transition-colors" aria-label="Account">
                <FaUser className="w-5 h-5" />
              </button>

              {/* Book Button */}
              <motion.a
                href="#booking"
                className="hidden md:flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-brand-gold to-amber-200 text-black font-semibold rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaCalendarAlt className="w-4 h-4" />
                <span>Book</span>
              </motion.a>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setOpen(true)}
                className="lg:hidden p-2 hover:text-brand-gold transition-colors"
                aria-label="Open menu"
              >
                <FaBars className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-gold via-amber-200 to-brand-gold opacity-50" />
      </header>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
            onClick={() => setOpen(false)}
          >
            {/* SLIDE IN MENU */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="sticky top-0 bg-white border-b border-gray-100 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-gold to-amber-200 flex items-center justify-center">
                      <span className="text-white font-bold text-xl">A</span>
                    </div>
                    <div>
                      <div className="font-display text-xl font-bold">My Fashion Site</div>
                      <div className="text-xs text-gray-500">LUXURY COUTURE</div>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => setOpen(false)}
                    className="p-2 hover:text-brand-gold transition-colors"
                    aria-label="Close menu"
                  >
                    <FaTimes className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Search Bar */}
              <div className="p-6 border-b border-gray-100">
                <form onSubmit={handleSearch} className="relative">
                  <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search collections, fabrics..."
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-lg border border-gray-200 focus:outline-none focus:border-brand-gold"
                  />
                </form>
              </div>

              {/* Navigation */}
              <div className="p-6">
                <nav className="space-y-1">
                  {navItems.map((item, index) => (
                    <div key={index}>
                      {item.submenu ? (
                        <div className="space-y-1">
                          <button
                            onClick={() => setActiveDropdown(
                              activeDropdown === item.label ? null : item.label
                            )}
                            className="flex items-center justify-between w-full py-3 text-left font-medium text-gray-900 hover:text-brand-gold transition-colors"
                          >
                            <span>{item.label}</span>
                            <FaChevronDown className={`w-4 h-4 transition-transform ${
                              activeDropdown === item.label ? "rotate-180" : ""
                            }`} />
                          </button>
                          
                          <AnimatePresence>
                            {activeDropdown === item.label && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                              >
                                <div className="pl-4 space-y-1">
                                  {item.submenu.map((subItem, subIndex) => (
                                    <a
                                      key={subIndex}
                                      href={subItem.href}
                                      onClick={() => setOpen(false)}
                                      className="block py-2 text-gray-600 hover:text-brand-gold transition-colors"
                                    >
                                      <div className="flex justify-between items-center">
                                        <span>{subItem.label}</span>
                                        {subItem.season && (
                                          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                                            {subItem.season}
                                          </span>
                                        )}
                                      </div>
                                    </a>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <a
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="block py-3 font-medium text-gray-900 hover:text-brand-gold transition-colors"
                        >
                          {item.label}
                        </a>
                      )}
                    </div>
                  ))}
                </nav>
              </div>

              {/* Quick Actions */}
              <div className="p-6 border-t border-gray-100">
                <div className="grid grid-cols-2 gap-4">
                  <a
                    href="#booking"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-brand-gold to-amber-200 text-black font-semibold rounded-lg hover:shadow-lg transition-all"
                  >
                    <FaCalendarAlt className="w-4 h-4" />
                    Book Now
                  </a>
                  <a
                    href="tel:+233591940822"
                    className="flex items-center justify-center gap-2 px-4 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-all"
                  >
                    <FaPhoneAlt className="w-4 h-4" />
                    Call Us
                  </a>
                </div>
              </div>

              {/* Account & Cart */}
              <div className="p-6 border-t border-gray-100">
                <div className="flex justify-between items-center">
                  <a href="#" className="flex items-center gap-2 text-gray-700 hover:text-brand-gold transition-colors">
                    <FaUser className="w-5 h-5" />
                    <span>My Account</span>
                  </a>
                  <div className="flex items-center gap-4">
                    <a href="#" className="relative">
                      <FaHeart className="w-5 h-5 text-gray-700 hover:text-brand-gold transition-colors" />
                      {wishlistCount > 0 && (
                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                          {wishlistCount}
                        </span>
                      )}
                    </a>
                    <a href="#" className="relative">
                      <FaShoppingBag className="w-5 h-5 text-gray-700 hover:text-brand-gold transition-colors" />
                      {cartCount > 0 && (
                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-gold text-white text-xs rounded-full flex items-center justify-center">
                          {cartCount}
                        </span>
                      )}
                    </a>
                  </div>
                </div>
              </div>

              {/* Social & Contact */}
              <div className="p-6 border-t border-gray-100 bg-gray-50">
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Contact</h4>
                  <div className="space-y-2 text-gray-600">
                    <a href="mailto:hello@textile.com" className="block hover:text-brand-gold transition-colors">
                      hello@textile.com
                    </a>
                    <a href="tel:+233591940822" className="block hover:text-brand-gold transition-colors">
                      +233 591 940 822
                    </a>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Follow Us</h4>
                  <div className="flex gap-3">
                    <a href="#" className="p-2 bg-white rounded-lg hover:bg-brand-gold hover:text-white transition-colors">
                      <FaInstagram className="w-5 h-5" />
                    </a>
                    <a href="#" className="p-2 bg-white rounded-lg hover:bg-brand-gold hover:text-white transition-colors">
                      <FaFacebook className="w-5 h-5" />
                    </a>
                    <a href="#" className="p-2 bg-white rounded-lg hover:bg-brand-gold hover:text-white transition-colors">
                      <FaPinterest className="w-5 h-5" />
                    </a>
                    <a href="#" className="p-2 bg-white rounded-lg hover:bg-brand-gold hover:text-white transition-colors">
                      <FaTwitter className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="p-6 bg-gray-900 text-white">
                <div className="text-center">
                  <FaCalendarAlt className="w-5 h-5 text-brand-gold mx-auto mb-2" />
                  <p className="text-sm text-gray-300">Experience the Art of Couture</p>
                  <p className="text-xs text-gray-400 mt-2">© {new Date().getFullYear()} My Fashion Site. All rights reserved.</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Indicator */}
      <div className="fixed top-0 left-0 right-0 z-30 h-1">
        <motion.div
          className="h-full bg-gradient-to-r from-brand-gold via-amber-200 to-brand-gold"
          style={{ scaleX: scrolled ? 1 : 0 }}
          transition={{ type: "spring", stiffness: 100 }}
        />
      </div>
    </>
  );
}