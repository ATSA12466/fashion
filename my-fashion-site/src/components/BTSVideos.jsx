// src/components/BTSVideos.jsx
import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X, ChevronLeft, ChevronRight, Volume2, VolumeX, Maximize, Heart, Share2, Download } from "lucide-react";

const videoData = [
  {
    id: 1,
    label: "Sewing & Handwork",
    description: "Watch as expert hands transform fabric into couture with meticulous stitching techniques.",
    duration: "2:45",
    src: "https://via.placeholder.com/900x600?text=Sewing+Atelier",
    videoSrc: "https://assets.mixkit.co/videos/preview/mixkit-artisan-tailor-making-a-suit-1760-large.mp4",
    thumbnail: "https://via.placeholder.com/900x600/4A5568/FFFFFF?text=Sewing+Process",
    category: "Craftsmanship",
    likes: 124,
    views: "2.4K",
    date: "2 weeks ago"
  },
  {
    id: 2,
    label: "Pattern Cutting",
    description: "The precise art of pattern making, where designs come to life on paper before fabric.",
    duration: "3:20",
    src: "https://via.placeholder.com/900x600?text=Cutting+Process",
    videoSrc: "https://assets.mixkit.co/videos/preview/mixkit-artisan-cutting-fabric-with-scissors-1762-large.mp4",
    thumbnail: "https://via.placeholder.com/900x600/4A5568/FFFFFF?text=Pattern+Making",
    category: "Design Process",
    likes: 89,
    views: "1.8K",
    date: "3 weeks ago"
  },
  {
    id: 3,
    label: "Fitting Session",
    description: "Witness the crucial fitting process that ensures perfect drape and silhouette.",
    duration: "4:15",
    src: "https://via.placeholder.com/900x600?text=Fitting+Session",
    videoSrc: "https://assets.mixkit.co/videos/preview/mixkit-model-walking-in-a-fashion-show-4850-large.mp4",
    thumbnail: "https://via.placeholder.com/900x600/4A5568/FFFFFF?text=Fitting+Session",
    category: "Client Experience",
    likes: 156,
    views: "3.2K",
    date: "1 week ago"
  },
  {
    id: 4,
    label: "Embroidery Artistry",
    description: "Intricate hand embroidery with gold thread and precious stones on couture pieces.",
    duration: "5:30",
    src: "https://via.placeholder.com/900x600?text=Embroidery+Work",
    videoSrc: "https://assets.mixkit.co/videos/preview/mixkit-hands-embroidering-a-fabric-1761-large.mp4",
    thumbnail: "https://via.placeholder.com/900x600/4A5568/FFFFFF?text=Embroidery",
    category: "Decoration",
    likes: 210,
    views: "4.1K",
    date: "4 days ago"
  },
  {
    id: 5,
    label: "Fabric Selection",
    description: "Curating premium fabrics from around the world for our seasonal collections.",
    duration: "2:10",
    src: "https://via.placeholder.com/900x600?text=Fabric+Selection",
    videoSrc: "https://assets.mixkit.co/videos/preview/mixkit-woman-touching-silk-fabrics-in-a-store-3949-large.mp4",
    thumbnail: "https://via.placeholder.com/900x600/4A5568/FFFFFF?text=Fabric+Selection",
    category: "Materials",
    likes: 78,
    views: "1.5K",
    date: "1 month ago"
  },
  {
    id: 6,
    label: "Final Touches",
    description: "The delicate finishing touches that elevate a garment from made to masterpiece.",
    duration: "3:45",
    src: "https://via.placeholder.com/900x600?text=Finishing+Touches",
    videoSrc: "https://assets.mixkit.co/videos/preview/mixkit-artisan-polishing-a-leather-bag-1763-large.mp4",
    thumbnail: "https://via.placeholder.com/900x600/4A5568/FFFFFF?text=Finishing",
    category: "Quality Control",
    likes: 134,
    views: "2.7K",
    date: "2 months ago"
  }
];

