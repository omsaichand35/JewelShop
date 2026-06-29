import React, { useState, useEffect } from "react";
import { Camera, Eye, X, Image as ImageIcon, Sparkles, Plus, ShoppingBag, Heart, Mail, FileText, Check } from "lucide-react";
import { formatINR } from "../utils";

interface GalleryPhoto {
  url: string;
  title: string;
  album: "Wedding Jewellery" | "Daily Wear" | "Temple Jewellery" | "Diamond Collection";
  desc: string;
}

interface PhotoGalleryProps {
  onAddToCart?: (item: any, engraving?: string) => void;
  onAddToFavorites?: (item: any) => void;
  favorites?: string[];
}

const getGalleryPhotoPrice = (photo: { title: string }) => {
  let hash = 0;
  for (let i = 0; i < photo.title.length; i++) {
    hash = photo.title.charCodeAt(i) + ((hash << 5) - hash);
  }
  const base = Math.abs(hash % 45000) + 12500;
  return Math.round(base / 500) * 500;
};

const getGalleryPhotoSpecs = (photo: { title: string; desc: string }) => {
  const titleLower = photo.title.toLowerCase();
  const descLower = photo.desc.toLowerCase();

  let metal = "18k Yellow Gold";
  if (titleLower.includes("platinum") || descLower.includes("platinum")) {
    metal = "Platinum 950";
  } else if (titleLower.includes("white gold") || descLower.includes("white gold") || descLower.includes("diamonds dripping")) {
    metal = "18k White Gold";
  } else if (titleLower.includes("rose gold") || descLower.includes("rose gold")) {
    metal = "18k Rose Gold";
  } else if (titleLower.includes("silver") || descLower.includes("silver")) {
    metal = "Sterling Silver 925";
  }

  let gemstone = "Diamond";
  if (titleLower.includes("emerald") || descLower.includes("emerald")) {
    gemstone = "Zambian Emerald";
  } else if (titleLower.includes("ruby") || descLower.includes("ruby")) {
    gemstone = "Burmese Ruby";
  } else if (titleLower.includes("sapphire") || descLower.includes("sapphire")) {
    gemstone = "Kashmir Sapphire";
  } else if (titleLower.includes("polki") || descLower.includes("polki")) {
    gemstone = "Polki Diamonds";
  }

  let hash = 0;
  for (let i = 0; i < photo.title.length; i++) {
    hash = photo.title.charCodeAt(i) + ((hash << 5) - hash);
  }
  const carats = (Math.abs(hash % 90) + 15) / 10;
  const weightGrams = Math.round(((Math.abs(hash % 450) + 50) / 10) * 10) / 10;
  const sku = `GAL-${Math.abs(hash % 10000).toString().padStart(4, "0")}`;

  return {
    metal,
    gemstone,
    carats,
    weightGrams,
    specs: {
      metal,
      stone: gemstone,
      clarity: "VVS1 Ideal Cut",
      color: "D Colorless",
      sku
    }
  };
};

const ALBUM_PHOTOS: GalleryPhoto[] = [
  // Wedding Jewellery
  {
    url: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=600",
    title: "The Maharaja Royal Set",
    album: "Wedding Jewellery",
    desc: "A stunning 22-carat gold collar studded with hand-selected polki and mint Zambian emerald drops."
  },
  {
    url: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=600",
    title: "Duchess Nizam Drops",
    album: "Wedding Jewellery",
    desc: "Dazzling white pear brilliant diamonds dripping gracefully on a premium white gold structure."
  },
  // Daily Wear
  {
    url: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600",
    title: "Minima Teardrop Pendant",
    album: "Daily Wear",
    desc: "A single 18k rose gold fine link necklace with a pristine conflict-free pear solitaire diamond."
  },
  {
    url: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=600",
    title: "Forest Leaf studs",
    album: "Daily Wear",
    desc: "Simple and delicate natural emerald drop earrings configured in custom gold leaf structures."
  },
  // Temple Jewellery
  {
    url: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600",
    title: "The Heritage Divine Kada",
    album: "Temple Jewellery",
    desc: "Heavy 22-carat yellow gold bangle featuring deeply embossed temple deity carvings."
  },
  {
    url: "https://images.unsplash.com/photo-1512163143273-bde0e3cc7407?q=80&w=600",
    title: "Royal Devasa Ruby Cuff",
    album: "Temple Jewellery",
    desc: "Warm rose gold structural cuffs holding natural Burma rubies inside antique floral borders."
  },
  // Diamond Collection
  {
    url: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600",
    title: "The Aurum Crown Solitaire",
    album: "Diamond Collection",
    desc: "Our master GIA solitaire diamond in its iconic 6-prong 18k yellow gold setting."
  },
  {
    url: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=600",
    title: "The Infinite Scintilla Band",
    album: "Diamond Collection",
    desc: "A breathtaking full-circle platinum channel ring studded with D-colorless ideal cut diamonds."
  }
];

