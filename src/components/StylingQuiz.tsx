/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { JewelryItem, QuizQuestion } from "../types";
import { STYLE_QUIZ_QUESTIONS, SHOWCASE_ITEMS } from "../data";
import { Sparkles, ArrowRight, RotateCcw, Heart, ShoppingBag, Landmark } from "lucide-react";
import { formatINR } from "../utils";

interface StylingQuizProps {
  onAddToCart: (item: JewelryItem) => void;
  onAddToFavorites: (item: JewelryItem) => void;
  favorites: string[];
}

export interface QuizPersona {
  title: string;
  description: string;
  metalPreference: string;
  gemstonePreference: string;
  matchedSKUs: string[]; // references showroom SKUs
}

export default function StylingQuiz({
  onAddToCart,
  onAddToFavorites,
  favorites,
}: StylingQuizProps) {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResult, setShowResult] = useState<boolean>(false);

  const handleSelectOption = (value: string) => {
    const updatedAnswers = { ...answers, [STYLE_QUIZ_QUESTIONS[currentStep].id]: value };
    setAnswers(updatedAnswers);
    
    if (currentStep < STYLE_QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers({});
    setShowResult(false);
  };

  // Derive Style Personality based on answers
  const getQuizResult = (): QuizPersona => {
    const aesthetic = answers[1] || "classic";
    const metal = answers[2] || "platinum";
    const gemstone = answers[3] || "diamond";

    if (aesthetic === "vintage" || gemstone === "ruby") {
      return {
        title: "The Sovereign Empress",
        description: "Your style is defined by magnificent opulence, rich historical narrative, and majestic drama. You adore intricate filigree, deep-toned velvet-crimson colored gems, and warm structural alloys that command presence in elite circles.",
        metalPreference: "18K Rose Gold & Yellow Gold",
        gemstonePreference: "Burmese Ruby & Antique Diamond cut",
        matchedSKUs: ["LJ-BR-9988", "LJ-NC-2291"], // Luxe Imperial Cuff, Azure Royale
      };
    }

    if (aesthetic === "minimalist" || aesthetic === "classic" && gemstone === "diamond") {
      return {
        title: "The Ethereal Minimalist",
        description: "Your aesthetic is a sanctuary of quiet luxury, flawless negative space, and architectural purity. You believe that less is infinitely more, selecting singular colorless stones on razor-thin platinum wires that capture light with crystalline integrity.",
        metalPreference: "Pure Platinum 950",
        gemstonePreference: "Flawless Solitaire White Diamonds",
        matchedSKUs: ["LJ-RG-0428", "LJ-ER-4040"], // Solitaire Aurum, Absolute Studs
      };
    }

    if (gemstone === "emerald" || aesthetic === "bold") {
      return {
        title: "The Avant-Garde Heirloom",
        description: "You possess a daring, artistic soul that seeks rare green verdant fire, asymmetrical settings, and bold geometric silhouettes. Your jewelry choices are not mere accessories, but sculpted masterpieces that spark high-fashion conversation.",
        metalPreference: "18K Yellow Gold & Platinum",
        gemstonePreference: "Colombian Green Emerald & Custom Step Cuts",
        matchedSKUs: ["LJ-RG-9012", "LJ-ER-3351"], // Empress Emerald Halo, Veridian Drop
      };
    }

    // Default Fallback
    return {
      title: "The Celestial Visionary",
      description: "You align with celestial, fluid silhouettes, sparkling constellations of micro-diamonds, and intense cornflower blue sapphires. You view fine jewelry as a portal to romantic, poetic self-expression.",
      metalPreference: "Pure Platinum 950 & White Gold",
      gemstonePreference: "Ceylon Blue Sapphire & Celestial Halo clusters",
      matchedSKUs: ["LJ-NC-2291", "LJ-BR-1289"], // Azure Royale, Celeste Bangle
    };
  };

  const persona = getQuizResult();

  // Find the matched SHOWCASE items based on SKU list
  const matchedShowcaseItems = SHOWCASE_ITEMS.filter((item) => 
    persona.matchedSKUs.includes(item.specs.sku)
  );

  const activeQuestion: QuizQuestion = STYLE_QUIZ_QUESTIONS[currentStep];
  const progressPercent = ((currentStep + 1) / STYLE_QUIZ_QUESTIONS.length) * 100;

  return (
    <div className="py-12 bg-[#0a0a0a] text-neutral-100 min-h-screen flex items-center sophisticated-grid-bg">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {!showResult ? (
          /* ACTIVE QUIZ QUESTION CARD */
          <div 
            className="bg-[#0d0d0d] border border-white/5 p-8 sm:p-12 rounded-none shadow-2xl relative overflow-hidden backdrop-blur-md max-w-2xl mx-auto"
            id="quiz-card-step"
          >
            
            {/* Shimmer light effects */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none" />

            {/* Stepper info */}
            <div className="flex justify-between items-center mb-6">
              <span className="text-[10px] uppercase tracking-widest font-mono text-[#b89b72]">
                Luxe Styling Consultant
              </span>
              <span className="text-[10px] uppercase font-mono text-white/40">
                Question {currentStep + 1} of {STYLE_QUIZ_QUESTIONS.length}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-[1px] bg-white/5 rounded-none overflow-hidden mb-10">
              <div 
                className="h-full bg-[#b89b72] transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Question Text */}
            <h3 className="font-serif text-xl sm:text-2xl font-light text-white mb-8 leading-snug italic">
              {activeQuestion.text}
            </h3>

            {/* Options vertical list */}
            <div className="space-y-3">
              {activeQuestion.options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(opt.value)}
                  className="w-full text-left py-4 px-5 bg-[#0a0a0a] border border-white/5 hover:border-white/20 hover:bg-white/5 rounded-none font-serif text-[13px] tracking-wider text-white/75 hover:text-white transition-all duration-300 flex items-center justify-between group cursor-pointer"
                  id={`quiz-option-${currentStep}-${idx}`}
                >
                  <span>{opt.label}</span>
                  <ArrowRight size={14} className="text-white/20 group-hover:text-[#b89b72] group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>

            {/* Back button option */}
            {currentStep > 0 && (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                className="text-[10px] uppercase font-mono text-white/40 hover:text-white mt-8 block cursor-pointer"
                id="quiz-back-btn"
              >
                ← Back to previous question
              </button>
            )}

          </div>
        ) : (
          /* REVEAL PERSONALITY RESULT CARD */
          <div 
            className="bg-[#0d0d0d] border border-white/5 p-8 sm:p-12 rounded-none shadow-2xl relative overflow-hidden backdrop-blur-md"
            id="quiz-card-result"
          >
            {/* Crown visual centerpiece */}
            <div className="flex flex-col items-center text-center mb-10">
              <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-[#b89b72] bg-white/5 mb-4 shadow">
                <Landmark size={20} className="animate-pulse" />
              </div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#b89b72] font-mono">Your Luxury Style Signature</span>
              <h3 className="font-serif text-3xl sm:text-4xl font-light tracking-wide text-white mt-2 italic">
                {persona.title}
              </h3>
              <div className="w-12 h-[1px] bg-white/20 mt-4" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              
              {/* Profile details (5 cols) */}
              <div className="lg:col-span-5 space-y-6 lg:border-r lg:border-white/5 lg:pr-10">
                <p className="text-xs font-serif italic text-white/50 leading-relaxed">
                  {persona.description}
                </p>

                {/* Persona specification values */}
                <div className="space-y-3 pt-4 border-t border-white/5 text-xs font-sans">
                  <div>
                    <span className="text-[9px] uppercase font-mono tracking-widest text-white/30 block mb-0.5">Recommended alloy</span>
                    <span className="text-white font-serif italic">{persona.metalPreference}</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-mono tracking-widest text-white/30 block mb-0.5">Signature Mineral</span>
                    <span className="text-[#b89b72] font-serif italic">{persona.gemstonePreference}</span>
                  </div>
                </div>

                <button
                  onClick={handleReset}
                  className="px-4 py-2 bg-[#0a0a0a] hover:bg-white/5 text-[10px] uppercase font-mono tracking-wider text-white rounded-none flex items-center gap-1.5 border border-white/10 cursor-pointer mt-6"
                  id="reset-quiz-btn"
                >
                  <RotateCcw size={12} />
                  Retake Styling Quiz
                </button>
              </div>

              {/* Curated matched creations list (7 cols) */}
              <div className="lg:col-span-7">
                <div className="flex items-center gap-1.5 mb-6">
                  <Sparkles size={14} className="text-[#b89b72]" />
                  <h4 className="font-sans text-xs uppercase tracking-widest text-white font-medium">Curated Maison Recommendations</h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {matchedShowcaseItems.map((item) => {
                    const isFav = favorites.includes(item.id);
                    return (
                      <div 
                        key={item.id}
                        className="bg-[#0a0a0a] border border-white/5 rounded-none overflow-hidden hover:border-white/25 transition-all flex flex-col justify-between"
                        id={`quiz-recommendation-card-${item.id}`}
                      >
                        <div className="relative aspect-square">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        <div className="p-4 flex-1 flex flex-col justify-between">
                          <div>
                            <span className="text-[9px] font-mono uppercase text-[#b89b72] block">{item.gemstone} · {item.carats}ct</span>
                            <h5 className="font-serif text-sm text-white mt-1 leading-tight line-clamp-1 italic">{item.name}</h5>
                          </div>

                          <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/5">
                            <span className="font-mono text-xs text-white/70">{formatINR(item.price)}</span>
                            <div className="flex gap-1">
                              <button
                                onClick={() => onAddToFavorites(item)}
                                className={`p-1.5 rounded-none border text-xs cursor-pointer ${
                                  isFav ? "text-[#b89b72] border-white/20 bg-white/5" : "text-white/40 border-white/5 hover:text-white"
                                }`}
                                title="Add to Wishlist"
                              >
                                <Heart size={12} className={isFav ? "fill-[#b89b72]" : ""} />
                              </button>
                              <button
                                onClick={() => onAddToCart(item)}
                                className="p-1.5 bg-white border border-transparent text-black hover:bg-black hover:text-white hover:border-white/20 rounded-none cursor-pointer transition-all duration-300"
                                title="Acquire Creation"
                              >
                                <ShoppingBag size={12} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
