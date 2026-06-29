/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Sparkles, ShoppingBag, Menu, X, Landmark, Heart } from "lucide-react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  openCart: () => void;
  favoritesCount: number;
  openFavorites: () => void;
  latestCollectionVisible?: boolean;
  festiveCollectionVisible?: boolean;
}

export default function LuxuryHeader({
  activeTab,
  setActiveTab,
  cartCount,
  openCart,
  favoritesCount,
  openFavorites,
  latestCollectionVisible = false,
  festiveCollectionVisible = false
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigationItems = [
    { id: "showroom", label: "Showroom" },
    ...(latestCollectionVisible ? [{ id: "latest", label: "Latest" }] : []),
    ...(festiveCollectionVisible ? [{ id: "festive", label: "Festive Gala" }] : []),
    { id: "albums", label: "Albums" },
    { id: "films", label: "Atelier Films" },
    { id: "sizer", label: "Size Guider" },
    { id: "reviews", label: "Client Reviews" },
    { id: "contact", label: "Contact Us" },
    { id: "account", label: "My Account" }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-stone-150 text-stone-900 h-20 flex items-center shadow-xs transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex items-center justify-between h-20">
          
          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-stone-600 hover:text-[#b89b72] focus:outline-none transition-colors"
              id="mobile-menu-btn"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {/* Luxury Brand Logo */}
          <div className="flex-1 flex justify-center md:justify-start">
            <div 
              onClick={() => setActiveTab("showroom")}
              className="cursor-pointer flex flex-col items-start group"
            >
              <span className="font-serif text-2.5xl tracking-[0.25em] italic text-stone-900 font-light group-hover:text-[#b89b72] transition-all duration-300 uppercase">
                LUXEJWEL
              </span>
              <span className="text-[7px] tracking-[0.4em] uppercase text-stone-400 font-sans block mt-0.5 ml-0.5 group-hover:text-[#b89b72] transition-colors">
                Fine Haute Joaillerie
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-12 text-[11px] uppercase tracking-[0.22em] font-medium">
            {navigationItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`transition-all duration-300 relative pb-1 cursor-pointer hover:text-[#b89b72] ${
                  activeTab === item.id
                    ? "text-[#b89b72] font-semibold"
                    : "text-stone-500"
                }`}
                id={`nav-${item.id}`}
              >
                {item.label}
                {activeTab === item.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#b89b72]" />
                )}
              </button>
            ))}
          </nav>

          {/* Cart / Luxury Perks Indicators */}
          <div className="flex-1 flex items-center justify-end space-x-6">
            {/* VIP Lounge Badge */}
            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 bg-[#b89b72]/5 border border-[#b89b72]/15 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#b89b72] animate-pulse" />
              <span className="text-[9px] uppercase tracking-widest text-[#9c8059] font-medium font-mono">
                Maison Salon
              </span>
            </div>

            {/* Wishlist */}
            <button
              onClick={openFavorites}
              className="relative p-2 text-stone-600 hover:text-[#b89b72] transition-colors cursor-pointer"
              aria-label="Wishlist"
              id="wishlist-btn"
            >
              <Heart size={18} className={favoritesCount > 0 ? "fill-[#b89b72] text-[#b89b72] stroke-[#b89b72]" : ""} />
              {favoritesCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center px-1.5 py-0.5 text-[9px] font-mono font-bold leading-none text-white bg-[#b89b72] rounded-full">
                  {favoritesCount}
                </span>
              )}
            </button>

            {/* Cart */}
            <button
              onClick={openCart}
              className="relative p-2 text-stone-600 hover:text-[#b89b72] transition-colors cursor-pointer"
              aria-label="Luxury Cart"
              id="cart-btn"
            >
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 inline-flex items-center justify-center px-1.5 py-0.5 text-[9px] font-mono font-bold leading-none text-white bg-[#b89b72] rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-stone-200 shadow-lg z-50">
          <div className="px-4 py-3 space-y-2">
            {navigationItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-3 font-serif text-[13px] tracking-widest uppercase rounded-none transition-all ${
                  activeTab === item.id
                    ? "bg-[#b89b72]/10 text-[#b89b72] font-semibold border-l-2 border-[#b89b72]"
                    : "text-stone-600 hover:bg-stone-50 hover:text-stone-900"
                }`}
                id={`mobile-nav-${item.id}`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
