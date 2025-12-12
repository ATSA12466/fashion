// src/components/ShopMock.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";

// Product data - could be moved to a separate file
const PRODUCTS = [
  { 
    id: 1,
    title: "Wrap Dress", 
    price: "$220", 
    img: "https://via.placeholder.com/700x900?text=Wrap+Dress",
    status: "Available",
    category: "Dresses",
    description: "Elegant wrap dress with adjustable fit"
  },
  { 
    id: 2,
    title: "Structured Blazer", 
    price: "$340", 
    img: "https://via.placeholder.com/700x900?text=Blazer",
    status: "Low Stock",
    category: "Outerwear",
    description: "Tailored blazer for professional settings"
  },
  { 
    id: 3,
    title: "Evening Gown", 
    price: "$480", 
    img: "https://via.placeholder.com/700x900?text=Evening+Gown",
    status: "Pre-Order",
    category: "Dresses",
    description: "Floor-length gown for special occasions"
  },
  { 
    id: 4,
    title: "Silk Camisole", 
    price: "$160", 
    img: "https://via.placeholder.com/700x900?text=Silk+Cami",
    status: "Available",
    category: "Tops",
    description: "Luxurious silk camisole"
  },
];

// Status color mapping
const STATUS_COLORS = {
  "Available": "bg-green-500",
  "Low Stock": "bg-yellow-500",
  "Pre-Order": "bg-blue-500",
  "Sold Out": "bg-red-500"
};

// Status text colors for better contrast
const STATUS_TEXT_COLORS = {
  "Available": "text-white",
  "Low Stock": "text-gray-900",
  "Pre-Order": "text-white",
  "Sold Out": "text-white"
};

// Product Card Component
const ProductCard = ({ product, index }) => {
  const [imageError, setImageError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const fallbackImage = "https://via.placeholder.com/700x900?text=Fashion+Item";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl overflow-hidden relative cursor-pointer transition-shadow duration-300"
      role="article"
      aria-label={`Product: ${product.title}`}
    >
      {/* Product Image Container */}
      <div className="relative h-[420px] overflow-hidden">
        {/* Product Image */}
        <img
          src={imageError ? fallbackImage : product.img}
          alt={product.title}
          className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
          onError={() => setImageError(true)}
          onLoad={(e) => {
            // Add loaded class for fade-in effect
            e.target.classList.add('opacity-100');
          }}
          style={{ opacity: 0 }}
        />

        {/* Status Badge */}
        <div 
          className={`absolute top-4 left-4 ${
            STATUS_COLORS[product.status] || "bg-gray-500"
          } ${
            STATUS_TEXT_COLORS[product.status] || "text-white"
          } text-xs font-medium px-3 py-1.5 rounded-full backdrop-blur-sm bg-opacity-90 transition-all duration-300 ${
            isHovered ? "scale-105" : ""
          }`}
          aria-label={`Status: ${product.status}`}
        >
          {product.status}
        </div>

        {/* Hover Overlay with Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Quick Actions on Hover */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isHovered ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
          className="absolute bottom-6 left-0 right-0 px-4 flex justify-between items-center"
        >
          <button
            className="flex-1 mx-2 px-5 py-3 bg-white text-gray-900 rounded-full shadow-lg font-medium hover:bg-gray-50 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2"
            aria-label={`View details for ${product.title}`}
          >
            Quick View
          </button>
          <button
            className="flex-1 mx-2 px-5 py-3 bg-black text-white rounded-full shadow-lg font-medium hover:bg-gray-800 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
            aria-label={`Add ${product.title} to cart`}
          >
            Add to Cart
          </button>
        </motion.div>
      </div>

      {/* Product Info */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-gray-900 group-hover:text-gray-700 transition-colors">
              {product.title}
            </h3>
            <p className="text-sm text-gray-500 mt-1">{product.category}</p>
          </div>
          <span className="text-xl font-bold text-gray-900">{product.price}</span>
        </div>
        
        <p className="text-gray-600 text-sm mt-3 line-clamp-2">
          {product.description}
        </p>
        
        {/* Product Rating (Optional) */}
        <div className="flex items-center mt-4">
          <div className="flex text-yellow-400">
            {"★".repeat(5)}
          </div>
          <span className="text-sm text-gray-500 ml-2">(24 reviews)</span>
        </div>
      </div>
    </motion.div>
  );
};

// Main Component
export default function ShopMock() {
  const [filter, setFilter] = useState("All");

  // Filter products (example functionality)
  const filteredProducts = PRODUCTS.filter(product => 
    filter === "All" || product.category === filter
  );

  return (
    <section 
      id="shop" 
      className="py-24 bg-gradient-to-b from-gray-50 to-white"
      aria-labelledby="shop-heading"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-black text-white text-sm font-medium rounded-full mb-6">
            New Collection
          </span>
          
          <h2 
            id="shop-heading"
            className="text-5xl font-display font-bold mb-6 text-gray-900"
          >
            Curated Collection
          </h2>
          
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-10">
            Discover timeless pieces crafted with attention to detail and sustainable materials.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {["All", "Dresses", "Outerwear", "Tops"].map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  filter === category
                    ? "bg-black text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
                aria-pressed={filter === category}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Product Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product, index) => (
            <ProductCard 
              key={product.id}
              product={product}
              index={index}
            />
          ))}
        </div>

        {/* Load More / View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <button
            className="px-8 py-3 border-2 border-black text-black rounded-full font-medium hover:bg-black hover:text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
            aria-label="View all products"
          >
            View All Products
          </button>
          
          <p className="text-gray-500 text-sm mt-6">
            Showing {filteredProducts.length} of {PRODUCTS.length} products
          </p>
        </motion.div>
      </div>
    </section>
  );
}