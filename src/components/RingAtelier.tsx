/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { CustomRingConfig, JewelryItem } from "../types";
import { Sparkles, FileText, ShoppingBag, Sliders, Info, Shield, CheckCircle, HelpCircle } from "lucide-react";
import { formatINR } from "../utils";

interface RingAtelierProps {
  onAddToCart: (item: JewelryItem, engraving?: string) => void;
  initialGemstone?: string;
  initialMetal?: string;
}

export default function RingAtelier({
  onAddToCart,
  initialGemstone,
  initialMetal,
}: RingAtelierProps) {
  // Translate initial values
  const getInitialStone = () => {
    if (!initialGemstone) return "diamond";
    const st = initialGemstone.toLowerCase();
    if (st.includes("sapphire")) return "sapphire";
    if (st.includes("emerald")) return "emerald";
    if (st.includes("ruby")) return "ruby";
    return "diamond";
  };

  const getInitialMetal = () => {
    if (!initialMetal) return "platinum";
    const mt = initialMetal.toLowerCase();
    if (mt.includes("yellow")) return "yellow-gold";
    if (mt.includes("rose")) return "rose-gold";
    return "platinum";
  };

  const [config, setConfig] = useState<CustomRingConfig>({
    style: "classic",
    metal: getInitialMetal(),
    gemstone: getInitialStone(),
    cut: "round",
    carats: 1.5,
    ringSize: 6.5,
    engraving: "",
  });

  const [viewAngle, setViewAngle] = useState<"top" | "side" | "hand">("top");
  const [showCertificate, setShowCertificate] = useState<boolean>(false);

  const styleLabels = {
    classic: "Prong Solitaire",
    halo: "Pavé Halo",
    vintage: "Art Deco Vintage",
    tension: "Architectural Tension",
    pave: "Side-Stone Pavé",
  };

  const metalLabels = {
    "yellow-gold": "18K Yellow Gold",
    platinum: "Pure Platinum 950",
    "rose-gold": "18K Rose Gold",
  };

  const stoneLabels = {
    diamond: "Brilliant White Diamond",
    sapphire: "Ceylon Blue Sapphire",
    emerald: "Colombian Green Emerald",
    ruby: "Burmese Red Ruby",
  };

  const cutLabels = {
    round: "Round Brilliant",
    princess: "Princess Cut",
    oval: "Oval Cut",
    emerald: "Emerald Cut",
  };

  // Pricing calculations
  const calculatePrice = () => {
    // Metal Base
    let metalPrice = 1200; // gold
    if (config.metal === "platinum") metalPrice = 1900;
    if (config.metal === "rose-gold") metalPrice = 1400;

    // Setting details
    let settingPrice = 0;
    if (config.style === "halo") settingPrice = 850;
    if (config.style === "vintage") settingPrice = 600;
    if (config.style === "pave") settingPrice = 750;
    if (config.style === "tension") settingPrice = 450;

    // Stone Price per Carat
    let stonePricePerCarat = 4500; // diamond
    if (config.gemstone === "sapphire") stonePricePerCarat = 2800;
    if (config.gemstone === "emerald") stonePricePerCarat = 3500;
    if (config.gemstone === "ruby") stonePricePerCarat = 3200;

    // Exponential scaling with carats (larger stones are rarer & exponentially costlier)
    const stonePrice = config.carats * stonePricePerCarat * (1 + config.carats * 0.12);
    
    // Inscription cost
    const engravingPrice = config.engraving ? 50 : 0;

    return Math.round(metalPrice + settingPrice + stonePrice + engravingPrice);
  };

  const totalValue = calculatePrice();

  // Helper colors for drawing
  const getMetalHex = () => {
    if (config.metal === "yellow-gold") return { main: "#D4AF37", light: "#F3E5AB", dark: "#AA7C11" };
    if (config.metal === "rose-gold") return { main: "#E0A499", light: "#F5D6D1", dark: "#B36B5F" };
    return { main: "#E2E8F0", light: "#FFFFFF", dark: "#94A3B8" }; // Platinum
  };

  const getGemstoneHex = () => {
    if (config.gemstone === "sapphire") return { main: "#2563EB", light: "#93C5FD", dark: "#1E3A8A", glow: "rgba(37,99,235,0.4)" };
    if (config.gemstone === "emerald") return { main: "#10B981", light: "#A7F3D0", dark: "#064E3B", glow: "rgba(16,185,129,0.4)" };
    if (config.gemstone === "ruby") return { main: "#EF4444", light: "#FCA5A5", dark: "#7F1D1D", glow: "rgba(239,68,68,0.4)" };
    return { main: "#E0F2FE", light: "#FFFFFF", dark: "#7DD3FC", glow: "rgba(255,255,255,0.5)" }; // Diamond
  };

  const colors = getMetalHex();
  const gemColors = getGemstoneHex();

  // Generate Unique SKU
  const getBespokeSKU = () => {
    const styleCode = config.style.substring(0, 2).toUpperCase();
    const metalCode = config.metal === "yellow-gold" ? "YG" : config.metal === "rose-gold" ? "RG" : "PL";
    const stoneCode = config.gemstone.substring(0, 2).toUpperCase();
    const caratCode = config.carats.toFixed(1).replace(".", "");
    return `BESPOKE-${styleCode}-${metalCode}-${stoneCode}-${caratCode}`;
  };

  // Convert custom config into a pseudo-JewelryItem so it can go to cart
  const handleAcquireBespoke = () => {
    const bespokeItem: JewelryItem = {
      id: `custom-ring-${Date.now()}`,
      name: `Bespoke ${stoneLabels[config.configName || config.gemstone]} ${styleLabels[config.style]}`,
      category: "ring",
      price: totalValue,
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600", // placeholder base
      metal: metalLabels[config.metal],
      gemstone: stoneLabels[config.gemstone],
      carats: config.carats,
      description: `Bespoke masterwork commissioned by LUXEJWEL. Features a premium ${config.carats} carat ${cutLabels[config.cut]} ${stoneLabels[config.gemstone]} on a custom setting. Ring size ${config.ringSize}.`,
      specs: {
        metal: metalLabels[config.metal],
        stone: `${cutLabels[config.cut]} ${stoneLabels[config.gemstone]}`,
        clarity: "IF - VVS1 (Sourced Extra-Fine)",
        color: config.gemstone === "diamond" ? "D (Perfect Colorless)" : "Royal Hue Selection",
        sku: getBespokeSKU()
      }
    };
    onAddToCart(bespokeItem, config.engraving);
  };

  return (
    <div className="py-12 bg-[#0a0a0a] text-neutral-100 min-h-screen font-sans sophisticated-grid-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header and description */}
        <div className="text-center mb-12">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#b89b72] font-semibold mb-2 block">
            The Custom Atelier
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl tracking-wide font-light text-white leading-tight italic">
            Design Your Heirloom Ring
          </h2>
          <p className="mt-3 text-xs text-white/50 max-w-lg mx-auto font-serif italic leading-relaxed">
            Select premium metal alloys, hand-graded ethically sourced conflict-free gems, and custom prongs to shape your eternal promise.
          </p>
          <div className="w-12 h-[1px] bg-white/20 mx-auto mt-6" />
        </div>

        {/* Dynamic Studio Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Panel: Setting sliders & attributes (5 cols) */}
          <div className="lg:col-span-5 bg-[#0d0d0d]/80 border border-white/5 rounded-none p-6 md:p-8 flex flex-col justify-between shadow-2xl backdrop-blur-md">
            <div className="space-y-6">
              <div className="flex items-center gap-1.5 border-b border-white/5 pb-3">
                <Sliders size={14} className="text-[#b89b72]" />
                <h3 className="font-sans text-xs tracking-widest uppercase text-white font-medium">Atelier Parameters</h3>
              </div>

              {/* Metal Alloy Alloy Selector */}
              <div className="space-y-2">
                <label className="block text-[11px] uppercase tracking-wider text-white/40 font-mono">1. Precious Alloy</label>
                <div className="grid grid-cols-3 gap-2">
                  {(["platinum", "yellow-gold", "rose-gold"] as const).map((m) => (
                    <button
                      key={m}
                      onClick={() => setConfig({ ...config, metal: m })}
                      className={`py-2 px-1 rounded-none text-[10px] font-sans border transition-all cursor-pointer ${
                        config.metal === m
                          ? "bg-white/10 text-white border-white/25 font-semibold"
                          : "bg-[#0a0a0a] border-white/5 text-white/50 hover:bg-white/5 hover:text-white"
                      }`}
                      id={`atelier-metal-${m}`}
                    >
                      {m === "platinum" ? "Platinum" : m === "yellow-gold" ? "Yellow Gold" : "Rose Gold"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Gemstone Choice */}
              <div className="space-y-2">
                <label className="block text-[11px] uppercase tracking-wider text-white/40 font-mono">2. Center Gemstone</label>
                <div className="grid grid-cols-4 gap-2">
                  {(["diamond", "sapphire", "emerald", "ruby"] as const).map((g) => (
                    <button
                      key={g}
                      onClick={() => setConfig({ ...config, gemstone: g })}
                      className={`py-2 px-1 rounded-none text-[10px] font-sans border transition-all cursor-pointer capitalize ${
                        config.gemstone === g
                          ? "bg-white/10 text-white border-white/25 font-semibold"
                          : "bg-[#0a0a0a] border-white/5 text-white/50 hover:bg-white/5 hover:text-white"
                      }`}
                      id={`atelier-gem-${g}`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {/* Stone Cut */}
              <div className="space-y-2">
                <label className="block text-[11px] uppercase tracking-wider text-white/40 font-mono">3. Gemstone Cut / Shape</label>
                <div className="grid grid-cols-4 gap-2">
                  {(["round", "princess", "oval", "emerald"] as const).map((c) => (
                    <button
                      key={c}
                      onClick={() => setConfig({ ...config, cut: c })}
                      className={`py-2 px-1 rounded-none text-[10px] font-sans border transition-all cursor-pointer capitalize ${
                        config.cut === c
                          ? "bg-white/10 text-white border-white/25 font-semibold"
                          : "bg-[#0a0a0a] border-white/5 text-white/50 hover:bg-white/5 hover:text-white"
                      }`}
                      id={`atelier-cut-${c}`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              {/* Setting Style */}
              <div className="space-y-2">
                <label className="block text-[11px] uppercase tracking-wider text-white/40 font-mono">4. Crown / Setting Style</label>
                <div className="grid grid-cols-2 gap-2">
                  {(["classic", "halo", "vintage", "tension", "pave"] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => setConfig({ ...config, style: s })}
                      className={`py-2.5 px-3 rounded-none text-[10px] font-sans border transition-all cursor-pointer text-left ${
                        config.style === s
                          ? "bg-white/10 text-white border-white/25 font-semibold"
                          : "bg-[#0a0a0a] border-white/5 text-white/50 hover:bg-white/5 hover:text-white"
                      }`}
                      id={`atelier-style-${s}`}
                    >
                      {styleLabels[s]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sliders Area */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                
                {/* Carats Weight Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[11px] font-mono">
                    <span className="text-white/40 uppercase tracking-wider">5. Carat weight</span>
                    <span className="text-[#b89b72] font-semibold">{config.carats.toFixed(2)} Carats</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="5.0"
                    step="0.1"
                    value={config.carats}
                    onChange={(e) => setConfig({ ...config, carats: Number(e.target.value) })}
                    className="w-full accent-[#b89b72] bg-[#0a0a0a] h-1 rounded-none cursor-pointer"
                    id="atelier-slider-carat"
                  />
                  <span className="text-[9px] text-white/30 block">Sizing available up to 5.0 ct. rare select</span>
                </div>

                {/* Ring Sizer Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[11px] font-mono">
                    <span className="text-white/40 uppercase tracking-wider">6. Ring Size (US)</span>
                    <span className="text-[#b89b72] font-semibold">Size {config.ringSize}</span>
                  </div>
                  <input
                    type="range"
                    min="4"
                    max="12"
                    step="0.5"
                    value={config.ringSize}
                    onChange={(e) => setConfig({ ...config, ringSize: Number(e.target.value) })}
                    className="w-full accent-[#b89b72] bg-[#0a0a0a] h-1 rounded-none cursor-pointer"
                    id="atelier-slider-size"
                  />
                  <span className="text-[9px] text-white/30 block">Consult Sizer & Guides for perfect size</span>
                </div>

              </div>

              {/* Custom engraving inscription */}
              <div className="space-y-2 pt-2">
                <label className="block text-[11px] uppercase tracking-wider text-white/40 font-mono">
                  7. Custom Laser Inscription
                </label>
                <input
                  type="text"
                  placeholder="e.g., FOREVER US 2026..."
                  maxLength={18}
                  value={config.engraving}
                  onChange={(e) => setConfig({ ...config, engraving: e.target.value.toUpperCase() })}
                  className="block w-full px-3 py-2 bg-[#0a0a0a] border border-white/10 rounded-none text-white placeholder-white/25 focus:outline-none focus:border-white/30 text-xs font-mono transition-all"
                  id="atelier-engraving-input"
                />
                <p className="text-[9px] text-white/30 font-serif italic">
                  Complimentary laser inscription inside the inner band (letters/dates).
                </p>
              </div>

            </div>

            {/* Price section and certificate launch */}
            <div className="mt-8 pt-6 border-t border-white/5 flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <div className="flex flex-col">
                  <span className="text-[9px] text-white/40 uppercase tracking-widest font-mono">Total Certified Value</span>
                  <span className="font-serif text-2xl text-[#b89b72] font-light tracking-wider">{formatINR(totalValue)}</span>
                </div>
                <button
                  onClick={() => setShowCertificate(true)}
                  className="px-3 py-1.5 bg-[#0a0a0a] border border-white/10 text-[10px] uppercase font-mono tracking-wider text-white/80 rounded-none hover:bg-white/5 cursor-pointer flex items-center gap-1.5"
                  id="certify-creation-btn"
                >
                  <FileText size={12} />
                  Certify Value
                </button>
              </div>

              <button
                onClick={handleAcquireBespoke}
                className="w-full py-3 bg-white text-black hover:bg-black hover:text-white hover:border-white/20 border border-transparent font-serif text-[11px] uppercase tracking-[0.25em] font-medium rounded-none shadow-lg cursor-pointer flex items-center justify-center gap-2 transition-all duration-300"
                id="acquire-bespoke-btn"
              >
                <ShoppingBag size={14} />
                Acquire Bespoke Creation
              </button>
            </div>

          </div>

          {/* Right Panel: Interactive 3D SVG projection rendering (7 cols) */}
          <div className="lg:col-span-7 bg-[#0d0d0d] border border-white/5 rounded-none p-6 flex flex-col justify-between items-center relative overflow-hidden min-h-[400px] md:min-h-[500px]">
            
            {/* Shimmer reflections background */}
            <div className="absolute inset-0 bg-gradient-to-tr from-neutral-950 via-neutral-900/10 to-neutral-950 opacity-40 pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-white/5 rounded-full blur-3xl pointer-events-none" />

            {/* Top view controls */}
            <div className="w-full flex justify-between items-center z-10">
              <div className="flex flex-col">
                <span className="text-[9px] uppercase tracking-widest font-mono text-[#b89b72]">Bespoke Atelier Projection</span>
                <span className="text-xs text-white/50 font-serif mt-1 capitalize italic">{styleLabels[config.style]} in {metalLabels[config.metal]}</span>
              </div>
              <div className="flex gap-1.5 bg-[#0a0a0a] p-1 border border-white/5 rounded-none">
                {(["top", "side", "hand"] as const).map((angle) => (
                  <button
                    key={angle}
                    onClick={() => setViewAngle(angle)}
                    className={`px-3 py-1.5 text-[9px] uppercase font-mono tracking-widest cursor-pointer transition-colors rounded-none ${
                      viewAngle === angle ? "bg-white text-black font-semibold" : "text-white/40 hover:text-white"
                    }`}
                  >
                    {angle}
                  </button>
                ))}
              </div>
            </div>

            {/* Projection Drawer (The absolute core gorgeous visualization) */}
            <div className="relative w-full max-w-sm aspect-square flex items-center justify-center py-6 my-auto z-10">
              
              {viewAngle === "top" && (
                <svg viewBox="0 0 200 200" className="w-64 h-64 drop-shadow-[0_15px_30px_rgba(0,0,0,0.7)]">
                  {/* Subtle outer halo shadow glow */}
                  <circle cx="100" cy="100" r="45" fill="none" stroke={config.style === "halo" ? gemColors.glow : "none"} strokeWidth="15" opacity="0.4" />
                  
                  {/* The Metal Band Ring Shank (Top Down View) */}
                  <circle cx="100" cy="100" r="45" fill="none" stroke={colors.dark} strokeWidth="8" />
                  <circle cx="100" cy="100" r="45" fill="none" stroke={colors.main} strokeWidth="6" />
                  {/* Highlight sheen */}
                  <circle cx="100" cy="100" r="45" fill="none" stroke={colors.light} strokeWidth="2" strokeDasharray="30 80" />

                  {/* Pavé diamonds on shank side wings */}
                  {config.style === "pave" && (
                    <>
                      {/* Left wing diamonds */}
                      <circle cx="65" cy="100" r="2.5" fill="#E2E8F0" stroke="#FFFFFF" strokeWidth="0.5" />
                      <circle cx="72" cy="100" r="2.5" fill="#E2E8F0" stroke="#FFFFFF" strokeWidth="0.5" />
                      <circle cx="79" cy="100" r="2" fill="#E2E8F0" stroke="#FFFFFF" strokeWidth="0.5" />
                      {/* Right wing diamonds */}
                      <circle cx="135" cy="100" r="2.5" fill="#E2E8F0" stroke="#FFFFFF" strokeWidth="0.5" />
                      <circle cx="128" cy="100" r="2.5" fill="#E2E8F0" stroke="#FFFFFF" strokeWidth="0.5" />
                      <circle cx="121" cy="100" r="2" fill="#E2E8F0" stroke="#FFFFFF" strokeWidth="0.5" />
                    </>
                  )}

                  {/* Vintage scroll details around the center crown */}
                  {config.style === "vintage" && (
                    <g stroke={colors.main} strokeWidth="2" fill="none">
                      <path d="M 85,100 C 85,85 100,85 100,100" />
                      <path d="M 115,100 C 115,115 100,115 100,100" />
                      <circle cx="100" cy="100" r="18" stroke={colors.dark} strokeWidth="1" strokeDasharray="2,3" />
                    </g>
                  )}

                  {/* Halo setting: a cluster of micro diamonds surrounding the center */}
                  {config.style === "halo" && (
                    <g>
                      <circle cx="100" cy="100" r="22" fill="none" stroke="#E2E8F0" strokeWidth="4" />
                      <circle cx="100" cy="100" r="22" fill="none" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="4 4" />
                    </g>
                  )}

                  {/* Gemstone Prongs (Holds the gemstone in place) */}
                  {config.style !== "tension" && (
                    <g fill={colors.light} stroke={colors.dark} strokeWidth="1">
                      {/* 6 Claws around the stone */}
                      <circle cx="100" cy="84" r="2.5" />
                      <circle cx="100" cy="116" r="2.5" />
                      <circle cx="86" cy="92" r="2.5" />
                      <circle cx="114" cy="92" r="2.5" />
                      <circle cx="86" cy="108" r="2.5" />
                      <circle cx="114" cy="108" r="2.5" />
                    </g>
                  )}

                  {/* Tension metallic side grip buffers */}
                  {config.style === "tension" && (
                    <g fill={colors.main}>
                      <rect x="76" y="97" width="8" height="6" rx="1" />
                      <rect x="116" y="97" width="8" height="6" rx="1" />
                    </g>
                  )}

                  {/* CENTER GEMSTONE SHAPE & FACETS */}
                  <g filter={`drop-shadow(0 0 8px ${gemColors.glow})`}>
                    
                    {config.cut === "round" && (
                      <g>
                        {/* Base cut boundary based on carat size */}
                        <circle cx="100" cy="100" r={10 + config.carats * 3.5} fill={gemColors.main} stroke={gemColors.dark} strokeWidth="1" />
                        {/* Brillant Facet overlay lines */}
                        <circle cx="100" cy="100" r={5 + config.carats * 1.5} fill={gemColors.light} opacity="0.3" stroke={gemColors.light} strokeWidth="0.5" />
                        <line x1="100" y1="100" x2="100" y2={100 - (10 + config.carats * 3.5)} stroke={gemColors.light} strokeWidth="0.5" opacity="0.6" />
                        <line x1="100" y1="100" x2="100" y2={100 + (10 + config.carats * 3.5)} stroke={gemColors.light} strokeWidth="0.5" opacity="0.6" />
                        <line x1="100" y1="100" x2={100 - (10 + config.carats * 3.5)} y2="100" stroke={gemColors.light} strokeWidth="0.5" opacity="0.6" />
                        <line x1="100" y1="100" x2={100 + (10 + config.carats * 3.5)} y2="100" stroke={gemColors.light} strokeWidth="0.5" opacity="0.6" />
                        <polygon points={`100,100 ${100 - (7 + config.carats * 2.5)},${100 - (7 + config.carats * 2.5)} ${100 + (7 + config.carats * 2.5)},${100 - (7 + config.carats * 2.5)}`} fill="none" stroke={gemColors.light} strokeWidth="0.5" opacity="0.4" />
                        <polygon points={`100,100 ${100 - (7 + config.carats * 2.5)},${100 + (7 + config.carats * 2.5)} ${100 + (7 + config.carats * 2.5)},${100 + (7 + config.carats * 2.5)}`} fill="none" stroke={gemColors.light} strokeWidth="0.5" opacity="0.4" />
                      </g>
                    )}

                    {config.cut === "princess" && (
                      <g>
                        {/* Square setting size */}
                        <rect x={100 - (10 + config.carats * 3.2)} y={100 - (10 + config.carats * 3.2)} width={(10 + config.carats * 3.2) * 2} height={(10 + config.carats * 3.2) * 2} fill={gemColors.main} stroke={gemColors.dark} strokeWidth="1" rx="0.5" />
                        {/* Star and chevron facets */}
                        <line x1="100" y1={100 - (10 + config.carats * 3.2)} x2="100" y2={100 + (10 + config.carats * 3.2)} stroke={gemColors.light} strokeWidth="0.5" opacity="0.7" />
                        <line x1={100 - (10 + config.carats * 3.2)} y1="100" x2={100 + (10 + config.carats * 3.2)} y2="100" stroke={gemColors.light} strokeWidth="0.5" opacity="0.7" />
                        <line x1={100 - (10 + config.carats * 3.2)} y1={100 - (10 + config.carats * 3.2)} x2={100 + (10 + config.carats * 3.2)} y2={100 + (10 + config.carats * 3.2)} stroke={gemColors.light} strokeWidth="0.5" opacity="0.6" />
                        <line x1={100 + (10 + config.carats * 3.2)} y1={100 - (10 + config.carats * 3.2)} x2={100 - (10 + config.carats * 3.2)} y2={100 + (10 + config.carats * 3.2)} stroke={gemColors.light} strokeWidth="0.5" opacity="0.6" />
                        <rect x={100 - (5 + config.carats * 1.5)} y={100 - (5 + config.carats * 1.5)} width={(5 + config.carats * 1.5) * 2} height={(5 + config.carats * 1.5) * 2} fill="none" stroke={gemColors.light} strokeWidth="0.5" opacity="0.4" />
                      </g>
                    )}

                    {config.cut === "oval" && (
                      <g>
                        <ellipse cx="100" cy="100" rx={10 + config.carats * 4.2} ry={10 + config.carats * 2.8} fill={gemColors.main} stroke={gemColors.dark} strokeWidth="1" />
                        {/* Facet loops */}
                        <line x1="100" y1={100 - (10 + config.carats * 2.8)} x2="100" y2={100 + (10 + config.carats * 2.8)} stroke={gemColors.light} strokeWidth="0.5" opacity="0.7" />
                        <line x1={100 - (10 + config.carats * 4.2)} y1="100" x2={100 + (10 + config.carats * 4.2)} y2="100" stroke={gemColors.light} strokeWidth="0.5" opacity="0.7" />
                        <ellipse cx="100" cy="100" rx={5 + config.carats * 2} ry={5 + config.carats * 1.2} fill="none" stroke={gemColors.light} strokeWidth="0.5" opacity="0.4" />
                      </g>
                    )}

                    {config.cut === "emerald" && (
                      <g>
                        {/* Step cut rectangular boundary */}
                        <rect x={100 - (12 + config.carats * 3.5)} y={100 - (8 + config.carats * 2.2)} width={(12 + config.carats * 3.5) * 2} height={(8 + config.carats * 2.2) * 2} rx="2" fill={gemColors.main} stroke={gemColors.dark} strokeWidth="1" />
                        {/* Stepped concentric facets */}
                        <rect x={100 - (8 + config.carats * 2.5)} y={100 - (5 + config.carats * 1.5)} width={(8 + config.carats * 2.5) * 2} height={(5 + config.carats * 1.5) * 2} rx="1.5" fill="none" stroke={gemColors.light} strokeWidth="0.5" opacity="0.6" />
                        <rect x={100 - (4 + config.carats * 1.2)} y={100 - (2 + config.carats * 0.8)} width={(4 + config.carats * 1.2) * 2} height={(2 + config.carats * 0.8) * 2} rx="1" fill="none" stroke={gemColors.light} strokeWidth="0.5" opacity="0.4" />
                        {/* Diagonal corner facet lines */}
                        <line x1={100 - (12 + config.carats * 3.5)} y1={100 - (8 + config.carats * 2.2)} x2={100 - (8 + config.carats * 2.5)} y2={100 - (5 + config.carats * 1.5)} stroke={gemColors.light} strokeWidth="0.5" opacity="0.6" />
                        <line x1={100 + (12 + config.carats * 3.5)} y1={100 - (8 + config.carats * 2.2)} x2={100 + (8 + config.carats * 2.5)} y2={100 - (5 + config.carats * 1.5)} stroke={gemColors.light} strokeWidth="0.5" opacity="0.6" />
                        <line x1={100 - (12 + config.carats * 3.5)} y1={100 + (8 + config.carats * 2.2)} x2={100 - (8 + config.carats * 2.5)} y2={100 + (5 + config.carats * 1.5)} stroke={gemColors.light} strokeWidth="0.5" opacity="0.6" />
                        <line x1={100 + (12 + config.carats * 3.5)} y1={100 + (8 + config.carats * 2.2)} x2={100 + (8 + config.carats * 2.5)} y2={100 + (5 + config.carats * 1.5)} stroke={gemColors.light} strokeWidth="0.5" opacity="0.6" />
                      </g>
                    )}

                  </g>
                </svg>
              )}

              {viewAngle === "side" && (
                <svg viewBox="0 0 200 200" className="w-64 h-64 drop-shadow-[0_15px_30px_rgba(0,0,0,0.7)]">
                  {/* Metal Band Profile (Shank) */}
                  <ellipse cx="100" cy="135" rx="42" ry="42" fill="none" stroke={colors.dark} strokeWidth="6" />
                  <ellipse cx="100" cy="135" rx="42" ry="42" fill="none" stroke={colors.main} strokeWidth="4" />
                  <ellipse cx="100" cy="135" rx="42" ry="42" fill="none" stroke={colors.light} strokeWidth="1" strokeDasharray="30 40" />

                  {/* Inner engraving text projected */}
                  {config.engraving && (
                    <text x="100" y="155" fill={colors.light} fontSize="7" fontFamily="serif" letterSpacing="0.5" textAnchor="middle" opacity="0.6" className="font-mono">
                      {config.engraving.substring(0, 15)}
                    </text>
                  )}

                  {/* Crown Prongs / Mount basket */}
                  <path d="M 80,93 L 100,120 L 120,93 Z" fill="none" stroke={colors.main} strokeWidth="2" />
                  <line x1="100" y1="120" x2="100" y2="93" stroke={colors.light} strokeWidth="2" />

                  {/* Crown details */}
                  {config.style === "halo" && (
                    <ellipse cx="100" cy="90" rx="28" ry="4" fill="#E2E8F0" stroke="#FFFFFF" strokeWidth="1" />
                  )}
                  {config.style === "vintage" && (
                    <path d="M 82,93 Q 100,105 118,93" fill="none" stroke={colors.main} strokeWidth="2" />
                  )}

                  {/* Gemstone Profile View */}
                  <g filter={`drop-shadow(0 -5px 8px ${gemColors.glow})`}>
                    {/* Gem Table (Flat Top) */}
                    <polygon 
                      points={`82,90 ${100 - (10 + config.carats * 2)},${90 - (5 + config.carats * 1.5)} ${100 + (10 + config.carats * 2)},${90 - (5 + config.carats * 1.5)} 118,90 100,108`} 
                      fill={gemColors.main} 
                      stroke={gemColors.dark} 
                      strokeWidth="1" 
                    />
                    {/* Facet luster */}
                    <polygon 
                      points={`100,108 ${100 - (10 + config.carats * 2)},${90 - (5 + config.carats * 1.5)} 100,90`} 
                      fill={gemColors.light} 
                      opacity="0.3" 
                    />
                    <polygon 
                      points={`100,108 ${100 + (10 + config.carats * 2)},${90 - (5 + config.carats * 1.5)} 100,90`} 
                      fill={gemColors.light} 
                      opacity="0.3" 
                    />
                  </g>

                  {/* Front Prongs overlay */}
                  <line x1="82" y1="88" x2="84" y2="95" stroke={colors.light} strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="118" y1="88" x2="116" y2="95" stroke={colors.light} strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              )}

              {viewAngle === "hand" && (
                <div className="relative w-full h-full rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800">
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400"
                    alt="Hand wearing ring mockup"
                    className="w-full h-full object-cover opacity-70"
                    referrerPolicy="no-referrer"
                  />
                  {/* Floating visual of the ring placed exactly on the ring finger */}
                  <div className="absolute top-[62%] left-[45%] translate-x-[-50%] translate-y-[-50%] rotate-[-12deg] drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]">
                    <svg viewBox="0 0 200 200" className="w-16 h-16">
                      {/* Scaled Top down ring profile */}
                      <circle cx="100" cy="100" r="45" fill="none" stroke={colors.main} strokeWidth="10" />
                      <circle cx="100" cy="100" r="45" fill="none" stroke={colors.light} strokeWidth="2" strokeDasharray="30 40" />
                      <circle cx="100" cy="100" r={10 + config.carats * 3} fill={gemColors.main} stroke={gemColors.dark} strokeWidth="1" />
                    </svg>
                  </div>
                  <div className="absolute bottom-2 left-2 bg-neutral-950/80 px-2.5 py-1 rounded text-[9px] text-neutral-400 font-sans">
                    Simulated Ring Placement Size {config.ringSize}
                  </div>
                </div>
              )}

            </div>

            {/* Atelier Perks Footer */}
            <div className="w-full bg-neutral-900/60 border border-amber-900/10 rounded-2xl p-4 flex gap-4 items-center z-10">
              <Shield className="text-amber-500 shrink-0" size={18} />
              <div className="text-[11px] font-sans text-neutral-400 leading-normal">
                <span className="text-amber-400 font-semibold uppercase font-mono text-[9px] tracking-widest block mb-0.5">LuxeJwel Pledge</span>
                This commission is hand-graded and signed by our Resident Master Gemologist. Features an internally flawless clarity tier and complimentary armored shipping.
              </div>
            </div>

          </div>

        </div>

        {/* Certificate of authenticity modal popup */}
        {showCertificate && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/80 backdrop-blur-md">
            <div 
              className="relative w-full max-w-lg bg-[#FAF9F5] text-neutral-900 p-8 sm:p-10 rounded-xl shadow-2xl border-4 border-[#C5A880] flex flex-col items-center text-center font-serif"
              id="gem-cert-modal"
            >
              
              <button
                onClick={() => setShowCertificate(false)}
                className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-neutral-900 focus:outline-none cursor-pointer"
                id="close-cert-btn"
              >
                ✕
              </button>

              {/* Certificate Borders */}
              <div className="border border-[#C5A880] w-full p-6 sm:p-8 flex flex-col items-center">
                
                {/* Gold Seal Header */}
                <div className="w-12 h-12 rounded-full border border-[#C5A880] flex items-center justify-center text-amber-600 bg-neutral-50 mb-4 shadow">
                  ✧
                </div>

                <h3 className="text-xs uppercase tracking-[0.3em] text-[#C5A880] font-mono mb-1">LUXEJWEL</h3>
                <h4 className="text-xl sm:text-2xl font-light tracking-wide text-neutral-800 uppercase mb-6">Certificate of Authenticity</h4>
                
                <p className="text-[11px] font-sans text-neutral-500 leading-relaxed max-w-sm mb-6">
                  This document certifies that the custom bespoke masterpiece detailed below has been individually designed, hand-crafted, and certified under strict Maison Gemological Standards.
                </p>

                {/* Specs Box */}
                <div className="w-full bg-neutral-100 border border-neutral-200/60 p-4 rounded-lg font-sans text-[11px] text-left text-neutral-700 space-y-2.5 mb-6">
                  <div className="flex justify-between border-b border-neutral-200 pb-1.5">
                    <span className="text-neutral-400 text-[10px] uppercase tracking-wider font-mono">Commission ID</span>
                    <span className="font-semibold font-mono text-neutral-900">{getBespokeSKU()}</span>
                  </div>
                  <div className="flex justify-between border-b border-neutral-200 pb-1.5">
                    <span className="text-neutral-400 text-[10px] uppercase tracking-wider font-mono">Jewelry Class</span>
                    <span className="font-semibold text-neutral-900">Atelier Solitaire Ring</span>
                  </div>
                  <div className="flex justify-between border-b border-neutral-200 pb-1.5">
                    <span className="text-neutral-400 text-[10px] uppercase tracking-wider font-mono">Precious Metal Alloy</span>
                    <span className="font-semibold text-neutral-900">{metalLabels[config.metal]}</span>
                  </div>
                  <div className="flex justify-between border-b border-neutral-200 pb-1.5">
                    <span className="text-neutral-400 text-[10px] uppercase tracking-wider font-mono">Center Stone Specs</span>
                    <span className="font-semibold text-neutral-900">{config.carats.toFixed(2)} Carat {cutLabels[config.cut]} {config.gemstone.toUpperCase()}</span>
                  </div>
                  <div className="flex justify-between border-b border-neutral-200 pb-1.5">
                    <span className="text-neutral-400 text-[10px] uppercase tracking-wider font-mono">Clarity Grade</span>
                    <span className="font-semibold text-neutral-900">IF - VVS1 (Sourced Flawless)</span>
                  </div>
                  {config.engraving && (
                    <div className="flex justify-between border-b border-neutral-200 pb-1.5">
                      <span className="text-neutral-400 text-[10px] uppercase tracking-wider font-mono">Inscribed Message</span>
                      <span className="font-semibold text-neutral-900 font-mono italic">"{config.engraving}"</span>
                    </div>
                  )}
                  <div className="flex justify-between pt-1">
                    <span className="text-neutral-400 text-[10px] uppercase tracking-wider font-mono">Appraised Valuation</span>
                    <span className="font-semibold text-amber-700 font-mono text-sm">{formatINR(totalValue * 1.15)}</span>
                  </div>
                </div>

                {/* Hand Signed */}
                <div className="flex justify-between items-end w-full mt-2 pt-4 border-t border-neutral-200 font-sans text-[10px] text-neutral-400">
                  <div className="text-left">
                    <span>Date: {new Date().toLocaleDateString()}</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="font-serif text-[12px] text-neutral-700 italic border-b border-neutral-300 px-3 pb-1">Aurelia Vance</span>
                    <span className="text-[9px] uppercase tracking-widest text-neutral-400 mt-1 font-mono">Resident Gemologist</span>
                  </div>
                </div>

              </div>

              <button
                onClick={() => setShowCertificate(false)}
                className="mt-6 px-6 py-2.5 bg-[#C5A880] hover:bg-[#B3966F] text-white font-serif text-xs tracking-widest uppercase rounded-lg shadow cursor-pointer transition-colors"
                id="cert-ok-btn"
              >
                Close Certificate
              </button>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
