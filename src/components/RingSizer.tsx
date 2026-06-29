import { useState } from "react";
import { Ruler, Sparkles, AlertCircle, BookOpen, Layers, Zap } from "lucide-react";

export default function RingSizer() {
  const [activeGuideTab, setActiveGuideTab] = useState<"sizer" | "education">("sizer");
  const [eduTopic, setEduTopic] = useState<"cut" | "color" | "clarity" | "carat">("cut");

  // Calibration Factor state (pixels per mm). Default ~3.8 px/mm for standard screens
  const [calibrationPxPerMm, setCalibrationPxPerMm] = useState<number>(3.8);
  const [calibrationType, setCalibrationType] = useState<"card" | "quarter">("quarter");
  
  // Sizer state (inner ring diameter in mm)
  const [sizerDiameterMm, setSizerDiameterMm] = useState<number>(16.5); // Default size 6

  // US Ring sizes mapping (approximate inner diameter in mm)
  const usRingSizes = [
    { size: "4", mm: 14.9 },
    { size: "4.5", mm: 15.3 },
    { size: "5", mm: 15.7 },
    { size: "5.5", mm: 16.1 },
    { size: "6", mm: 16.5 },
    { size: "6.5", mm: 16.9 },
    { size: "7", mm: 17.3 },
    { size: "7.5", mm: 17.7 },
    { size: "8", mm: 18.2 },
    { size: "8.5", mm: 18.6 },
    { size: "9", mm: 19.0 },
    { size: "9.5", mm: 19.4 },
    { size: "10", mm: 19.8 },
    { size: "10.5", mm: 20.2 },
    { size: "11", mm: 20.6 },
    { size: "11.5", mm: 21.0 },
    { size: "12", mm: 21.4 },
  ];

  // Find nearest US size based on sizer state
  const getNearestSize = () => {
    let nearest = usRingSizes[0];
    let minDiff = Math.abs(sizerDiameterMm - nearest.mm);
    
    for (const sizeInfo of usRingSizes) {
      const diff = Math.abs(sizerDiameterMm - sizeInfo.mm);
      if (diff < minDiff) {
        minDiff = diff;
        nearest = sizeInfo;
      }
    }
    return nearest;
  };

  const nearestSize = getNearestSize();

  // Calibration dimensions (actual physical sizes in mm)
  const actualWidthMm = {
    card: 85.6, // Credit card width
    quarter: 24.26, // US Quarter diameter
  };

  return (
    <div className="py-12 bg-[#FCFBF9] text-stone-900 min-h-screen font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#b89b72] font-semibold mb-2 block">
            Expert Sizing & Education
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl tracking-wide font-light text-stone-900 leading-tight italic">
            Maison Sizing & Guides
          </h2>
          <p className="mt-3 text-xs text-stone-500 max-w-lg mx-auto font-serif italic leading-relaxed">
            Calibrate your screen to find your exact ring size or explore our master gemologist's curriculum on colored gems and the 4Cs.
          </p>
          
          {/* Sub Navigation */}
          <div className="flex justify-center mt-8">
            <div className="bg-white border border-stone-200 p-1 flex gap-2 shadow-xs">
              <button
                onClick={() => setActiveGuideTab("sizer")}
                className={`px-5 py-2.5 rounded-none text-xs font-sans uppercase tracking-widest cursor-pointer transition-all duration-300 ${
                  activeGuideTab === "sizer" 
                    ? "bg-stone-900 text-white font-semibold" 
                    : "text-stone-500 hover:text-stone-900"
                }`}
              >
                Virtual Ring Sizer
              </button>
              <button
                onClick={() => setActiveGuideTab("education")}
                className={`px-5 py-2.5 rounded-none text-xs font-sans uppercase tracking-widest cursor-pointer transition-all duration-300 ${
                  activeGuideTab === "education" 
                    ? "bg-stone-900 text-white font-semibold" 
                    : "text-stone-500 hover:text-stone-900"
                }`}
              >
                The Gemstone 4Cs
              </button>
            </div>
          </div>
        </div>

        {/* Tab content 1: Ring Sizer */}
        {activeGuideTab === "sizer" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left Column: Calibration & Controls */}
            <div className="lg:col-span-5 bg-white border border-stone-200 rounded-none p-6 md:p-8 flex flex-col justify-between shadow-xs">
              <div className="space-y-6">
                
                <div className="flex items-center gap-2 border-b border-stone-100 pb-3">
                  <Ruler size={14} className="text-[#b89b72]" />
                  <h3 className="font-sans text-xs tracking-widest uppercase text-stone-900 font-bold">1. Screen Calibration</h3>
                </div>

                <p className="text-xs text-stone-500 leading-relaxed font-serif italic">
                  Before sizing, we must calibrate your screen display pixels to physical millimeters. Select a reference object, place it on your screen, and adjust the slider below until the template matches your object exactly.
                </p>

                {/* Reference Picker */}
                <div className="grid grid-cols-2 gap-2 font-mono text-[10px]">
                  <button
                    onClick={() => {
                      setCalibrationType("quarter");
                      setCalibrationPxPerMm(3.8); // reset standard
                    }}
                    className={`py-2 px-1 rounded-none border transition-all cursor-pointer ${
                      calibrationType === "quarter" 
                        ? "border-[#b89b72] text-stone-900 bg-stone-50 font-semibold" 
                        : "border-stone-200 text-stone-500 bg-white hover:text-stone-900"
                    }`}
                  >
                    US Quarter Coin (24.26mm)
                  </button>
                  <button
                    onClick={() => {
                      setCalibrationType("card");
                      setCalibrationPxPerMm(2.2); // reset standard
                    }}
                    className={`py-2 px-1 rounded-none border transition-all cursor-pointer ${
                      calibrationType === "card" 
                        ? "border-[#b89b72] text-stone-900 bg-stone-50 font-semibold" 
                        : "border-stone-200 text-stone-500 bg-white hover:text-stone-900"
                    }`}
                  >
                    Credit / ID Card (85.6mm)
                  </button>
                </div>

                {/* Calibration Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[10px] font-mono text-stone-400">
                    <span>Adjust Calibration Width:</span>
                    <span className="text-[#b89b72] font-semibold">{calibrationPxPerMm.toFixed(2)} px/mm</span>
                  </div>
                  <input
                    type="range"
                    min={calibrationType === "quarter" ? "2.0" : "1.0"}
                    max={calibrationType === "quarter" ? "6.0" : "4.0"}
                    step="0.05"
                    value={calibrationPxPerMm}
                    onChange={(e) => setCalibrationPxPerMm(Number(e.target.value))}
                    className="w-full accent-[#b89b72] bg-stone-100 h-1 rounded-none cursor-pointer"
                    id="calibration-slider"
                  />
                </div>

                <div className="border-t border-stone-100 pt-5 space-y-4">
                  <div className="flex items-center gap-2">
                    <Sparkles size={14} className="text-[#b89b72]" />
                    <h3 className="font-sans text-xs tracking-widest uppercase text-stone-900 font-bold">2. Ring Sizing Scale</h3>
                  </div>

                  <p className="text-xs text-stone-500 leading-relaxed font-serif italic">
                    Once calibrated, place an existing ring that fits your finger directly onto the circle displayed on the right. Slide the slider below until the gold boundary fits the <span className="text-[#b89b72] font-medium">INSIDE edge</span> of your ring.
                  </p>

                  {/* Sizing Slider */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-[10px] font-mono text-stone-400">
                      <span>Inside Diameter:</span>
                      <span className="text-[#b89b72] font-semibold">{sizerDiameterMm.toFixed(1)} mm</span>
                    </div>
                    <input
                      type="range"
                      min="13.5"
                      max="22.5"
                      step="0.1"
                      value={sizerDiameterMm}
                      onChange={(e) => setSizerDiameterMm(Number(e.target.value))}
                      className="w-full accent-[#b89b72] bg-stone-100 h-1 rounded-none cursor-pointer"
                      id="ring-size-slider"
                    />
                  </div>
                </div>

              </div>

              {/* Revealed Size Display */}
              <div className="mt-8 pt-6 border-t border-stone-100 bg-stone-50 p-5 rounded-none border border-stone-200 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-[9px] font-mono text-stone-400 uppercase tracking-widest">Calculated Sizing</span>
                  <span className="font-serif text-3xl text-[#b89b72] font-light tracking-widest mt-0.5">SIZE {nearestSize.size}</span>
                  <span className="text-[10px] text-stone-400 font-sans mt-0.5">Approx. US standard scale</span>
                </div>
                <div className="text-right border-l border-stone-200 pl-6 text-[11px] font-mono space-y-1 text-stone-500">
                  <div>Inside Circ: <span className="text-stone-900 font-medium">{(sizerDiameterMm * Math.PI).toFixed(1)}mm</span></div>
                  <div>Inside Diam: <span className="text-stone-900 font-medium">{sizerDiameterMm.toFixed(1)}mm</span></div>
                  <div className="text-[9px] text-[#b89b72]/80">Matched to {nearestSize.mm}mm spec</div>
                </div>
              </div>

            </div>

            {/* Right Column: Dynamic Calibration & Circle Visual Studio */}
            <div className="lg:col-span-7 bg-stone-50 border border-stone-200 rounded-none p-6 flex flex-col justify-around items-center shadow-xs relative overflow-hidden min-h-[400px] md:min-h-[500px]">
              
              {/* Calibration Object Outline Overlay */}
              <div className="flex flex-col items-center justify-center w-full my-auto z-10 space-y-10">
                
                {/* Calibration Box indicator */}
                <div className="flex flex-col items-center">
                  <span className="text-[9px] uppercase tracking-widest font-mono text-stone-400 mb-2">Calibration Object Guide</span>
                  <div 
                    className="border border-dashed border-stone-300 bg-white flex items-center justify-center text-[10px] font-mono text-stone-500 rounded-lg shadow-sm"
                    style={{
                      width: calibrationType === "quarter" ? `${actualWidthMm.quarter * calibrationPxPerMm}px` : `${actualWidthMm.card * calibrationPxPerMm}px`,
                      height: calibrationType === "quarter" ? `${actualWidthMm.quarter * calibrationPxPerMm}px` : `${(actualWidthMm.card / 1.58) * calibrationPxPerMm}px`,
                      borderRadius: calibrationType === "quarter" ? "9999px" : "8px",
                      transition: "width 0.1s ease, height 0.1s ease"
                    }}
                  >
                    {calibrationType === "quarter" ? "Place Quarter Here" : "Place Credit Card Here"}
                  </div>
                </div>

                {/* Sizing Circle Indicator */}
                <div className="flex flex-col items-center">
                  <span className="text-[9px] uppercase tracking-widest font-mono text-[#b89b72] mb-4">Inside Ring diameter ring circle</span>
                  
                  <div className="relative flex items-center justify-center">
                    
                    {/* Concentric helper circles */}
                    <div className="absolute rounded-full border border-stone-200 pointer-events-none w-48 h-48 opacity-45" />
                    <div className="absolute rounded-full border border-stone-250 pointer-events-none w-36 h-36 opacity-35" />

                    {/* Main Sizer adjustable Circle */}
                    <div 
                      className="rounded-full border-[3px] border-[#b89b72] bg-white shadow-[0_4px_16px_rgba(184,155,114,0.15)] flex items-center justify-center text-[11px] font-mono text-[#b89b72] font-semibold"
                      style={{
                        width: `${sizerDiameterMm * calibrationPxPerMm}px`,
                        height: `${sizerDiameterMm * calibrationPxPerMm}px`,
                        transition: "width 0.1s ease, height 0.1s ease"
                      }}
                    >
                      {sizerDiameterMm.toFixed(1)}
                    </div>

                    {/* Sizer calipers */}
                    <div 
                      className="absolute border-l border-r border-[#b89b72]/30 h-8"
                      style={{
                        width: `${sizerDiameterMm * calibrationPxPerMm + 12}px`
                      }}
                    />

                  </div>

                </div>

              </div>

              {/* Sizer alert help */}
              <div className="w-full bg-white p-4 rounded-xl border border-stone-200 flex gap-3 items-center z-10 mt-6 shadow-xs">
                <AlertCircle className="text-[#b89b72] shrink-0" size={16} />
                <span className="text-[10px] text-stone-500 font-sans leading-relaxed">
                  Important: For best precision, do not zoom your browser tab (keep at 100%). Ensure your screen is fully flat when comparing with your physical rings or calibration objects.
                </span>
              </div>

            </div>

          </div>
        )}

        {/* Tab content 2: Education & the 4Cs */}
        {activeGuideTab === "education" && (
          <div className="bg-white border border-stone-200 rounded-2xl p-6 md:p-10 shadow-xs">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Education Selector */}
              <div className="lg:col-span-4 space-y-2">
                <span className="text-[9px] uppercase tracking-widest font-mono text-[#b89b72] block mb-2 font-bold">Gemologist Curriculum</span>
                
                {([
                  { id: "cut", label: "Cut (Brilliance Factor)", icon: BookOpen },
                  { id: "color", label: "Color (Purity Factor)", icon: Layers },
                  { id: "clarity", label: "Clarity (Inclusion Factor)", icon: Zap },
                  { id: "carat", label: "Carat (Weight & Volume)", icon: Ruler },
                ] as const).map((topic) => {
                  const IconComp = topic.icon;
                  return (
                    <button
                      key={topic.id}
                      onClick={() => setEduTopic(topic.id)}
                      className={`w-full text-left py-4 px-4 rounded-none font-sans text-xs border transition-all flex items-center gap-3 cursor-pointer ${
                        eduTopic === topic.id
                          ? "bg-stone-900 text-white border-stone-900 font-semibold"
                          : "bg-stone-50 border-stone-150 hover:bg-stone-100 text-stone-600 hover:text-stone-900"
                      }`}
                      id={`edu-tab-${topic.id}`}
                    >
                      <IconComp size={15} className="text-[#b89b72]" />
                      {topic.label}
                    </button>
                  );
                })}

                <div className="bg-stone-50 border border-stone-250/60 rounded-none p-4 mt-8">
                  <span className="text-[10px] font-mono uppercase text-[#b89b72] block mb-1 font-bold">Maison Gem Standard</span>
                  <p className="text-[11px] font-serif italic text-stone-500 leading-normal">
                    All Maison center stones are independently screened by our labs to certify they exceed standard GIA & AGS minimum limits, ensuring investment grade gems.
                  </p>
                </div>
              </div>

              {/* Right Column: Explanatory Diagrams and Details */}
              <div className="lg:col-span-8 bg-stone-50 border border-stone-200 p-6 md:p-8 rounded-none min-h-[350px] flex flex-col justify-between shadow-inner">
                
                {eduTopic === "cut" && (
                  <div className="space-y-6">
                    <div>
                      <span className="text-[10px] font-mono text-[#b89b72] uppercase font-semibold">1. Cut Grading Scale</span>
                      <h4 className="font-serif text-xl text-stone-900 mt-1 italic font-light">The Art of Light Faceting</h4>
                      <p className="text-xs text-stone-500 mt-3 font-serif italic leading-relaxed">
                        A diamond’s Cut grade is the most critical of the 4Cs, directly defining its fire, scintillation, and absolute sparkle. When a gemstone is carved with mathematically ideal angles, light reflects internal facets and refracts out through the top table with incredible rainbow fire.
                      </p>
                    </div>

                    {/* Cut visual scale */}
                    <div className="grid grid-cols-4 gap-3 pt-4 text-center text-[10px] font-mono">
                      <div className="bg-white border border-stone-200 p-3.5 rounded-none">
                        <span className="text-stone-400">Poor / Good</span>
                        <div className="w-1.5 h-1.5 rounded-full bg-stone-300 mx-auto my-2" />
                        <span className="text-stone-500 text-[9px] block leading-snug">Loses light through base.</span>
                      </div>
                      <div className="bg-white border border-stone-200 p-3.5 rounded-none">
                        <span className="text-stone-400">Very Good</span>
                        <div className="w-2 h-2 rounded-full bg-[#b89b72]/20 mx-auto my-2" />
                        <span className="text-stone-500 text-[9px] block leading-snug">Nice sparkle and table shine.</span>
                      </div>
                      <div className="bg-white border border-stone-200 p-3.5 rounded-none">
                        <span className="text-stone-600 font-medium">Excellent</span>
                        <div className="w-2.5 h-2.5 rounded-full bg-[#b89b72]/40 mx-auto my-2" />
                        <span className="text-stone-500 text-[9px] block leading-snug">Superb sparkle, highly recommended.</span>
                      </div>
                      <div className="bg-white border border-[#b89b72]/40 p-3.5 rounded-none bg-[#b89b72]/5">
                        <span className="text-[#b89b72] font-bold">LUXE Ideal</span>
                        <div className="w-3 h-3 rounded-full bg-[#b89b72] mx-auto my-2 animate-pulse" />
                        <span className="text-[#b89b72] text-[9px] font-semibold block leading-snug">Impeccable fire. Flawless symmetry.</span>
                      </div>
                    </div>
                  </div>
                )}

                {eduTopic === "color" && (
                  <div className="space-y-6">
                    <div>
                      <span className="text-[10px] font-mono text-[#b89b72] uppercase font-semibold">2. Color Grading Scale</span>
                      <h4 className="font-serif text-xl text-stone-900 mt-1 italic font-light">The Depth of Colorless Purity</h4>
                      <p className="text-xs text-stone-500 mt-3 font-serif italic leading-relaxed">
                        Color grades evaluate the absolute absence of body color in a diamond. Sourced deep within the Earth, most diamonds contain microscopic traces of nitrogen that impart tiny yellow or brown hues. Flawless colorless stones are incredibly rare and high-value.
                      </p>
                    </div>

                    {/* Color visual scale */}
                    <div className="grid grid-cols-4 gap-3 pt-4 text-center text-[10px] font-mono">
                      <div className="bg-white border border-[#b89b72]/30 p-3.5 rounded-none bg-[#b89b72]/5">
                        <span className="text-stone-900 font-bold">D - F Grade</span>
                        <div className="w-5 h-5 rounded-full border border-[#b89b72] bg-stone-50 mx-auto my-2" />
                        <span className="text-[#b89b72] text-[9px] font-semibold block leading-snug">Absolutely Colorless. Ultra Rare.</span>
                      </div>
                      <div className="bg-white border border-stone-200 p-3.5 rounded-none">
                        <span className="text-stone-700 font-medium">G - J Grade</span>
                        <div className="w-5 h-5 rounded-full border border-stone-300 bg-stone-50/50 mx-auto my-2" />
                        <span className="text-stone-500 text-[9px] block leading-snug">Near Colorless. Excellent value.</span>
                      </div>
                      <div className="bg-white border border-stone-200 p-3.5 rounded-none">
                        <span className="text-stone-400">K - M Grade</span>
                        <div className="w-5 h-5 rounded-full border border-stone-200 bg-amber-100/10 mx-auto my-2" />
                        <span className="text-stone-500 text-[9px] block leading-snug">Faint Yellow tint visible to eye.</span>
                      </div>
                      <div className="bg-white border border-stone-200 p-3.5 rounded-none">
                        <span className="text-stone-400">S - Z Grade</span>
                        <div className="w-5 h-5 rounded-full border border-stone-200 bg-amber-200/20 mx-auto my-2" />
                        <span className="text-stone-500 text-[9px] block leading-snug">Light tint of yellow/amber.</span>
                      </div>
                    </div>
                  </div>
                )}

                {eduTopic === "clarity" && (
                  <div className="space-y-6">
                    <div>
                      <span className="text-[10px] font-mono text-[#b89b72] uppercase font-semibold">3. Clarity Grading Scale</span>
                      <h4 className="font-serif text-xl text-stone-900 mt-1 italic font-light">Earth's Natural Inscriptions</h4>
                      <p className="text-xs text-stone-500 mt-3 font-serif italic leading-relaxed">
                        Gemstone Clarity is a measure of the presence of tiny microscopic internal inclusions or external blemishes. Formed under immense subterranean heat and pressure, almost all gemstones contain miniature features, often invisible to the naked eye.
                      </p>
                    </div>

                    {/* Clarity scale diagram */}
                    <div className="grid grid-cols-4 gap-3 pt-4 text-center text-[10px] font-mono">
                      <div className="bg-white border border-[#b89b72]/30 p-3.5 rounded-none bg-[#b89b72]/5">
                        <span className="text-stone-900 font-bold">FL / IF</span>
                        <div className="w-6 h-6 border border-[#b89b72] rounded-full flex items-center justify-center text-[8px] mx-auto my-1.5 text-[#b89b72] font-bold">FLAW</div>
                        <span className="text-[#b89b72] text-[9px] font-semibold block leading-snug">Flawless. Master level collection.</span>
                      </div>
                      <div className="bg-white border border-stone-200 p-3.5 rounded-none">
                        <span className="text-stone-700 font-medium">VVS1 - VVS2</span>
                        <div className="w-6 h-6 border border-stone-300 rounded-full flex items-center justify-center text-[8px] mx-auto my-1.5 text-stone-600">VVS</div>
                        <span className="text-stone-500 text-[9px] block leading-snug">Extremely minor micro inclusions.</span>
                      </div>
                      <div className="bg-white border border-stone-200 p-3.5 rounded-none">
                        <span className="text-stone-500">VS1 - VS2</span>
                        <div className="w-6 h-6 border border-stone-200 rounded-full flex items-center justify-center text-[8px] mx-auto my-1.5 text-stone-500">VS</div>
                        <span className="text-stone-500 text-[9px] block leading-snug">Minor inclusions. Eye clean.</span>
                      </div>
                      <div className="bg-white border border-stone-200 p-3.5 rounded-none">
                        <span className="text-stone-400">SI1 - SI2</span>
                        <div className="w-6 h-6 border border-stone-150 rounded-full flex items-center justify-center text-[8px] mx-auto my-1.5 text-stone-400">SI</div>
                        <span className="text-stone-500 text-[9px] block leading-snug">Inclusions visible under 10x loop.</span>
                      </div>
                    </div>
                  </div>
                )}

                {eduTopic === "carat" && (
                  <div className="space-y-6">
                    <div>
                      <span className="text-[10px] font-mono text-[#b89b72] uppercase font-semibold">4. Carat Weight & Scale</span>
                      <h4 className="font-serif text-xl text-stone-900 mt-1 italic font-light">Measuring Celestial Weight</h4>
                      <p className="text-xs text-stone-500 mt-3 font-serif italic leading-relaxed">
                        Carat (ct.) measures the physical weight of a gemstone (1 Carat = exactly 200 milligrams). Because larger gemstones are exponentially rarer to locate in nature, a single 2.0 carat gemstone is exponentially higher-value than two separate 1.0 carat gemstones combined!
                      </p>
                    </div>

                    {/* Carat comparison diagram */}
                    <div className="flex justify-around items-end pt-4 bg-white p-4 rounded-none border border-stone-200 text-center text-[9px] font-mono text-stone-500">
                      <div>
                        <div className="w-2.5 h-2.5 rounded-full bg-[#b89b72]/40 mx-auto mb-2" />
                        <span>0.5 Carat</span>
                        <span className="block text-stone-400 text-[8px]">Ø ~5.1 mm</span>
                      </div>
                      <div>
                        <div className="w-4 h-4 rounded-full bg-[#b89b72]/60 mx-auto mb-2" />
                        <span>1.0 Carat</span>
                        <span className="block text-stone-400 text-[8px]">Ø ~6.5 mm</span>
                      </div>
                      <div>
                        <div className="w-6 h-6 rounded-full bg-[#b89b72]/80 mx-auto mb-2" />
                        <span>2.0 Carat</span>
                        <span className="block text-stone-500 text-[8px]">Ø ~8.2 mm</span>
                      </div>
                      <div>
                        <div className="w-8 h-8 rounded-full bg-[#b89b72] mx-auto mb-2 animate-pulse" />
                        <span className="text-[#b89b72] font-semibold">3.0 Carat</span>
                        <span className="block text-[#b89b72]/70 text-[8px]">Ø ~9.4 mm</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Footer specs indicator */}
                <div className="mt-8 pt-4 border-t border-stone-200 flex items-center justify-between text-[10px] text-stone-400 font-mono">
                  <span>CURRICULUM GRADED ACCORDING TO GIA CRITERIA</span>
                  <span className="text-[#b89b72]/60">© MAISON FINE RESEARCH</span>
                </div>

              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
