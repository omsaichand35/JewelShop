import React, { useState, useEffect, useRef } from "react";
import { JewelryItem } from "../types";
import { Search, Eye, Heart, ShoppingBag, X, FileText, Sparkles, Scale, Camera, Film, Image as ImageIcon, MessageCircle, Share2, Mail, Check, Copy } from "lucide-react";
import { formatINR } from "../utils";

interface ShowcaseGridProps {
  onAddToCart: (item: JewelryItem, engraving?: string) => void;
  onAddToFavorites: (item: JewelryItem) => void;
  favorites: string[];
  products: JewelryItem[];
}

export default function ShowcaseGrid({
  onAddToCart,
  onAddToFavorites,
  favorites,
  products,
}: ShowcaseGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedMetal, setSelectedMetal] = useState<string>("all");
  const [selectedStone, setSelectedStone] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("featured");
  
  // Selected item modal
  const [detailItem, setDetailItem] = useState<JewelryItem | null>(null);
  const [modalEngraving, setModalEngraving] = useState<string>("");
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [activeMediaTab, setActiveMediaTab] = useState<"gallery" | "tryon" | "video">("gallery");

  // Boutique enquiry and sharing states
  const [showEnquiryForm, setShowEnquiryForm] = useState<boolean>(false);
  const [enquiryName, setEnquiryName] = useState<string>("");
  const [enquiryPhone, setEnquiryPhone] = useState<string>("");
  const [enquiryEmail, setEnquiryEmail] = useState<string>("");
  const [enquiryMessage, setEnquiryMessage] = useState<string>("");
  const [enquirySubmitted, setEnquirySubmitted] = useState<boolean>(false);
  const [shareCopied, setShareCopied] = useState<boolean>(false);

  // Try on simulation state
  const [tryOnModel, setTryOnModel] = useState<string>("model1");
  const tryOnActive = activeMediaTab === "tryon";
  const [tryOnX, setTryOnX] = useState<number>(50); // percentage coordinates
  const [tryOnY, setTryOnY] = useState<number>(50);
  const [tryOnScale, setTryOnScale] = useState<number>(100);
  const [tryOnRotate, setTryOnRotate] = useState<number>(0);

  // Auto-reset image index and active media tab when viewing a new item
  useEffect(() => {
    setActiveImageIndex(0);
    setActiveMediaTab("gallery");
    setShowEnquiryForm(false);
    setEnquirySubmitted(false);
    setShareCopied(false);
    setEnquiryName("");
    setEnquiryPhone("");
    setEnquiryEmail("");
    setEnquiryMessage("");
  }, [detailItem?.id]);

  // Live video stream state
  const [stream, setStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Handle live webcam request/release
  useEffect(() => {
    let activeStream: MediaStream | null = null;
    if (tryOnActive && tryOnModel === "camera") {
      navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: 640, height: 480 } })
        .then((s) => {
          activeStream = s;
          setStream(s);
          if (videoRef.current) {
            videoRef.current.srcObject = s;
          }
        })
        .catch((err) => {
          console.error("Camera access failed:", err);
          // Fall back to first model if denied/unavailable
          setTryOnModel("model1");
        });
    } else {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
        setStream(null);
      }
    }
    return () => {
      if (activeStream) {
        activeStream.getTracks().forEach(track => track.stop());
      }
    };
  }, [tryOnActive, tryOnModel]);

  // Filter items
  const filteredItems = products.filter((item) => {
    let matchesCategory = false;
    if (selectedCategory === "all") {
      matchesCategory = true;
    } else if (selectedCategory === "Silver Jewellery") {
      matchesCategory = item.metal.toLowerCase().includes("silver") || item.category === "Silver Jewellery";
    } else if (selectedCategory === "Diamond Jewellery") {
      matchesCategory = item.gemstone.toLowerCase().includes("diamond") || item.category === "Diamond Jewellery";
    } else {
      const itemCat = item.category.toLowerCase().trim();
      const selCat = selectedCategory.toLowerCase().trim();
      matchesCategory = itemCat === selCat || 
                        itemCat + "s" === selCat || 
                        selCat + "s" === itemCat ||
                        (selCat === "rings" && itemCat === "ring") ||
                        (selCat === "necklaces" && itemCat === "necklace") ||
                        (selCat === "earrings" && itemCat === "earring") ||
                        (selCat === "bracelets" && itemCat === "bracelet") ||
                        (selCat === "bangles" && itemCat === "bangle");
    }
    const matchesMetal = selectedMetal === "all" || item.metal.toLowerCase().includes(selectedMetal.toLowerCase());
    const matchesStone = selectedStone === "all" || item.gemstone.toLowerCase().includes(selectedStone.toLowerCase());
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesMetal && matchesStone && matchesSearch;
  });

  // Sort items
  const sortedItems = [...filteredItems].sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "carat-desc") return b.carats - a.carats;
    return 0; // Featured / Default order
  });

  const categories = [
    { id: "all", label: "All Creations" },
    { id: "Rings", label: "Rings" },
    { id: "Chains", label: "Chains" },
    { id: "Necklaces", label: "Necklaces" },
    { id: "Bangles", label: "Bangles" },
    { id: "Earrings", label: "Earrings" },
    { id: "Pendants", label: "Pendants" },
    { id: "Bracelets", label: "Bracelets" },
    { id: "Bridal Sets", label: "Bridal Sets" },
    { id: "Silver Jewellery", label: "Silver Jewellery" },
    { id: "Diamond Jewellery", label: "Diamond Jewellery" }
  ];

  const metals = [
    { id: "all", label: "All Metals" },
    { id: "yellow", label: "Yellow Gold" },
    { id: "platinum", label: "Platinum" },
    { id: "rose", label: "Rose Gold" },
  ];

  const stones = [
    { id: "all", label: "All Gems" },
    { id: "diamond", label: "Diamond" },
    { id: "sapphire", label: "Sapphire" },
    { id: "emerald", label: "Emerald" },
    { id: "ruby", label: "Ruby" },
  ];

  const modelBackgrounds: Record<string, string> = {
    model1: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400", // professional model hand/neck setup
    model2: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400", // lady portrait (for necklace/earring)
    custom: "https://images.unsplash.com/photo-1590650153855-d9e808231d41?q=80&w=400", // close up skin texture / hand placement
  };

  const handleDragTryOn = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tryOnActive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setTryOnX(Math.min(100, Math.max(0, x)));
    setTryOnY(Math.min(100, Math.max(0, y)));
  };

  return (
    <div className="py-12 bg-[#FCFBF9] text-stone-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Elite Hero Slogan */}
        <div className="text-center mb-16 relative z-10">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#b89b72] font-semibold mb-3 block">
            The Private Showcase
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl tracking-wide font-light text-stone-900 max-w-2xl mx-auto leading-tight italic">
            Curated Treasures & Fine Archives
          </h2>
          <p className="mt-4 font-serif text-xs text-stone-500 max-w-md mx-auto leading-relaxed italic">
            A masterful exploration of exquisite, hand-selected gemstones set on pure platinum or warm gold structures.
          </p>
          <div className="w-12 h-[1px] bg-stone-200 mx-auto mt-6" />
        </div>

        {/* Filters and Search Bar */}
        <div className="bg-white border border-stone-200/80 rounded-2xl p-6 mb-12 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center mb-6">
            
            {/* Search Input */}
            <div className="relative col-span-1 md:col-span-2">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-stone-400" />
              </span>
              <input
                type="text"
                placeholder="Search showroom creations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-stone-900 placeholder-stone-400 focus:outline-none focus:border-[#b89b72] text-xs font-sans transition-colors"
                id="showroom-search"
              />
            </div>

            {/* Sorting Select */}
            <div className="col-span-1">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="block w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 focus:outline-none focus:border-[#b89b72] text-xs font-sans transition-colors cursor-pointer"
                id="showroom-sort"
              >
                <option value="featured">Featured Masterpieces</option>
                <option value="price-asc">Value: Low to High</option>
                <option value="price-desc">Value: High to Low</option>
                <option value="carat-desc">Weight: High to Low (Carats)</option>
              </select>
            </div>

            {/* Total Indicator */}
            <div className="col-span-1 text-right text-xs text-stone-500 font-mono pr-2">
              Showing <span className="text-[#b89b72] font-semibold">{filteredItems.length}</span> precious pieces
            </div>

          </div>

          <div className="flex flex-col gap-4 border-t border-stone-100 pt-6">
            
            {/* Category Tags */}
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-[10px] uppercase tracking-wider text-[#b89b72] font-mono font-semibold mr-2 w-20">Category</span>
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-serif transition-all duration-300 border cursor-pointer ${
                      selectedCategory === cat.id
                        ? "bg-stone-900 text-white border-stone-900"
                        : "bg-white text-stone-500 border-stone-200 hover:text-stone-900 hover:bg-stone-50"
                    }`}
                    id={`filter-cat-${cat.id}`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Metal Selection */}
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-[10px] uppercase tracking-wider text-[#b89b72] font-mono font-semibold mr-2 w-20">Precious Metal</span>
              <div className="flex flex-wrap gap-1.5">
                {metals.map((metal) => (
                  <button
                    key={metal.id}
                    onClick={() => setSelectedMetal(metal.id)}
                    className={`px-3 py-1 rounded-lg text-xs font-sans transition-all duration-300 border cursor-pointer ${
                      selectedMetal === metal.id
                        ? "bg-stone-900 text-white border-stone-900"
                        : "bg-white text-stone-500 border-stone-200 hover:text-stone-900"
                    }`}
                    id={`filter-metal-${metal.id}`}
                  >
                    {metal.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Stone Selection */}
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-[10px] uppercase tracking-wider text-[#b89b72] font-mono font-semibold mr-2 w-20">Main Gemstone</span>
              <div className="flex flex-wrap gap-1.5">
                {stones.map((stone) => (
                  <button
                    key={stone.id}
                    onClick={() => setSelectedStone(stone.id)}
                    className={`px-3 py-1 rounded-lg text-xs font-sans transition-all duration-300 border cursor-pointer ${
                      selectedStone === stone.id
                        ? "bg-stone-900 text-white border-stone-900"
                        : "bg-white text-stone-500 border-stone-200 hover:text-stone-900"
                    }`}
                    id={`filter-stone-${stone.id}`}
                  >
                    {stone.label}
                  </button>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Grid List */}
        {sortedItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {sortedItems.map((item) => {
              const isFav = favorites.includes(item.id);
              return (
                <div
                  key={item.id}
                  className="bg-white border border-stone-200/80 rounded-none overflow-hidden hover:border-[#b89b72]/40 group transition-all duration-500 flex flex-col justify-between shadow-xs hover:shadow-md"
                  id={`showroom-card-${item.id}`}
                >
                  
                  {/* Image Container with Actions */}
                  <div className="relative aspect-square overflow-hidden bg-stone-50">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 brightness-[0.98]"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Light gradient shadow on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Luxury Badges overlay */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                      <span className="px-2.5 py-1 bg-white/95 border border-stone-150 rounded-none text-[9px] uppercase tracking-widest font-mono text-stone-600 font-medium">
                        {item.metal}
                      </span>
                    </div>

                    {/* Action Panel */}
                    <div className="absolute top-3 right-3 flex flex-col gap-2">
                      <button
                        onClick={() => onAddToFavorites(item)}
                        className={`p-2 rounded-none border bg-white/95 cursor-pointer backdrop-blur-xs transition-all duration-300 ${
                          isFav 
                            ? "text-[#b89b72] border-stone-200" 
                            : "text-stone-300 border-stone-200 hover:text-[#b89b72] hover:border-[#b89b72]/30"
                        }`}
                        title="Add to Wishlist"
                        id={`wishlist-card-${item.id}`}
                      >
                        <Heart size={14} className={isFav ? "fill-[#b89b72]" : ""} />
                      </button>
                    </div>

                    {/* Primary Quick View Trigger */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 w-[85%]">
                      <button
                        onClick={() => {
                          setDetailItem(item);
                          setModalEngraving("");
                        }}
                        className="w-full py-2.5 bg-stone-900 text-white hover:bg-[#b89b72] border border-transparent rounded-none text-[10px] font-sans tracking-widest uppercase flex items-center justify-center gap-1.5 cursor-pointer shadow-md transition-all duration-300"
                        id={`quickview-btn-${item.id}`}
                      >
                        <Eye size={12} />
                        View Archive
                      </button>
                    </div>

                  </div>

                  {/* Info panel */}
                  <div className="p-5 flex-1 flex flex-col justify-between bg-white">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#b89b72] font-mono font-semibold">
                        {item.gemstone} · {item.carats} Carats
                      </span>
                      <h4 className="font-serif text-[16px] font-normal text-stone-950 mt-1 leading-snug group-hover:text-[#b89b72] transition-colors italic">
                        {item.name}
                      </h4>
                      <p className="text-[11px] font-serif text-stone-500 mt-2 line-clamp-2 leading-relaxed italic">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-stone-100">
                      <span className="font-serif text-stone-900 font-medium text-sm tracking-wider">
                        {formatINR(item.price)}
                      </span>
                      <button
                        onClick={() => onAddToCart(item)}
                        className="px-3 py-1.5 border border-stone-200 text-[10px] uppercase tracking-wider text-stone-700 hover:bg-stone-900 hover:text-white hover:border-stone-900 transition-all duration-300 rounded-none cursor-pointer"
                        title="Acquire Creation"
                        id={`acquire-btn-${item.id}`}
                      >
                        Acquire
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-24 bg-stone-50 border border-dashed border-stone-200 rounded-2xl">
            <span className="text-[#b89b72]/40 text-4xl block mb-4">✧</span>
            <p className="font-serif text-lg text-stone-500">No matching creations found</p>
            <p className="text-xs text-stone-400 mt-2">Adjust your gemstone, metal, or search query to explore other creations.</p>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSelectedMetal("all");
                setSelectedStone("all");
                setSearchQuery("");
              }}
              className="mt-6 px-4 py-2 border border-stone-200 rounded-xl text-xs text-stone-700 font-serif tracking-widest uppercase hover:bg-stone-50 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Detailed Masterpiece Modal */}
        {detailItem && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-md">
            <div 
              className="relative w-full max-w-4xl bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] overflow-y-auto"
              id="showroom-detail-modal"
            >
              
              {/* Close button */}
              <button
                onClick={() => setDetailItem(null)}
                className="absolute top-4 right-4 z-10 p-2 text-stone-400 hover:text-stone-900 bg-stone-50 rounded-full cursor-pointer focus:outline-none transition-colors"
                id="close-modal-btn"
              >
                <X size={18} />
              </button>

              {/* Left Column: Multi-Image, Try-On, or Video Presentation */}
              <div className="w-full md:w-1/2 bg-stone-100 flex flex-col justify-between relative min-h-[350px] md:min-h-[500px] border-r border-stone-100">
                
                {/* Unified Media Tabs */}
                <div className="flex bg-stone-50 border-b border-stone-200 text-center text-[10px] font-mono tracking-widest uppercase">
                  <button
                    type="button"
                    onClick={() => setActiveMediaTab("gallery")}
                    className={`flex-1 py-3.5 transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      activeMediaTab === "gallery"
                        ? "bg-white text-stone-900 border-b-2 border-[#b89b72] font-semibold"
                        : "text-stone-400 hover:text-stone-700 hover:bg-stone-100/50"
                    }`}
                  >
                    <ImageIcon size={12} />
                    Photos
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveMediaTab("tryon")}
                    className={`flex-1 py-3.5 transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      activeMediaTab === "tryon"
                        ? "bg-white text-stone-900 border-b-2 border-[#b89b72] font-semibold"
                        : "text-stone-400 hover:text-stone-700 hover:bg-stone-100/50"
                    }`}
                  >
                    <Sparkles size={12} className="text-[#b89b72]" />
                    Try-On
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveMediaTab("video")}
                    className={`flex-1 py-3.5 transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      activeMediaTab === "video"
                        ? "bg-white text-stone-900 border-b-2 border-[#b89b72] font-semibold"
                        : "text-stone-400 hover:text-stone-700 hover:bg-stone-100/50"
                    }`}
                  >
                    <Film size={12} />
                    360° Film
                  </button>
                </div>

                {/* Main Content Area based on Tab Selection */}
                <div className="flex-1 flex flex-col justify-center relative bg-[#FAF9F6]">
                  {activeMediaTab === "gallery" && (
                    <div className="relative w-full h-full min-h-[300px] md:h-[420px] flex flex-col justify-center items-center">
                      {/* Active Main Image */}
                      <div className="w-full flex-1 flex items-center justify-center p-6">
                        <img
                          src={(detailItem.images && detailItem.images.length > 0) ? detailItem.images[activeImageIndex] : detailItem.image}
                          alt={detailItem.name}
                          className="max-h-[320px] md:max-h-[360px] object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.06)]"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* Alternate Thumbnails Picker */}
                      {detailItem.images && detailItem.images.length > 1 && (
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 bg-white/90 backdrop-blur-md p-1.5 rounded-xl border border-stone-200/50 shadow-xs max-w-[90%] overflow-x-auto">
                          {detailItem.images.map((imgUrl, index) => (
                            <button
                              key={index}
                              type="button"
                              onClick={() => setActiveImageIndex(index)}
                              className={`w-10 h-10 rounded-lg overflow-hidden border transition-all shrink-0 cursor-pointer ${
                                activeImageIndex === index 
                                  ? "border-[#b89b72] scale-105 shadow-sm ring-1 ring-[#b89b72]/30" 
                                  : "border-stone-200/60 opacity-60 hover:opacity-100"
                              }`}
                            >
                              <img src={imgUrl} alt="thumbnail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {activeMediaTab === "tryon" && (
                    <div className="flex flex-col h-full justify-between p-4 md:h-[450px]">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[10px] uppercase tracking-widest font-mono text-[#b89b72] font-semibold">Live Try-On Canvas</span>
                        <span className="text-[9px] text-stone-400 font-sans">Drag to adjust placement</span>
                      </div>

                      {/* Try On Visual Area */}
                      <div 
                        className="relative border border-stone-200 rounded-xl overflow-hidden h-[240px] bg-stone-50 flex items-center justify-center cursor-crosshair select-none shadow-inner"
                        onMouseMove={handleDragTryOn}
                      >
                        {/* Live Camera Feed or Static Background Model */}
                        {tryOnModel === "camera" ? (
                          <video
                            ref={videoRef}
                            autoPlay
                            playsInline
                            muted
                            className="w-full h-full object-cover scale-x-[-1]"
                          />
                        ) : (
                          <img
                            src={modelBackgrounds[tryOnModel] || modelBackgrounds.model1}
                            alt="Try-On Background Model"
                            className="w-full h-full object-cover pointer-events-none opacity-80"
                            referrerPolicy="no-referrer"
                          />
                        )}

                        {/* Placed Jewelry component */}
                        <div
                          className="absolute pointer-events-none origin-center drop-shadow-[0_8px_16px_rgba(184,155,114,0.35)]"
                          style={{
                            left: `${tryOnX}%`,
                            top: `${tryOnY}%`,
                            transform: `translate(-50%, -50%) scale(${tryOnScale / 100}) rotate(${tryOnRotate}deg)`,
                            transition: "transform 0.05s ease-out"
                          }}
                        >
                          <img
                            src={detailItem.image}
                            alt="Jewelry Asset overlay"
                            className="w-20 h-20 object-contain rounded-full border border-[#b89b72]/30 bg-white/95 p-1 shadow-sm"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        <div className="absolute bottom-2 left-2 bg-stone-900/80 px-2 py-1 rounded text-[9px] font-sans text-stone-100 pointer-events-none">
                          Move cursor here to position piece
                        </div>
                      </div>

                      {/* Try On Controls */}
                      <div className="mt-3 bg-stone-50 p-2.5 rounded-xl border border-stone-200 space-y-2">
                        {/* Model Selector */}
                        <div className="flex flex-col gap-1.5 justify-between text-[10px] font-sans">
                          <span className="text-stone-500 font-medium">Model Canvas & Camera:</span>
                          <div className="flex flex-wrap gap-1.5">
                            <button
                              type="button"
                              onClick={() => setTryOnModel("model1")}
                              className={`px-2 py-1 rounded text-[9px] cursor-pointer transition-colors ${tryOnModel === "model1" ? "bg-stone-900 text-white" : "bg-white text-stone-600 border border-stone-200"}`}
                            >
                              Hand Model
                            </button>
                            <button
                              type="button"
                              onClick={() => setTryOnModel("model2")}
                              className={`px-2 py-1 rounded text-[9px] cursor-pointer transition-colors ${tryOnModel === "model2" ? "bg-stone-900 text-white" : "bg-white text-stone-600 border border-stone-200"}`}
                            >
                              Portrait
                            </button>
                            <button
                              type="button"
                              onClick={() => setTryOnModel("custom")}
                              className={`px-2 py-1 rounded text-[9px] cursor-pointer transition-colors ${tryOnModel === "custom" ? "bg-stone-900 text-white" : "bg-white text-stone-600 border border-stone-200"}`}
                            >
                              Wrist View
                            </button>
                            <button
                              type="button"
                              onClick={() => setTryOnModel("camera")}
                              className={`px-2 py-1 rounded text-[9px] cursor-pointer transition-colors flex items-center gap-1 ${tryOnModel === "camera" ? "bg-[#b89b72] text-white" : "bg-white text-[#b89b72] border border-[#b89b72]/30"}`}
                            >
                              <Camera size={10} />
                              Live Video
                            </button>
                          </div>
                        </div>

                        {/* Scale / Rotation Controls */}
                        <div className="grid grid-cols-2 gap-3 text-[10px] font-mono">
                          <div className="flex flex-col gap-1">
                            <div className="flex justify-between text-[9px] text-stone-500">
                              <span>Scale:</span>
                              <span>{tryOnScale}%</span>
                            </div>
                            <input
                              type="range"
                              min="20"
                              max="200"
                              value={tryOnScale}
                              onChange={(e) => setTryOnScale(Number(e.target.value))}
                              className="w-full accent-[#b89b72] cursor-pointer bg-stone-200 h-1 rounded"
                            />
                          </div>
                          <div className="flex flex-col gap-1">
                            <div className="flex justify-between text-[9px] text-stone-500">
                              <span>Rotate:</span>
                              <span>{tryOnRotate}°</span>
                            </div>
                            <input
                              type="range"
                              min="0"
                              max="360"
                              value={tryOnRotate}
                              onChange={(e) => setTryOnRotate(Number(e.target.value))}
                              className="w-full accent-[#b89b72] cursor-pointer bg-stone-200 h-1 rounded"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeMediaTab === "video" && (
                    <div className="relative w-full h-full min-h-[300px] md:h-[450px] flex flex-col justify-center items-center bg-stone-950 p-4 text-center">
                      {detailItem.videoUrl ? (
                        <div className="w-full h-full flex flex-col justify-between">
                          <span className="text-[9px] font-mono uppercase tracking-widest text-[#b89b72] mb-2 block">
                            360° Cinematic Presentation
                          </span>
                          <video
                            src={detailItem.videoUrl}
                            controls
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full flex-1 max-h-[350px] object-contain rounded-xl shadow-lg border border-stone-800"
                          />
                          <span className="text-[8px] font-mono text-stone-500 mt-2 block">
                            EXAMINE GEMSTONE SCINTILLATION & FIRE INDEX
                          </span>
                        </div>
                      ) : (
                        <div className="p-6 max-w-sm space-y-4">
                          <div className="w-12 h-12 rounded-full bg-stone-900 border border-[#b89b72]/30 flex items-center justify-center mx-auto text-[#b89b72]">
                            <Film size={20} />
                          </div>
                          <h4 className="font-serif italic text-sm text-stone-100">Signature Presentation</h4>
                          <p className="text-[11px] text-stone-400 leading-relaxed font-sans">
                            This custom curated treasure is newly registered. You can watch our signature Maison Craftsmanship film to observe our master faceting standard:
                          </p>
                          <video
                            src="https://assets.mixkit.co/videos/preview/mixkit-diamond-ring-sparkling-under-light-42171-large.mp4"
                            controls
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-28 object-cover rounded-lg border border-stone-800 mt-4 opacity-80"
                          />
                        </div>
                      )}
                    </div>
                  )}
                </div>

              </div>

              {/* Right Column: Spec Specifications & Acquisition Panel */}
              <div className="w-full md:w-1/2 p-8 flex flex-col justify-between max-h-[90vh] overflow-y-auto bg-white">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase tracking-widest text-[#b89b72] font-mono font-bold">
                      {detailItem.category} creation
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[9px] font-mono text-emerald-600 uppercase font-semibold">Available in Vault</span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl text-stone-900 mt-2 italic">
                    {detailItem.name}
                  </h3>
                  
                  <p className="font-serif text-[#b89b72] text-xl font-light tracking-wide mt-2">
                    {formatINR(detailItem.price)}
                  </p>

                  <p className="text-xs font-sans text-stone-500 mt-4 leading-relaxed">
                    {detailItem.description}
                  </p>

                  {/* Certified specs grid */}
                  <div className="mt-6 bg-stone-50 p-4 rounded-xl border border-stone-250/60">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase font-mono tracking-widest text-[#b89b72] font-bold mb-3 pb-2 border-b border-stone-200">
                      <FileText size={11} />
                      Maison Gem Certificate
                    </div>
                    <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-[11px] font-sans">
                      <div className="flex flex-col">
                        <span className="text-stone-400 text-[9px] uppercase tracking-wider font-mono">Precious Metal</span>
                        <span className="text-stone-800 font-medium">{detailItem.specs.metal}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-stone-400 text-[9px] uppercase tracking-wider font-mono">Metal Weight</span>
                        <span className="text-stone-800 font-medium">{(detailItem.metalGrams || detailItem.weightGrams || 12.5)} grams</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-stone-400 text-[9px] uppercase tracking-wider font-mono">Gemstone Weight</span>
                        <span className="text-stone-800 font-medium">{detailItem.carats} Carats</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-stone-400 text-[9px] uppercase tracking-wider font-mono">Color Grade</span>
                        <span className="text-stone-800 font-medium">{detailItem.specs.color}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-stone-400 text-[9px] uppercase tracking-wider font-mono">Clarity Rating</span>
                        <span className="text-stone-800 font-medium">{detailItem.specs.clarity}</span>
                      </div>
                      <div className="col-span-2 pt-2 flex justify-between items-center text-[9px] text-stone-400 font-mono border-t border-stone-200 mt-1">
                        <span>Registry SKU: {detailItem.specs.sku}</span>
                        <span className="text-[#b89b72] font-semibold">Conflict-Free Certified</span>
                      </div>
                    </div>
                  </div>

                  {/* Engraving Custom Inscription */}
                  <div className="mt-6 space-y-2">
                    <label className="block text-[10px] uppercase tracking-wider font-mono text-stone-600 font-bold">
                      Complimentary Inscription (Engraving)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., Eternal Love 2026..."
                      maxLength={24}
                      value={modalEngraving}
                      onChange={(e) => setModalEngraving(e.target.value)}
                      className="block w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-stone-900 placeholder-stone-400 focus:outline-none focus:border-[#b89b72] text-xs font-sans transition-all"
                      id="modal-engraving-input"
                    />
                    <p className="text-[9px] text-stone-400 font-mono">
                      Up to 24 elegant block letters inscribed on inner band or back of mount.
                    </p>
                  </div>

                </div>

                {/* Enquiry or Selection Action Controls */}
                <div className="mt-8 pt-6 border-t border-stone-100">
                  {showEnquiryForm ? (
                    enquirySubmitted ? (
                      <div className="bg-emerald-50 border border-emerald-150 p-5 rounded-xl text-center space-y-3">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mx-auto">
                          <Check size={18} />
                        </div>
                        <h4 className="font-serif italic text-xs text-stone-900 font-semibold">Enquiry Transmitted Successfully</h4>
                        <p className="text-[10px] text-stone-600 leading-normal font-sans">
                          Your private boutique enquiry has been securely logged with our Maison Directors. A dedicated curator will review and contact you shortly.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setShowEnquiryForm(false);
                            setEnquirySubmitted(false);
                          }}
                          className="px-4 py-1.5 bg-stone-900 hover:bg-stone-800 text-white font-mono text-[9px] uppercase tracking-widest rounded-lg transition-colors cursor-pointer"
                        >
                          Dismiss Form
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        if (!detailItem) return;
                        
                        const newEnquiry = {
                          id: `ENQ-${Date.now()}`,
                          itemName: detailItem.name,
                          itemSku: detailItem.specs.sku,
                          clientName: enquiryName,
                          clientPhone: enquiryPhone,
                          clientEmail: enquiryEmail,
                          message: enquiryMessage || `Dear Maison, I am highly interested in inquiring about the masterpiece creation: "${detailItem.name}" (SKU: ${detailItem.specs.sku}). Please contact me at your earliest convenience.`,
                          timestamp: new Date().toISOString(),
                          status: "unread"
                        };
                        
                        try {
                          const existing = localStorage.getItem("maison_enquiries");
                          const list = existing ? JSON.parse(existing) : [];
                          list.unshift(newEnquiry);
                          localStorage.setItem("maison_enquiries", JSON.stringify(list));
                        } catch (err) {
                          console.error(err);
                        }
                        
                        setEnquirySubmitted(true);
                      }} className="space-y-3.5 bg-stone-50 p-4 rounded-xl border border-stone-200">
                        <div className="flex justify-between items-center mb-1 pb-1 border-b border-stone-200/60">
                          <span className="text-[9px] font-mono text-[#b89b72] uppercase tracking-widest font-bold">Maison Boutique Enquiry</span>
                          <button
                            type="button"
                            onClick={() => setShowEnquiryForm(false)}
                            className="text-stone-400 hover:text-stone-900 text-[10px] font-mono"
                          >
                            Cancel
                          </button>
                        </div>

                        <div>
                          <label className="block text-[8px] font-mono text-stone-500 uppercase tracking-wider mb-1">Your Noble Name</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g., Lady Victoria"
                            value={enquiryName}
                            onChange={(e) => setEnquiryName(e.target.value)}
                            className="block w-full px-2.5 py-1.5 bg-white border border-stone-200 rounded-lg text-xs focus:outline-none focus:border-[#b89b72]"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[8px] font-mono text-stone-500 uppercase tracking-wider mb-1">Mobile Contact</label>
                            <input
                              type="tel"
                              required
                              placeholder="+1 (555) 019-2831"
                              value={enquiryPhone}
                              onChange={(e) => setEnquiryPhone(e.target.value)}
                              className="block w-full px-2.5 py-1.5 bg-white border border-stone-200 rounded-lg text-xs focus:outline-none focus:border-[#b89b72]"
                            />
                          </div>
                          <div>
                            <label className="block text-[8px] font-mono text-stone-500 uppercase tracking-wider mb-1">Secure Email</label>
                            <input
                              type="email"
                              required
                              placeholder="victoria@maison.com"
                              value={enquiryEmail}
                              onChange={(e) => setEnquiryEmail(e.target.value)}
                              className="block w-full px-2.5 py-1.5 bg-white border border-stone-200 rounded-lg text-xs focus:outline-none focus:border-[#b89b72]"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[8px] font-mono text-stone-500 uppercase tracking-wider mb-1">Inquiry Memo</label>
                          <textarea
                            rows={2}
                            value={enquiryMessage}
                            onChange={(e) => setEnquiryMessage(e.target.value)}
                            placeholder={`Inquiring about ${detailItem.name} (${detailItem.specs.sku})...`}
                            className="block w-full px-2.5 py-1.5 bg-white border border-stone-200 rounded-lg text-xs focus:outline-none focus:border-[#b89b72] resize-none"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full py-2 bg-[#b89b72] hover:bg-[#a68962] text-white font-mono text-[9px] uppercase tracking-widest rounded-lg cursor-pointer transition-colors font-bold"
                        >
                          Transmit Secure Request
                        </button>
                      </form>
                    )
                  ) : (
                    <div className="space-y-4">
                      <div className="flex gap-3">
                        <button
                          onClick={() => {
                            onAddToCart(detailItem, modalEngraving);
                            setDetailItem(null);
                          }}
                          className="flex-1 py-3 bg-[#b89b72] hover:bg-[#a68962] text-white font-serif text-xs tracking-[0.15em] uppercase font-bold rounded-xl shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
                          id="acquire-creation-modal-btn"
                        >
                          <ShoppingBag size={14} />
                          Acquire Creation
                        </button>
                        
                        <button
                          onClick={() => onAddToFavorites(detailItem)}
                          className="px-4 py-3 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl border border-stone-200 cursor-pointer transition-colors"
                          title="Add to Wishlist"
                          id="wishlist-modal-btn"
                        >
                          <Heart size={16} className={favorites.includes(detailItem.id) ? "fill-[#b89b72] text-[#b89b72]" : ""} />
                        </button>
                      </div>

                      {/* Client Interaction Tier: Enquiry, WhatsApp, and Share */}
                      <div className="grid grid-cols-3 gap-2 text-[10px] font-mono">
                        <button
                          onClick={() => setShowEnquiryForm(true)}
                          className="py-2.5 border border-stone-200 hover:border-stone-400 bg-stone-50 hover:bg-white text-stone-700 rounded-xl cursor-pointer transition-colors flex items-center justify-center gap-1.5"
                          title="Boutique Enquiry"
                        >
                          <Mail size={12} />
                          Enquiry
                        </button>

                        <button
                          onClick={() => {
                            if (!detailItem) return;
                            const text = encodeURIComponent(
                              `Hello Maison LUXEJWEL! I am highly interested in inquiring about the masterpiece creation: "${detailItem.name}" (SKU: ${detailItem.specs.sku}), listed at ${formatINR(detailItem.price)}. Please let me know its availability.`
                            );
                            window.open(`https://wa.me/1234567890?text=${text}`, "_blank");
                          }}
                          className="py-2.5 border border-[#25D366]/20 hover:border-[#25D366]/40 bg-[#25D366]/5 hover:bg-[#25D366]/10 text-emerald-700 rounded-xl cursor-pointer transition-colors flex items-center justify-center gap-1.5"
                          title="WhatsApp Live"
                        >
                          <MessageCircle size={12} />
                          WhatsApp
                        </button>

                        <button
                          onClick={() => {
                            if (!detailItem) return;
                            const shareText = `Explore LUXEJWEL's exquisite masterpiece: "${detailItem.name}" - a stunning ${detailItem.category} crafted in ${detailItem.specs.metal}. Value: ${formatINR(detailItem.price)}. See details in showroom: ${window.location.origin}/#showroom`;
                            navigator.clipboard.writeText(shareText).then(() => {
                              setShareCopied(true);
                              setTimeout(() => setShareCopied(false), 2000);
                            });
                          }}
                          className={`py-2.5 border rounded-xl cursor-pointer transition-all flex items-center justify-center gap-1.5 ${
                            shareCopied 
                              ? "bg-emerald-500 border-emerald-500 text-white" 
                              : "border-stone-200 hover:border-stone-400 bg-stone-50 hover:bg-white text-stone-700"
                          }`}
                          title="Share Product"
                        >
                          {shareCopied ? <Check size={12} /> : <Share2 size={12} />}
                          {shareCopied ? "Copied" : "Share"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>

              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
