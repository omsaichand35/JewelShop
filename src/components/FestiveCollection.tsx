import React, { useState } from "react";
import { JewelryItem } from "../types";
import { Sparkles, ShoppingBag, Heart, Gift, Percent, Star, Trophy } from "lucide-react";
import { formatINR } from "../utils";

interface FestiveCollectionProps {
  products: JewelryItem[];
  onAddToCart: (item: JewelryItem, engraving?: string) => void;
  onAddToFavorites: (item: JewelryItem) => void;
  favorites: string[];
}

export default function FestiveCollection({
  products,
  onAddToCart,
  onAddToFavorites,
  favorites
}: FestiveCollectionProps) {
  const [selectedGift, setSelectedGift] = useState<JewelryItem | null>(null);
  const [hasGiftWrap, setHasGiftWrap] = useState(false);
  const [giftCardText, setGiftCardText] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  // Filter for Royal Bridal Sets, Bangles, and Pendants (Festive Vibe creations)
  const festiveItems = products.filter(
    (p) => ["Bridal Sets", "Bangles", "Necklaces", "Pendants"].includes(p.category) || p.id === "item-2" || p.id === "item-6"
  ).slice(0, 4);

  const handleAcquireGift = (item: JewelryItem) => {
    // Add special engraving/memo based on card text
    const memo = `${hasGiftWrap ? "[Gift Wrapped] " : ""}${giftCardText ? `Card: "${giftCardText}"` : ""}`;
    onAddToCart(item, memo);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setSelectedGift(null);
      setHasGiftWrap(false);
      setGiftCardText("");
    }, 1800);
  };

  return (
    <div className="py-12 bg-[#3A0A10] text-stone-100 min-h-screen selection:bg-[#F3C68F]/30 selection:text-[#F3C68F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Festive Banner */}
        <div className="relative overflow-hidden border border-[#5c131d] bg-gradient-to-br from-[#400B12] via-[#2D060B] to-[#400B12] p-8 sm:p-12 md:p-16 mb-16 text-center shadow-2xl rounded-3xl">
          <div className="absolute inset-0 bg-[radial-gradient(#F3C68F_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-15" />
          
          <div className="relative z-10 max-w-2xl mx-auto space-y-5">
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-[#F3C68F]/10 border border-[#F3C68F]/35 text-[#F3C68F] font-mono text-[9px] uppercase tracking-[0.3em] font-semibold rounded-full">
              <Gift size={10} className="animate-bounce" />
              Maison Imperial Gala Season
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl tracking-wide font-light text-[#F3C68F] italic leading-tight">
              The Festive Sovereign Collection
            </h2>
            <p className="font-serif text-xs sm:text-sm text-stone-300 leading-relaxed italic max-w-lg mx-auto">
              A glorious exhibition of majestic Bridal Sets, intricately engraved temple kada bangles, and sparkling emerald pendants celebrating royal legacy. 
            </p>
            <div className="flex justify-center gap-6 text-[10px] font-mono text-[#F3C68F]/80 uppercase tracking-widest pt-4">
              <span>✓ Complimentary Velvet Red Wrapping</span>
              <span>✓ Gilded Courier Box</span>
            </div>
          </div>
        </div>

        {/* Masterpieces Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {festiveItems.map((item) => (
            <div 
              key={item.id} 
              className="group border border-[#52121a] bg-[#2A060A] hover:border-[#F3C68F]/40 transition-all duration-500 rounded-2xl overflow-hidden flex flex-col justify-between"
              id={`festive-item-${item.id}`}
            >
              <div className="relative aspect-square w-full overflow-hidden bg-stone-900">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#200305] via-transparent to-transparent opacity-65" />
                
                {/* Festive Shimmer Tag */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                  <span className="px-2.5 py-0.5 bg-[#F3C68F] text-stone-950 font-mono text-[8.5px] uppercase tracking-widest font-bold rounded flex items-center gap-1 shadow-md">
                    <Star size={9} className="fill-stone-950 text-stone-950" />
                    FESTIVE FAVORITE
                  </span>
                  <span className="px-2 py-0.5 bg-red-900/60 backdrop-blur-md text-[#F3C68F] border border-[#F3C68F]/30 text-[8px] font-mono uppercase tracking-widest rounded">
                    Save 10% on Bundle
                  </span>
                </div>

                <button
                  onClick={() => onAddToFavorites(item)}
                  className="absolute top-3 right-3 w-8 h-8 bg-black/50 hover:bg-[#F3C68F] hover:text-[#2A060A] text-white rounded-full flex items-center justify-center border border-[#52121a] transition-all cursor-pointer"
                  title="Whisper Wishlist"
                >
                  <Heart size={13} className={favorites.includes(item.id) ? "fill-[#F3C68F] text-[#F3C68F]" : ""} />
                </button>
              </div>

              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <div className="flex justify-between items-baseline text-[9px] font-mono">
                    <span className="text-[#F3C68F] uppercase tracking-wider">{item.category}</span>
                    <span className="text-stone-400">{item.specs.sku}</span>
                  </div>
                  <h3 className="font-serif text-sm sm:text-base font-semibold text-white tracking-wide leading-tight group-hover:text-[#F3C68F] transition-colors">
                    {item.name}
                  </h3>
                </div>

                <div className="space-y-3 pt-3 border-t border-[#52121a]">
                  <div className="flex justify-between items-center text-xs">
                    <div>
                      <span className="block text-[8px] font-mono text-stone-400 uppercase tracking-wider">Acquisition Price</span>
                      <span className="text-sm font-serif text-[#F3C68F] font-semibold">{formatINR(item.price)}</span>
                    </div>
                    <div className="text-right text-[8px] font-mono text-stone-400">
                      <span>{item.metal}</span>
                      <span className="block text-[#F3C68F]">{item.gemstone} · {item.carats}ct</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedGift(item)}
                    className="w-full py-2.5 bg-[#F3C68F] hover:bg-[#dfb078] text-stone-950 font-mono text-[9px] uppercase tracking-widest font-bold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Gift size={11} />
                    Gifting Desk
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Gift Wrapping Desk Modal Drawer */}
        {selectedGift && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
            <div className="relative w-full max-w-md bg-[#2D060B] border border-[#52121a] p-6 shadow-2xl rounded-2xl text-left text-white">
              <div className="absolute top-4 right-4">
                <button
                  onClick={() => setSelectedGift(null)}
                  className="p-1 text-stone-400 hover:text-white transition-colors cursor-pointer text-xs font-mono"
                >
                  ✕ Close
                </button>
              </div>

              {showSuccess ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#F3C68F]/10 text-[#F3C68F] flex items-center justify-center mx-auto border border-[#F3C68F]/30">
                    <Trophy size={20} className="animate-bounce" />
                  </div>
                  <h4 className="font-serif italic text-lg text-[#F3C68F]">Festive Gift Inscribed</h4>
                  <p className="text-xs text-stone-300 font-sans max-w-xs mx-auto">
                    Masterpiece successfully prepared with complimentary imperial wrapping. Accessing checkout.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <img src={selectedGift.image} alt={selectedGift.name} className="w-16 h-16 object-cover rounded-lg border border-[#52121a]" />
                    <div>
                      <span className="text-[9px] font-mono text-[#F3C68F] uppercase tracking-wider">{selectedGift.category}</span>
                      <h4 className="font-serif text-sm text-white font-light">{selectedGift.name}</h4>
                      <span className="text-sm font-serif text-[#F3C68F]">{formatINR(selectedGift.price)}</span>
                    </div>
                  </div>

                  <div className="space-y-4 border-t border-[#52121a] pt-4">
                    {/* Gift wrapper check */}
                    <div className="flex items-center gap-3 p-3 bg-red-950/40 border border-[#F3C68F]/20 rounded-xl">
                      <input
                        type="checkbox"
                        id="giftWrapCheckbox"
                        checked={hasGiftWrap}
                        onChange={(e) => setHasGiftWrap(e.target.checked)}
                        className="accent-[#F3C68F] h-4.5 w-4.5 rounded cursor-pointer"
                      />
                      <div>
                        <label htmlFor="giftWrapCheckbox" className="text-[10px] font-mono uppercase tracking-wider text-[#F3C68F] cursor-pointer select-none font-bold">
                          Add Imperial Velvet Wrapping (Complimentary)
                        </label>
                        <p className="text-[9px] text-stone-300">
                          Sealed with a gold wax seal and customized botanical card.
                        </p>
                      </div>
                    </div>

                    {/* Card Text */}
                    <div className="space-y-2">
                      <label className="block text-[9px] font-mono uppercase tracking-widest text-stone-400">
                        Inscribe Calligraphy Note
                      </label>
                      <input
                        type="text"
                        maxLength={60}
                        value={giftCardText}
                        onChange={(e) => setGiftCardText(e.target.value)}
                        placeholder="e.g. For Penelope, with love during these holidays"
                        className="w-full px-3 py-2 bg-[#200305] border border-[#52121a] text-stone-100 rounded-lg text-xs font-serif italic tracking-wide focus:border-[#F3C68F] focus:outline-none placeholder-stone-500"
                      />
                      <span className="block text-[8px] font-mono text-stone-400">
                        * Hand-written in pure golden ink on heavy vellum cardstock.
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleAcquireGift(selectedGift)}
                    className="w-full py-3 bg-[#F3C68F] hover:bg-[#dfb078] text-stone-950 font-mono text-[10px] uppercase tracking-widest font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <ShoppingBag size={14} />
                    Confirm Festive Gift Order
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
