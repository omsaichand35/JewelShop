import React, { useState } from "react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle, 
  MessageCircle,
  Compass,
  Tag
} from "lucide-react";
import { APPLICABLE_COUPONS } from "./UserPortal";

export default function ContactModule() {
  // Enquiry form states
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [success, setSuccess] = useState(false);

  const handleEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setName("");
    setMobile("");
    setEmail("");
    setMsg("");
    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <div className="py-12 bg-[#FCFBF9] text-stone-900 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#b89b72] font-semibold mb-3 block">
            Private Atelier Consultations
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl tracking-wide font-light text-stone-900 italic">
            Contact & Enquiries
          </h2>
          <p className="mt-4 font-serif text-xs text-stone-500 max-w-md mx-auto leading-relaxed italic">
            Arrange a private viewing in our high-security showroom suites or submit custom commission requests below.
          </p>
          <div className="w-12 h-[1px] bg-stone-200 mx-auto mt-6" />
        </div>

        {/* 3-Column layout: Info, Form, Coupon Offers */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          
          {/* Column 1: Salon Details & Socials */}
          <div className="bg-white border border-stone-200 p-6 rounded-none shadow-xs space-y-6">
            <h3 className="font-serif text-sm font-medium text-stone-900 border-b border-stone-100 pb-2">
              Our Curators Suites
            </h3>

            <div className="space-y-4 text-xs text-stone-600">
              
              <div className="flex gap-3">
                <MapPin size={16} className="text-[#b89b72] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-stone-800 uppercase text-[9px] font-mono tracking-wider">The Private Salon</h4>
                  <p className="mt-1">742 Kensington High St, London, W8 4SG</p>
                  <p className="text-stone-400 text-[10px]">Private Suite 4A, High-Security Entry</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Phone size={16} className="text-[#b89b72] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-stone-800 uppercase text-[9px] font-mono tracking-wider">Direct Lines</h4>
                  <p className="mt-1">+44 (20) 7946 0192</p>
                  <p className="text-stone-400 text-[10px]">Curator Front Desk</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Mail size={16} className="text-[#b89b72] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-stone-800 uppercase text-[9px] font-mono tracking-wider">Secure Email</h4>
                  <p className="mt-1">atelier@luxejewel.com</p>
                  <p className="text-stone-400 text-[10px]">Bespoke Commissions Desk</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Clock size={16} className="text-[#b89b72] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-stone-800 uppercase text-[9px] font-mono tracking-wider">Salon Hours</h4>
                  <p className="mt-1">Mon - Sat: 10:00 - 19:00</p>
                  <p className="text-stone-400 text-[10px]">Sunday by Elite Appointment Only</p>
                </div>
              </div>

            </div>

            {/* Quick WhatsApp Widget */}
            <div className="pt-4 border-t border-stone-100">
              <a
                href="https://wa.me/442079460192"
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs font-mono uppercase tracking-wider font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                id="whatsapp-chat-link"
              >
                <MessageCircle size={16} className="fill-white" />
                Instantly WhatsApp Curator
              </a>
            </div>
          </div>

          {/* Column 2: Enquiry Form */}
          <div className="bg-white border border-stone-200 p-6 rounded-none shadow-xs">
            <h3 className="font-serif text-sm font-medium text-stone-900 border-b border-stone-100 pb-2 mb-4">
              Lodge Custom Enquiry
            </h3>

            <form onSubmit={handleEnquiry} className="space-y-4">
              <div>
                <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-wider mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Lady Penelope Sterling"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 focus:border-[#b89b72] rounded-xl text-xs font-sans outline-none transition-colors"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-wider mb-1">
                    Mobile / Phone
                  </label>
                  <input
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="+44 20 ..."
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 focus:border-[#b89b72] rounded-xl text-xs font-sans outline-none transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-wider mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="client@luxury.com"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 focus:border-[#b89b72] rounded-xl text-xs font-sans outline-none transition-colors"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-wider mb-1">
                  Bespoke Commission Query
                </label>
                <textarea
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  placeholder="Inscribe your custom metal carats, stones, or viewing dates..."
                  rows={4}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 focus:border-[#b89b72] rounded-xl text-xs font-sans outline-none transition-colors resize-none"
                  required
                />
              </div>

              {success && (
                <div className="p-3 bg-stone-950 text-[#b89b72] border border-[#b89b72]/40 text-center font-serif text-[11px] italic">
                  Thank you. Your request is lodged. A master curator will contact you inside 2 hours.
                </div>
              )}

              <button
                type="submit"
                className="w-full py-2.5 bg-stone-900 hover:bg-[#b89b72] text-white font-mono text-[10px] uppercase tracking-widest transition-colors cursor-pointer flex items-center justify-center gap-2 font-bold"
              >
                <Send size={11} />
                Lodge Enquiry
              </button>
            </form>
          </div>

          {/* Column 3: Custom Coupons & Promotional Offers */}
          <div className="bg-white border border-stone-200 p-6 rounded-none shadow-xs space-y-4">
            <h3 className="font-serif text-sm font-medium text-stone-900 border-b border-stone-100 pb-2">
              Festival & Bridal Offerings
            </h3>

            <div className="space-y-4">
              {APPLICABLE_COUPONS.map((coupon, idx) => (
                <div key={idx} className="border border-[#b89b72]/20 bg-amber-50/5 p-4 rounded-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-8 h-8 bg-[#b89b72]/10 rounded-bl-full flex items-center justify-center text-[#b89b72]">
                    <Tag size={12} />
                  </div>
                  <span className="font-mono text-xs font-bold text-[#b89b72] bg-amber-50 px-2.5 py-0.5 border border-[#b89b72]/30 rounded">
                    {coupon.code}
                  </span>
                  <h4 className="font-serif text-[13px] font-medium text-stone-900 mt-2.5 italic">
                    {coupon.description}
                  </h4>
                  <p className="text-[10px] text-stone-400 font-sans mt-1">
                    Inquire or apply this secure cryptographic code during checkout for a premium value reduction.
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Dynamic Mock Google Maps Layout */}
        <div className="bg-white border border-stone-200 p-4 rounded-none shadow-sm overflow-hidden">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[9px] font-mono uppercase tracking-widest text-stone-400">Atelier Coordinates Pin</span>
            <span className="text-[9px] font-mono text-[#b89b72] flex items-center gap-1">
              <Compass size={11} className="animate-spin-slow" />
              51.5011° N, 0.1919° W
            </span>
          </div>

          <div className="relative h-64 bg-stone-100 border border-stone-200 overflow-hidden flex items-center justify-center">
            {/* Aesthetic grid overlay mocking maps */}
            <div className="absolute inset-0 opacity-[0.15] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />
            
            {/* Mock map features */}
            <div className="absolute top-1/4 left-1/3 w-32 h-6 bg-stone-200 border border-stone-300 rounded-full transform -rotate-12 flex items-center justify-center text-[8px] font-mono text-stone-400 uppercase tracking-widest">
              Kensington High St
            </div>
            <div className="absolute top-2/3 left-1/2 w-24 h-12 bg-emerald-50 border border-emerald-100 rounded-lg flex items-center justify-center text-[8px] font-mono text-emerald-600 uppercase tracking-widest">
              Holland Park
            </div>
            <div className="absolute bottom-1/4 right-1/4 w-32 h-8 bg-stone-200 border border-stone-300 rounded-full transform rotate-45 flex items-center justify-center text-[8px] font-mono text-stone-400 uppercase tracking-widest">
              Earl's Court Rd
            </div>

            {/* Pulsing center marker */}
            <div className="relative z-10 flex flex-col items-center">
              <span className="absolute w-12 h-12 bg-[#b89b72]/20 rounded-full animate-ping" />
              <div className="w-6 h-6 bg-stone-950 border-2 border-[#b89b72] rounded-full flex items-center justify-center text-white shadow-lg relative">
                <MapPin size={12} className="text-[#b89b72]" />
              </div>
              <span className="mt-2 text-[9px] font-mono uppercase bg-stone-900 text-[#b89b72] px-3.5 py-1 tracking-widest font-bold shadow-md">
                LuxeJewel Atelier Private Suite
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
