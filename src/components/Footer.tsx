/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldCheck, Sparkles, RefreshCcw, HelpCircle, Mail, MapPin, Phone } from "lucide-react";

interface FooterProps {
  onOpenPortal?: () => void;
}

export default function LuxuryFooter({ onOpenPortal }: FooterProps) {
  return (
    <footer className="bg-[#FAF9F6] border-t border-stone-200 text-stone-500 font-serif pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Trust pillars */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-stone-200">
          <div className="flex flex-col items-center text-center p-4">
            <ShieldCheck className="text-[#b89b72] w-6 h-6 mb-3" />
            <h4 className="text-stone-900 text-xs tracking-widest uppercase mb-1 font-sans font-medium">Certified Authenticity</h4>
            <p className="text-[11px] font-serif italic text-stone-500 max-w-xs leading-relaxed">
              Every creation includes a certified Luxury Gemological Certificate of authenticity and origin.
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-4">
            <Sparkles className="text-[#b89b72] w-6 h-6 mb-3" />
            <h4 className="text-stone-900 text-xs tracking-widest uppercase mb-1 font-sans font-medium">Bespoke Engraving</h4>
            <p className="text-[11px] font-serif italic text-stone-500 max-w-xs leading-relaxed">
              Complimentary personalized laser inscription inside any designed setting band.
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-4">
            <RefreshCcw className="text-[#b89b72] w-6 h-6 mb-3" />
            <h4 className="text-stone-900 text-xs tracking-widest uppercase mb-1 font-sans font-medium">Incomparable Service</h4>
            <p className="text-[11px] font-serif italic text-stone-500 max-w-xs leading-relaxed">
              Complimentary resizing, elegant premium gift packaging, and private virtual views.
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-4">
            <HelpCircle className="text-[#b89b72] w-6 h-6 mb-3" />
            <h4 className="text-stone-900 text-xs tracking-widest uppercase mb-1 font-sans font-medium">Ethical Sourcing</h4>
            <p className="text-[11px] font-serif italic text-stone-500 max-w-xs leading-relaxed">
              All LUXEJWEL stones are strictly conflict-free and adhere to international Kimberley standards.
            </p>
          </div>
        </div>

        {/* Brand footer details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 py-12">
          {/* Brand Philosophy */}
          <div>
            <span className="font-serif text-xl tracking-[0.2em] text-[#b89b72] font-light block mb-4 italic uppercase">
              LUXEJWEL
            </span>
            <p className="text-xs font-serif italic text-stone-500 leading-relaxed mb-6">
              LUXEJWEL stands as the pinnacle of elite modern high-jewelry, merging decades of fine gemstone selection with state-of-the-art interactive customization. Our virtual showroom empowers collectors to explore masterpieces that embody celestial elegance and pristine clarity.
            </p>
          </div>

          {/* Boutique Locations */}
          <div>
            <h4 className="text-stone-900 text-xs tracking-widest uppercase mb-4 font-sans font-medium">The Boutiques</h4>
            <ul className="space-y-3 text-xs font-serif italic text-stone-500">
              <li className="flex items-start gap-2">
                <MapPin size={14} className="text-[#b89b72] shrink-0 mt-0.5" />
                <span>Maison Place Vendôme, 12 Rue de la Paix, Paris</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={14} className="text-[#b89b72] shrink-0 mt-0.5" />
                <span>Fifth Avenue Salon, 712 Fifth Ave, New York</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={14} className="text-[#b89b72] shrink-0 mt-0.5" />
                <span>Ginza Sanctuary, 5-Chome Ginza, Tokyo</span>
              </li>
            </ul>
          </div>

          {/* Private Concierge Contacts */}
          <div>
            <h4 className="text-stone-900 text-xs tracking-widest uppercase mb-4 font-sans font-medium">Private Concierge</h4>
            <ul className="space-y-3 text-xs font-serif italic text-stone-500">
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-[#b89b72]" />
                <span>+1 (800) LUXE-JWEL — Elite Line</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-[#b89b72]" />
                <span>concierge@luxejwel.com</span>
              </li>
              <li className="text-[10px] text-[#b89b72]/80 font-serif tracking-wider pt-2 italic">
                AVAILABLE FOR COMPLIMENTARY VIDEO APPOINTMENTS 24/7
              </li>
            </ul>
          </div>
        </div>

        {/* Legal copy */}
        <div className="border-t border-stone-200 pt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] text-stone-400 font-sans">
          <span>© 2026 LUXEJWEL Fine Houses. All Rights Reserved. Inspired by ultimate luxury.</span>
          <div className="flex space-x-6 mt-4 sm:mt-0 items-center">
            <a href="#privacy" className="hover:text-[#b89b72] transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-[#b89b72] transition-colors">Terms of Use</a>
            <a href="#certificate" className="hover:text-[#b89b72] transition-colors">Gem Certificate Registry</a>
            {onOpenPortal && (
              <button 
                onClick={onOpenPortal} 
                className="hover:text-[#b89b72] transition-colors cursor-pointer border-l border-stone-200 pl-6 text-[#b89b72] font-medium tracking-wider uppercase font-mono text-[9px]"
              >
                Maison Curator Portal
              </button>
            )}
          </div>
        </div>

      </div>
    </footer>
  );
}
