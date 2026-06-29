import React, { useState } from "react";
import { JewelryItem } from "../types";
import { Sparkles, ShoppingBag, Heart, Eye, ArrowRight, ShieldCheck } from "lucide-react";
import { formatINR } from "../utils";

interface LatestCollectionProps {
  products: JewelryItem[];
  onAddToCart: (item: JewelryItem, engraving?: string) => void;
  onAddToFavorites: (item: JewelryItem) => void;
  favorites: string[];
}

export default function LatestCollection({
  products,
  onAddToCart,
  onAddToFavorites,
  favorites
}: LatestCollectionProps) {
  const [selectedItem, setSelectedItem] = useState<JewelryItem | null>(null);
  const [engravingText, setEngravingText] = useState("");
  const [acquiredSuccess, setAcquiredSuccess] = useState(false);

  // Filter for the 4 most recently designed, high-society masterpieces
  const latestPieces = products.filter(
    (p) => ["item-9", "item-1", "item-5", "item-3"].includes(p.id) || p.specs.sku.includes("RG")
  ).slice(0, 4);

  const handleAcquire = (item: JewelryItem) => {
    onAddToCart(item, engravingText);
    setAcquiredSuccess(true);
    setTimeout(() => {
      setAcquiredSuccess(false);
      setSelectedItem(null);
      setEngravingText("");
    }, 1800);
  };

  return (
    <div className="py-12 bg-stone-950 text-white min-h-screen selection:bg-[#b89b72]/30 selection:text-[#b89b72]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Luxury Banner */}
        <div className="relative overflow-hidden border border-stone-800 bg-gradient-to-r from-stone-950 via-[#1C1A17] to-stone-950 p-8 sm:p-12 md:p-16 mb-16 text-center shadow-2xl rounded-3xl">
          <div className="absolute inset-0 bg-[radial-gradient(#b89b72_1px,transparent_1px)] [background-size:16px_16px] opacity-10" />
          
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-[#b89b72] font-bold block">
              Atelier Rare Curation · Summer 2026
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl tracking-wide font-light text-white italic leading-tight">
              The Nouveau Masterpieces
            </h2>
            <div className="w-16 h-[1px] bg-[#b89b72]/40 mx-auto my-6" />
            <p className="font-serif text-xs sm:text-sm text-stone-400 leading-relaxed italic">
              Introducing four highly restricted, freshly hand-sculpted additions to our masterworks catalog. Featuring elite-grade diamond solitaires and royal-cut emeralds set in custom mirror-polished platinum structures.
            </p>
          </div>
        </div>

        {/* Masterpieces Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {latestPieces.map((item) => (
            <div 
              key={item.id} 
              className="group border border-stone-900 bg-[#14120F] hover:border-[#b89b72]/30 transition-all duration-500 rounded-3xl overflow-hidden flex flex-col justify-between"
              id={`latest-item-${item.id}`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-900">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent opacity-60" />
                
                {/* Custom Shimmering Badge */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-3 py-1 bg-[#b89b72] text-stone-950 font-mono text-[9px] uppercase tracking-widest font-bold rounded-full shadow-md flex items-center gap-1">
                    <Sparkles size={10} className="animate-spin" />
                    LATEST ATELIER '26
                  </span>
                  <span className="px-2 py-1 bg-black/40 backdrop-blur-md text-[#b89b72] font-mono text-[9px] uppercase tracking-wider rounded-md border border-[#b89b72]/20">
                    Rare
                  </span>
                </div>

                <button
                  onClick={() => onAddToFavorites(item)}
                  className="absolute top-4 right-4 w-9 h-9 bg-black/50 hover:bg-[#b89b72] hover:text-stone-950 text-white rounded-full flex items-center justify-center border border-stone-800 transition-all cursor-pointer"
                  title="Whisper Wishlist"
                >
                  <Heart size={14} className={favorites.includes(item.id) ? "fill-[#b89b72] text-[#b89b72]" : ""} />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex justify-between items-baseline gap-2">
                    <span className="text-[10px] font-mono text-[#b89b72] uppercase tracking-wider">{item.category}</span>
                    <span className="text-[10px] font-mono text-stone-500">{item.specs.sku}</span>
                  </div>
                  <h3 className="font-serif text-lg sm:text-xl font-light tracking-wide text-white group-hover:text-[#b89b72] transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs text-stone-400 font-serif italic leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-stone-900">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="block text-[8px] font-mono text-stone-500 uppercase tracking-wider">Acquisition Value</span>
                      <span className="text-xl font-serif text-[#b89b72]">{formatINR(item.price)}</span>
                    </div>
                    <div className="text-right text-[10px] font-mono text-stone-400">
                      <span>{item.metal}</span>
                      <span className="block text-[#b89b72]">{item.gemstone} · {item.carats} Carats</span>
                    </div>
                  </div>

                  <div className="flex gap-2.5">
                    <button
                      onClick={() => setSelectedItem(item)}
                      className="flex-1 py-3 bg-white hover:bg-[#b89b72] text-stone-950 hover:text-white font-mono text-[10px] uppercase tracking-[0.18em] font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <ShoppingBag size={12} />
                      Bespoke Acquire
                    </button>
                    <button
                      onClick={() => setSelectedItem(item)}
                      className="px-3.5 bg-stone-900 hover:bg-stone-800 text-stone-300 rounded-xl border border-stone-800 flex items-center justify-center cursor-pointer transition-colors"
                      title="Inspect Creation"
                    >
                      <Eye size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Acquisition Drawer Modal */}
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
            <div className="relative w-full max-w-md bg-[#1C1A17] border border-stone-800 p-6 shadow-2xl rounded-2xl text-left">
              <div className="absolute top-4 right-4">
                <button
                  onClick={() => setSelectedItem(null)}
                  className="p-1.5 text-stone-400 hover:text-white transition-colors cursor-pointer text-xs font-mono"
                >
                  ✕ Close
                </button>
              </div>

              {acquiredSuccess ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
                    <ShieldCheck size={22} className="animate-bounce" />
                  </div>
                  <h4 className="font-serif italic text-lg text-white">Acquisition Standard Approved</h4>
                  <p className="text-xs text-stone-400 font-sans max-w-xs mx-auto">
                    The masterpiece "{selectedItem.name}" has been added to your vault cart. Opening secure registers.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <img src={selectedItem.image} alt={selectedItem.name} className="w-16 h-16 object-cover rounded-lg border border-stone-800" />
                    <div>
                      <span className="text-[9px] font-mono text-[#b89b72] uppercase tracking-wider">{selectedItem.category}</span>
                      <h4 className="font-serif text-base text-white font-light">{selectedItem.name}</h4>
                      <span className="text-sm font-serif text-[#b89b72]">{formatINR(selectedItem.price)}</span>
                    </div>
                  </div>

                  <div className="space-y-2 border-t border-stone-900 pt-4">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-stone-400 block mb-1">
                      Director Engraving Memo
                    </span>
                    <input
                      type="text"
                      maxLength={24}
                      value={engravingText}
                      onChange={(e) => setEngravingText(e.target.value)}
                      placeholder="e.g. My Infinite Eternal Love"
                      className="w-full px-3 py-2 bg-stone-950 border border-stone-800 text-stone-100 rounded-lg text-xs font-serif italic tracking-wide focus:border-[#b89b72] focus:outline-none"
                    />
                    <span className="block text-[8px] font-mono text-stone-500">
                      * Bespoke artisan hand-engraving in fine italic script. Limit 24 characters.
                    </span>
                  </div>

                  <div className="bg-stone-950 p-4 rounded-xl border border-stone-900 space-y-2 text-xs">
                    <div className="flex justify-between text-stone-400">
                      <span>Metal Weight:</span>
                      <span className="font-mono text-white">{selectedItem.weightGrams || 12.5}g {selectedItem.metal}</span>
                    </div>
                    <div className="flex justify-between text-stone-400">
                      <span>Certified Gem:</span>
                      <span className="font-mono text-white">{selectedItem.gemstone} ({selectedItem.carats} Carats)</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleAcquire(selectedItem)}
                    className="w-full py-3 bg-[#b89b72] hover:bg-[#a68962] text-stone-950 font-mono text-[10px] uppercase tracking-widest font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <ShoppingBag size={14} />
                    Confirm Atelier Acquisition
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
