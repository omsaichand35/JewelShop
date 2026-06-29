import React, { useState } from "react";
import { Film, PlayCircle, X, Sparkles, Award, Volume2, VolumeX } from "lucide-react";

interface GalleryVideo {
  url: string;
  title: string;
  category: "Bridal Collections" | "New Designs" | "Jewellery Making" | "Customer Testimonials";
  desc: string;
}

const CINEMATIC_VIDEOS: GalleryVideo[] = [
  {
    url: "https://assets.mixkit.co/videos/preview/mixkit-girl-smiling-with-beautiful-makeup-and-earrings-44247-large.mp4",
    title: "Beseech Bridal Choker Collars",
    category: "Bridal Collections",
    desc: "A stunning close-up display of diamonds and emerald necklaces gleaming under theatrical bridal lighting."
  },
  {
    url: "https://assets.mixkit.co/videos/preview/mixkit-diamond-ring-sparkling-under-light-42171-large.mp4",
    title: "Signature GIA Solitaire Facet",
    category: "New Designs",
    desc: "Examine our newest 1.8-carat yellow gold crown solitaire rotating in full 360-degree high-definition magnification."
  },
  {
    url: "https://assets.mixkit.co/videos/preview/mixkit-jeweler-polishing-a-ring-with-a-rotary-tool-44161-large.mp4",
    title: "The Art of Bespoke Polishing",
    category: "Jewellery Making",
    desc: "Watch our master jewelers polish standard platinum bands using vintage rotation tools at the Atelier."
  },
  {
    url: "https://assets.mixkit.co/videos/preview/mixkit-girl-smiling-with-beautiful-makeup-and-earrings-44247-large.mp4",
    title: "Lady Penelope's Bespoke Review",
    category: "Customer Testimonials",
    desc: "Est. clientele Penelopy Sterling reflects on her bespoke ring curation process at our London private suite."
  }
];

export default function VideoGallery() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [activeVideo, setActiveVideo] = useState<GalleryVideo | null>(null);
  const [isMuted, setIsMuted] = useState(true);

  const categoriesList = [
    { id: "all", label: "All Masterpieces" },
    { id: "Bridal Collections", label: "Bridal Collections" },
    { id: "New Designs", label: "New Designs" },
    { id: "Jewellery Making", label: "Jewellery Making" },
    { id: "Customer Testimonials", label: "Testimonials" }
  ];

  const filteredVideos = activeCategory === "all"
    ? CINEMATIC_VIDEOS
    : CINEMATIC_VIDEOS.filter(v => v.category === activeCategory);

  return (
    <div className="py-12 bg-[#FCFBF9] text-stone-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Slogan */}
        <div className="text-center mb-12">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#b89b72] font-semibold mb-3 block">
            The Atelier Films
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl tracking-wide font-light text-stone-900 italic">
            Maison Video Gallery
          </h2>
          <p className="mt-4 font-serif text-xs text-stone-500 max-w-md mx-auto leading-relaxed italic">
            Witness our high-definition masterworks rotating, shimmering, and being handcrafted in real time.
          </p>
          <div className="w-12 h-[1px] bg-stone-200 mx-auto mt-6" />
        </div>

        {/* Categories Tab selector */}
        <div className="flex flex-wrap gap-2.5 justify-center mb-10">
          {categoriesList.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 border text-xs font-serif transition-all duration-300 rounded-none cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-stone-900 text-white border-stone-900"
                  : "bg-white text-stone-500 border-stone-200 hover:text-stone-950 hover:bg-stone-50"
              }`}
              id={`video-cat-tab-${cat.id}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Video Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredVideos.map((video, index) => (
            <div
              key={index}
              onClick={() => setActiveVideo(video)}
              className="bg-white border border-stone-200 hover:border-[#b89b72]/40 rounded-none overflow-hidden group transition-all duration-500 cursor-pointer shadow-xs hover:shadow-md flex flex-col justify-between p-4"
              id={`video-card-${index}`}
            >
              {/* Media Looper */}
              <div className="relative aspect-video bg-stone-900 overflow-hidden flex items-center justify-center">
                <video
                  src={video.url}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 brightness-[0.85]"
                />
                
                {/* Visual Cover over video */}
                <div className="absolute inset-0 bg-stone-950/20 group-hover:bg-stone-950/10 transition-colors flex items-center justify-center">
                  <PlayCircle size={48} className="text-white opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all drop-shadow-md" />
                </div>

                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="px-2.5 py-0.5 bg-stone-900/90 text-white border border-stone-800 text-[8px] font-mono uppercase tracking-widest">
                    {video.category}
                  </span>
                </div>

                {/* Local mute toggler on hover */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMuted(!isMuted);
                  }}
                  className="absolute bottom-3 right-3 p-1.5 bg-stone-900/80 hover:bg-stone-900 text-white text-[10px] rounded"
                >
                  {isMuted ? <VolumeX size={12} /> : <Volume2 size={12} />}
                </button>
              </div>

              <div className="mt-4">
                <h4 className="font-serif text-[16px] font-normal text-stone-950 group-hover:text-[#b89b72] transition-colors italic">
                  {video.title}
                </h4>
                <p className="text-[11px] font-sans text-stone-500 mt-2 leading-relaxed">
                  {video.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CINEMATIC THEATRE FULL SCREEN OVERLAY */}
        {activeVideo && (
          <div className="fixed inset-0 z-50 bg-stone-950 flex items-center justify-center p-4 md:p-8">
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute top-6 right-6 p-2 bg-stone-900 text-stone-400 hover:text-white rounded-full transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            <div className="max-w-4xl w-full text-center space-y-4">
              <div className="aspect-video w-full bg-black border border-stone-800 shadow-2xl overflow-hidden rounded-lg">
                <video
                  src={activeVideo.url}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="text-stone-300">
                <span className="text-[9px] font-mono uppercase tracking-[0.2.5em] text-[#b89b72] font-semibold block">
                  {activeVideo.category}
                </span>
                <h3 className="font-serif text-2xl font-light text-white mt-1.5 italic">
                  {activeVideo.title}
                </h3>
                <p className="text-xs text-stone-400 max-w-lg mx-auto mt-2 leading-relaxed">
                  {activeVideo.desc}
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