export default function BTSVideos() {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(1);
  const [likedVideos, setLikedVideos] = useState(new Set());
  const videoRef = useRef(null);

  const categories = ["All", "Craftsmanship", "Design Process", "Client Experience", "Decoration", "Materials", "Quality Control"];

  const filteredVideos = activeCategory === "All" 
    ? videoData 
    : videoData.filter(video => video.category === activeCategory);

  const handleVideoSelect = (video) => {
    setSelectedVideo(video);
    setIsPlaying(true);
    document.body.style.overflow = 'hidden';
  };

  const closeVideo = () => {
    setSelectedVideo(null);
    setIsPlaying(false);
    document.body.style.overflow = 'unset';
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleLike = (videoId) => {
    const newLiked = new Set(likedVideos);
    if (newLiked.has(videoId)) {
      newLiked.delete(videoId);
    } else {
      newLiked.add(videoId);
    }
    setLikedVideos(newLiked);
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleSeek = (e) => {
    const rect = e.target.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    if (videoRef.current) {
      videoRef.current.currentTime = percent * videoRef.current.duration;
    }
  };

  const handleShare = async (video) => {
    const shareData = {
      title: video.label,
      text: video.description,
      url: window.location.href,
    };
    
    try {
      await navigator.share(shareData);
    } catch (err) {
      // Fallback: Copy to clipboard
      await navigator.clipboard.writeText(`${video.label} - ${window.location.href}`);
      alert("Link copied to clipboard!");
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      } else if (videoRef.current.webkitRequestFullscreen) {
        videoRef.current.webkitRequestFullscreen();
      }
    }
  };

  return (
    <section id="bts" className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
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
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-brand-gold/10 text-brand-gold rounded-full text-sm font-medium mb-6">
            <Play className="w-4 h-4" />
            Process & Craft
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Behind the <span className="text-brand-gold">Scenes</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Step inside our shop where fabric becomes art. Watch our artisans transform 
            sketches into couture masterpieces through meticulous craftsmanship.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? "bg-brand-gold text-white shadow-lg shadow-brand-gold/25"
                  : "bg-white text-gray-700 border border-gray-200 hover:border-brand-gold/50"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map((video, i) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              {/* Video Thumbnail */}
              <div 
                className="relative aspect-video overflow-hidden cursor-pointer"
                onClick={() => handleVideoSelect(video)}
              >
                <img
                  src={video.thumbnail}
                  alt={video.label}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-6 h-6 text-gray-900 ml-1" />
                  </div>
                </div>

                {/* Duration Badge */}
                <div className="absolute top-4 right-4 bg-black/75 text-white px-3 py-1 rounded-full text-xs font-medium">
                  {video.duration}
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4 bg-brand-gold text-white px-3 py-1 rounded-full text-xs font-medium">
                  {video.category}
                </div>
              </div>

              {/* Video Info */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-display font-bold text-gray-900 group-hover:text-brand-gold transition-colors">
                    {video.label}
                  </h3>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleLike(video.id);
                    }}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                    aria-label={likedVideos.has(video.id) ? "Unlike video" : "Like video"}
                  >
                    <Heart className={`w-5 h-5 ${likedVideos.has(video.id) ? 'fill-red-500 text-red-500' : ''}`} />
                  </button>
                </div>
                
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {video.description}
                </p>

                {/* Stats */}
                <div className="flex items-center justify-between text-sm text-gray-500 pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-4">
                    <span className="flex items-center gap-1">
                      <Play className="w-4 h-4" />
                      {video.views}
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="w-4 h-4" />
                      {video.likes + (likedVideos.has(video.id) ? 1 : 0)}
                    </span>
                  </div>
                  <span>{video.date}</span>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => handleVideoSelect(video)}
                    className="flex-1 py-2.5 bg-brand-gold text-white rounded-lg font-medium hover:bg-brand-gold/90 transition flex items-center justify-center gap-2"
                  >
                    <Play className="w-4 h-4" />
                    Watch Now
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleShare(video);
                    }}
                    className="p-2.5 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
                    aria-label="Share video"
                  >
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 pt-16 border-t border-gray-200"
        >
          {[
            { value: "500+", label: "Hours of Craftsmanship" },
            { value: "6K+", label: "Video Views" },
            { value: "150+", label: "Process Steps Documented" },
            { value: "24/7", label: "Exclusive Access" }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-3xl font-bold text-brand-gold mb-2">{stat.value}</p>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Newsletter CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 bg-gradient-to-r from-brand-gold/10 to-brand-gold/5 rounded-2xl p-8 text-center border border-brand-gold/20"
        >
          <h3 className="text-2xl font-display font-bold mb-3">
            Want Exclusive Behind-the-Scenes Content?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Join our inner circle for monthly studio diaries, artisan interviews, 
            and early access to new collections.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 outline-none transition"
            />
            <button className="px-6 py-3 bg-brand-gold text-white rounded-lg font-medium hover:bg-brand-gold/90 transition">
              Subscribe
            </button>
          </div>
        </motion.div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={closeVideo}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-4xl bg-black rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Video Player */}
              <div className="relative aspect-video">
                <video
                  ref={videoRef}
                  src={selectedVideo.videoSrc}
                  className="w-full h-full object-cover"
                  onTimeUpdate={handleTimeUpdate}
                  onEnded={() => setIsPlaying(false)}
                  autoPlay
                  loop
                />
                
                {/* Custom Controls */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4">
                  {/* Progress Bar */}
                  <div 
                    className="h-1 bg-gray-600 rounded-full mb-4 cursor-pointer"
                    onClick={handleSeek}
                  >
                    <div 
                      className="h-full bg-brand-gold rounded-full transition-all"
                      style={{ width: `${(currentTime / (videoRef.current?.duration || 1)) * 100}%` }}
                    />
                  </div>

                  {/* Control Buttons */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <button
                        onClick={togglePlay}
                        className="text-white hover:text-brand-gold transition"
                        aria-label={isPlaying ? "Pause" : "Play"}
                      >
                        {isPlaying ? (
                          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                            <div className="w-3 h-8 bg-white rounded-sm mx-1"></div>
                          </div>
                        ) : (
                          <div className="w-10 h-10 bg-brand-gold rounded-full flex items-center justify-center">
                            <Play className="w-5 h-5 text-white ml-0.5" />
                          </div>
                        )}
                      </button>
                      
                      <button
                        onClick={toggleMute}
                        className="text-white hover:text-brand-gold transition"
                        aria-label={isMuted ? "Unmute" : "Mute"}
                      >
                        {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
                      </button>

                      <div className="text-white text-sm">
                        {formatTime(currentTime)} / {selectedVideo.duration}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={handleFullscreen}
                        className="text-white hover:text-brand-gold transition"
                        aria-label="Fullscreen"
                      >
                        <Maximize className="w-6 h-6" />
                      </button>
                      
                      <button
                        onClick={() => handleShare(selectedVideo)}
                        className="text-white hover:text-brand-gold transition"
                        aria-label="Share"
                      >
                        <Share2 className="w-6 h-6" />
                      </button>
                      
                      <button
                        onClick={closeVideo}
                        className="text-white hover:text-brand-gold transition ml-2"
                        aria-label="Close"
                      >
                        <X className="w-6 h-6" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Video Info in Modal */}
              <div className="p-6 bg-gray-900">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{selectedVideo.label}</h3>
                    <div className="flex items-center gap-4 text-gray-300">
                      <span className="px-3 py-1 bg-brand-gold/20 text-brand-gold rounded-full text-sm">
                        {selectedVideo.category}
                      </span>
                      <span>{selectedVideo.views} views</span>
                      <span>{selectedVideo.date}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleLike(selectedVideo.id)}
                    className="text-white hover:text-red-500 transition-colors"
                    aria-label={likedVideos.has(selectedVideo.id) ? "Unlike" : "Like"}
                  >
                    <Heart className={`w-6 h-6 ${likedVideos.has(selectedVideo.id) ? 'fill-red-500 text-red-500' : ''}`} />
                  </button>
                </div>
                
                <p className="text-gray-300 mb-4">{selectedVideo.description}</p>
                
                <div className="flex gap-3">
                  <button
                    onClick={() => handleShare(selectedVideo)}
                    className="px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-800 transition flex items-center gap-2"
                  >
                    <Share2 className="w-4 h-4" />
                    Share
                  </button>
                  <button
                    onClick={handleFullscreen}
                    className="px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-800 transition flex items-center gap-2"
                  >
                    <Maximize className="w-4 h-4" />
                    Fullscreen
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}