export default function PhotoGallery({ onAddToCart, onAddToFavorites, favorites = [] }: PhotoGalleryProps) {
  const [photos, setPhotos] = useState<GalleryPhoto[]>(ALBUM_PHOTOS);
  const [activeAlbum, setActiveAlbum] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Acquire / Details Form States
  const [modalEngraving, setModalEngraving] = useState("");
  const [showEnquiryForm, setShowEnquiryForm] = useState(false);
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);
  const [enquiryName, setEnquiryName] = useState("");
  const [enquiryPhone, setEnquiryPhone] = useState("");
  const [enquiryEmail, setEnquiryEmail] = useState("");
  const [enquiryMessage, setEnquiryMessage] = useState("");

  // Reset forms on index change
  useEffect(() => {
    setModalEngraving("");
    setShowEnquiryForm(false);
    setEnquirySubmitted(false);
    setEnquiryName("");
    setEnquiryPhone("");
    setEnquiryEmail("");
    setEnquiryMessage("");
  }, [lightboxIndex]);

  // Load from database on mount
  useEffect(() => {
    fetch("/api/gallery")
      .then((res) => res.json())
      .then((data) => {
        if (data && Array.isArray(data) && data.length > 0) {
          setPhotos(data);
        }
      })
      .catch((err) => console.error("Error fetching gallery from database:", err));
  }, []);

  const albumsList = [
    { id: "all", label: "Complete Archive" },
    { id: "Wedding Jewellery", label: "Wedding Jewellery" },
    { id: "Daily Wear", label: "Daily Wear" },
    { id: "Temple Jewellery", label: "Temple Jewellery" },
    { id: "Diamond Collection", label: "Diamond Collection" }
  ];

  const filteredPhotos = activeAlbum === "all" 
    ? photos 
    : photos.filter(p => p.album === activeAlbum);

  return (
    <div className="py-12 bg-[#FCFBF9] text-stone-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Slogan */}
        <div className="text-center mb-12">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#b89b72] font-semibold mb-3 block">
            The Visual Albums
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl tracking-wide font-light text-stone-900 italic">
            Maison Photo Galleries
          </h2>
          <p className="mt-4 font-serif text-xs text-stone-500 max-w-md mx-auto leading-relaxed italic">
            A master photographic exploration of our finest archives categorized by occasion and style.
          </p>
          <div className="w-12 h-[1px] bg-stone-200 mx-auto mt-6" />
        </div>

        {/* Category Selector Tabs */}
        <div className="flex flex-wrap gap-2.5 justify-center mb-10 border-b border-stone-100 pb-6">
          {albumsList.map((alb) => (
            <button
              key={alb.id}
              onClick={() => setActiveAlbum(alb.id)}
              className={`px-4 py-2 border text-xs font-serif transition-all duration-300 rounded-none cursor-pointer ${
                activeAlbum === alb.id
                  ? "bg-stone-900 text-white border-stone-900"
                  : "bg-white text-stone-500 border-stone-200 hover:text-stone-950 hover:bg-stone-50"
              }`}
              id={`album-tab-${alb.id}`}
            >
              {alb.label}
            </button>
          ))}
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredPhotos.map((photo, index) => (
            <div
              key={index}
              onClick={() => setLightboxIndex(index)}
              className="bg-white border border-stone-200 hover:border-[#b89b72]/40 rounded-none overflow-hidden group transition-all duration-500 cursor-pointer shadow-xs hover:shadow-md flex flex-col justify-between"
              id={`photo-card-${index}`}
            >
              {/* Image Container */}
              <div className="relative aspect-square overflow-hidden bg-stone-50">
                <img
                  src={photo.url}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Lightbox action layout */}
                <div className="absolute inset-0 bg-stone-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="p-3 bg-white/95 rounded-full text-stone-900 shadow-md">
                    <Eye size={16} />
                  </span>
                </div>

                <div className="absolute top-3 left-3">
                  <span className="px-2 py-0.5 bg-white/95 border border-stone-200 text-[8px] font-mono uppercase tracking-widest text-stone-600 font-semibold">
                    {photo.album}
                  </span>
                </div>
              </div>

              {/* Specs label */}
              <div className="p-5 bg-white">
                <h4 className="font-serif text-[15px] font-normal text-stone-950 italic group-hover:text-[#b89b72] transition-colors">
                  {photo.title}
                </h4>
                <p className="text-[11px] font-sans text-stone-500 mt-2 line-clamp-2 leading-relaxed">
                  {photo.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* LIGHTBOX OVERLAY */}
        {lightboxIndex !== null && filteredPhotos[lightboxIndex] && (() => {
          const currentPhoto = filteredPhotos[lightboxIndex];
          const derivedPrice = getGalleryPhotoPrice(currentPhoto);
          const derivedSpecs = getGalleryPhotoSpecs(currentPhoto);
          
          // Construct a standard JewelryItem object so we can pass it to onAddToCart and onAddToFavorites
          const jewelryItem = {
            id: `gallery-${currentPhoto.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
            name: currentPhoto.title,
            category: currentPhoto.album,
            price: derivedPrice,
            image: currentPhoto.url,
            metal: derivedSpecs.metal,
            gemstone: derivedSpecs.gemstone,
            carats: derivedSpecs.carats,
            description: currentPhoto.desc,
            specs: derivedSpecs.specs
          };

          const isFav = favorites.includes(jewelryItem.id);

          return (
            <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-stone-900/65 backdrop-blur-md">
              <div 
                className="relative w-full max-w-4xl bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
                id="gallery-detail-modal"
              >
                {/* Close button */}
                <button
                  onClick={() => setLightboxIndex(null)}
                  className="absolute top-4 right-4 z-10 p-2 text-stone-400 hover:text-stone-900 bg-stone-50 rounded-full cursor-pointer focus:outline-none transition-colors"
                  id="close-gallery-modal-btn"
                >
                  <X size={18} />
                </button>

                {/* Left Column: Image with navigation */}
                <div className="w-full md:w-1/2 bg-stone-100 flex flex-col justify-between relative min-h-[300px] md:min-h-[500px] border-r border-stone-100">
                  {/* Nav controls overlay */}
                  <div className="absolute top-1/2 -translate-y-1/2 left-3 z-10">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxIndex(prev => prev !== null && prev > 0 ? prev - 1 : filteredPhotos.length - 1);
                      }}
                      className="w-10 h-10 bg-white/85 hover:bg-white text-stone-800 rounded-full border border-stone-200 shadow-sm cursor-pointer transition-all flex items-center justify-center"
                      title="Previous Masterpiece"
                    >
                      <span className="font-serif text-sm px-1 font-bold">&larr;</span>
                    </button>
                  </div>
                  
                  <div className="absolute top-1/2 -translate-y-1/2 right-3 z-10">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxIndex(prev => prev !== null && prev < filteredPhotos.length - 1 ? prev + 1 : 0);
                      }}
                      className="w-10 h-10 bg-white/85 hover:bg-white text-stone-800 rounded-full border border-stone-200 shadow-sm cursor-pointer transition-all flex items-center justify-center"
                      title="Next Masterpiece"
                    >
                      <span className="font-serif text-sm px-1 font-bold">&rarr;</span>
                    </button>
                  </div>

                  {/* Main Image content */}
                  <div className="flex-1 flex flex-col justify-center items-center bg-[#FAF9F6] p-6">
                    <img
                      src={currentPhoto.url}
                      alt={currentPhoto.title}
                      className="max-h-[320px] md:max-h-[380px] object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.06)] transition-all duration-500 rounded"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Photo Counter Indicator */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-stone-900/85 px-3 py-1 rounded-full text-[9px] font-mono text-stone-200 tracking-widest uppercase">
                    ARCHIVE {lightboxIndex + 1} OF {filteredPhotos.length}
                  </div>
                </div>

                {/* Right Column: Premium Details and Acquire Operations */}
                <div className="w-full md:w-1/2 bg-white p-6 md:p-8 flex flex-col justify-between overflow-y-auto max-h-[90vh]">
                  <div className="space-y-5">
                    <div>
                      <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#b89b72] font-semibold block">
                        {currentPhoto.album}
                      </span>
                      <h3 className="font-serif text-2xl tracking-tight font-light text-stone-900 italic mt-1 leading-tight">
                        {currentPhoto.title}
                      </h3>
                      <p className="font-serif text-[#b89b72] text-xl font-light tracking-wide mt-2">
                        {formatINR(derivedPrice)}
                      </p>
                      <p className="text-xs font-sans text-stone-500 mt-3 leading-relaxed">
                        {currentPhoto.desc}
                      </p>
                    </div>

                    {/* Certified Specifications Grid */}
                    <div className="bg-stone-50 p-4 rounded-xl border border-stone-200">
                      <div className="flex items-center gap-1.5 text-[10px] uppercase font-mono tracking-widest text-[#b89b72] font-bold mb-3 pb-2 border-b border-stone-200">
                        <FileText size={11} />
                        Maison Masterpiece Valuation
                      </div>
                      <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-[11px] font-sans">
                        <div className="flex flex-col">
                          <span className="text-stone-400 text-[9px] uppercase tracking-wider font-mono">Precious Metal</span>
                          <span className="text-stone-800 font-medium">{derivedSpecs.metal}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-stone-400 text-[9px] uppercase tracking-wider font-mono">Metal Weight</span>
                          <span className="text-stone-800 font-medium">{derivedSpecs.weightGrams} grams</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-stone-400 text-[9px] uppercase tracking-wider font-mono">Gemstone Type</span>
                          <span className="text-stone-800 font-medium">{derivedSpecs.gemstone}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-stone-400 text-[9px] uppercase tracking-wider font-mono">Total Weight</span>
                          <span className="text-stone-800 font-medium">{derivedSpecs.carats} Carats</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-stone-400 text-[9px] uppercase tracking-wider font-mono">Clarity & Cut</span>
                          <span className="text-stone-800 font-medium">{derivedSpecs.specs.clarity}</span>
                        </div>
                        <div className="col-span-2 pt-2 flex justify-between items-center text-[9px] text-stone-400 font-mono border-t border-stone-200 mt-1">
                          <span>Registry SKU: {derivedSpecs.specs.sku}</span>
                          <span className="text-[#b89b72] font-semibold">Conflict-Free Certified</span>
                        </div>
                      </div>
                    </div>

                    {/* Engraving Custom Inscription */}
                    <div className="space-y-2">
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
                        id="gallery-engraving-input"
                      />
                      <p className="text-[9px] text-stone-400 font-mono">
                        Up to 24 elegant block letters inscribed on inner band or back of mount.
                      </p>
                    </div>
                  </div>

                  {/* Interaction Action Controls */}
                  <div className="mt-6 pt-6 border-t border-stone-100">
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
                          
                          const newEnquiry = {
                            id: `ENQ-${Date.now()}`,
                            itemName: jewelryItem.name,
                            itemSku: jewelryItem.specs.sku,
                            clientName: enquiryName,
                            clientPhone: enquiryPhone,
                            clientEmail: enquiryEmail,
                            message: enquiryMessage || `Dear Maison, I am highly interested in inquiring about the masterpiece creation: "${jewelryItem.name}" (SKU: ${jewelryItem.specs.sku}). Please contact me at your earliest convenience.`,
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
                              placeholder={`Inquiring about ${jewelryItem.name} (${jewelryItem.specs.sku})...`}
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
                              if (onAddToCart) {
                                onAddToCart(jewelryItem, modalEngraving);
                                setLightboxIndex(null);
                              }
                            }}
                            className="flex-1 py-3 bg-[#b89b72] hover:bg-[#a68962] text-white font-serif text-xs tracking-[0.15em] uppercase font-bold rounded-xl shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
                            id="acquire-gallery-modal-btn"
                          >
                            <ShoppingBag size={14} />
                            Acquire Creation
                          </button>
                          
                          <button
                            onClick={() => {
                              if (onAddToFavorites) {
                                onAddToFavorites(jewelryItem);
                              }
                            }}
                            className="px-4 py-3 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl border border-stone-200 cursor-pointer transition-colors"
                            title="Add to Wishlist"
                            id="wishlist-gallery-modal-btn"
                          >
                            <Heart size={16} className={isFav ? "fill-[#b89b72] text-[#b89b72]" : ""} />
                          </button>
                        </div>

                        {/* Boutique direct consult and email enquiries */}
                        <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                          <button
                            onClick={() => setShowEnquiryForm(true)}
                            className="py-2.5 border border-stone-200 hover:border-stone-400 bg-stone-50 hover:bg-white text-stone-700 rounded-xl cursor-pointer transition-colors flex items-center justify-center gap-1.5"
                          >
                            <Mail size={12} />
                            Boutique Enquiry
                          </button>

                          <button
                            onClick={() => {
                              const text = encodeURIComponent(
                                `Hello Maison LUXEJWEL! I am highly interested in inquiring about the gallery masterpiece: "${jewelryItem.name}" (SKU: ${jewelryItem.specs.sku}), valued at ${formatINR(jewelryItem.price)}. Please let me know its bespoke availability.`
                              );
                              window.open(`https://wa.me/1234567890?text=${text}`, "_blank");
                            }}
                            className="py-2.5 border border-stone-200 hover:border-stone-400 bg-stone-50 hover:bg-white text-stone-700 rounded-xl cursor-pointer transition-colors flex items-center justify-center gap-1.5"
                          >
                            <span className="text-emerald-600 font-bold font-sans">w</span>
                            WhatsApp Consult
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

      </div>
    </div>
  );
}
