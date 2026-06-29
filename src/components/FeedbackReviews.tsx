import React, { useState, useEffect } from "react";
import { Feedback } from "../types";
import { Star, MessageSquare, CheckCircle, ShieldAlert, Award, UploadCloud } from "lucide-react";

interface FeedbackReviewsProps {
  currentUser: { name: string; email: string } | null;
}

const DEFAULT_REVIEWS: Feedback[] = [
  {
    id: "fb-1",
    customerName: "Duchess Charlotte Belmont",
    customerEmail: "charlotte@belmont.com",
    rating: 5,
    review: "The Royal Nizam Diamond Necklace is an absolute masterwork! The GIA certified conflict-free stones possess a scintillation index that is simply peerless. Bespoke service was remarkable.",
    imageUrl: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?q=80&w=600",
    suggestions: "Could you expand the collection to include matching diamond tiaras?",
    status: "Approved",
    reply: "We are deeply honored by your grace, Duchess Charlotte. We have indeed begun curating bespoke tiaras for the upcoming fall season.",
    date: "2026-06-15"
  },
  {
    id: "fb-2",
    customerName: "Sir Julian Sterling",
    customerEmail: "julian@sterling.com",
    rating: 5,
    review: "Acquired the Kada Temple Bangles for my wife. The 22k gold is exquisitely heavy and the embossed motifs are beautifully crafted. Truly outstanding temple craftsmanship.",
    imageUrl: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600",
    suggestions: "None, perfection itself.",
    status: "Approved",
    reply: "Thank you, Sir Julian. It is our absolute pleasure to keep the heritage temple styles alive for your fine family.",
    date: "2026-06-20"
  }
];

export default function FeedbackReviews({ currentUser }: FeedbackReviewsProps) {
  const [reviews, setReviews] = useState<Feedback[]>([]);
  
  // Review Form States
  const [rating, setRating] = useState<number>(5);
  const [reviewText, setReviewText] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [suggestions, setSuggestions] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("maison_reviews");
    if (saved) {
      try {
        setReviews(JSON.parse(saved));
      } catch (e) {
        setReviews(DEFAULT_REVIEWS);
      }
    } else {
      setReviews(DEFAULT_REVIEWS);
      localStorage.setItem("maison_reviews", JSON.stringify(DEFAULT_REVIEWS));
    }
  }, []);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewText.trim()) {
      setErrorMessage("Please write a review of your experience.");
      return;
    }

    const customerName = currentUser ? currentUser.name : "Anonymous Collector";
    const customerEmail = currentUser ? currentUser.email : "anonymous@luxury.com";

    const newReview: Feedback = {
      id: `fb-${Date.now()}`,
      customerName,
      customerEmail,
      rating,
      review: reviewText.trim(),
      imageUrl: imageUrl.trim() || undefined,
      suggestions: suggestions.trim() || undefined,
      status: "Pending", // Needs Admin approval
      date: new Date().toLocaleDateString()
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);
    localStorage.setItem("maison_reviews", JSON.stringify(updated));

    setSuccessMessage("Your feedback has been successfully submitted! Our curators will review it shortly.");
    setReviewText("");
    setImageUrl("");
    setSuggestions("");
    setRating(5);
    setErrorMessage("");

    setTimeout(() => setSuccessMessage(""), 5000);
  };

  // Only show approved reviews on the client side
  const approvedReviews = reviews.filter(r => r.status === "Approved");

  return (
    <div className="py-12 bg-[#FCFBF9] text-stone-900 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#b89b72] font-semibold mb-3 block">
            The Clientele Journals
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl tracking-wide font-light text-stone-900 italic">
            Feedback & Reviews
          </h2>
          <p className="mt-4 font-serif text-xs text-stone-500 max-w-md mx-auto leading-relaxed italic">
            Read testimonials from our elite clientele, or leave your own review of our masterworks and curators.
          </p>
          <div className="w-12 h-[1px] bg-stone-200 mx-auto mt-6" />
        </div>

        {/* Form + Reviews Split */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          
          {/* Submit Feedback Form */}
          <div className="md:col-span-1 bg-white border border-stone-200 p-6 rounded-none shadow-xs sticky top-8">
            <h3 className="font-serif text-sm font-medium text-stone-900 border-b border-stone-100 pb-2 mb-4 flex items-center gap-1.5">
              <MessageSquare size={14} className="text-[#b89b72]" />
              Write Bespoke Review
            </h3>

            <form onSubmit={handleSubmitReview} className="space-y-4">
              
              {/* Star Rating picker */}
              <div>
                <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-wider mb-1">
                  Maison Rating
                </label>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      className="text-amber-400 hover:scale-110 transition-transform cursor-pointer"
                    >
                      <Star size={18} className={star <= rating ? "fill-amber-400" : "text-stone-300"} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-wider mb-1">
                  Your Bespoke Review
                </label>
                <textarea
                  value={reviewText}
                  onChange={(e) => { setReviewText(e.target.value); setErrorMessage(""); }}
                  placeholder="Describe your gemstone faceting, precious weight, or concierge experience..."
                  rows={4}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-sans outline-none focus:border-[#b89b72] transition-colors resize-none placeholder-stone-300"
                  required
                />
              </div>

              <div>
                <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-wider mb-1">
                  Upload Jewelry Image (URL)
                </label>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="e.g. https://images.unsplash.com/..."
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-sans outline-none focus:border-[#b89b72] transition-colors placeholder-stone-300"
                />
              </div>

              <div>
                <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-wider mb-1">
                  Maison Suggestions (Optional)
                </label>
                <input
                  type="text"
                  value={suggestions}
                  onChange={(e) => setSuggestions(e.target.value)}
                  placeholder="Collection expansions, metals..."
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-sans outline-none focus:border-[#b89b72] transition-colors placeholder-stone-300"
                />
              </div>

              {successMessage && (
                <div className="p-3 bg-stone-900 border border-[#b89b72]/40 text-[#b89b72] text-[10px] text-center font-serif italic">
                  {successMessage}
                </div>
              )}
              {errorMessage && (
                <div className="p-3 bg-red-50 text-red-600 border border-red-100 text-[10px] text-center rounded-lg">
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-2.5 bg-stone-900 hover:bg-[#b89b72] text-white font-mono text-[10px] uppercase tracking-widest transition-colors cursor-pointer font-bold"
              >
                Submit bespeak Review
              </button>

              <p className="text-[8px] text-stone-400 font-mono text-center">
                * Note: To prevent spam, all customer reviews are approved by our curator panel before display.
              </p>
            </form>
          </div>

          {/* Reviews List */}
          <div className="md:col-span-2 space-y-6">
            <h3 className="font-serif text-sm font-medium text-stone-900 border-b border-stone-100 pb-2 mb-4">
              Client Testimonials ({approvedReviews.length})
            </h3>

            {approvedReviews.length > 0 ? (
              <div className="space-y-6">
                {approvedReviews.map((review) => (
                  <div key={review.id} className="bg-white border border-stone-200/80 p-5 rounded-none shadow-xs">
                    
                    {/* Header info */}
                    <div className="flex justify-between items-start mb-3 gap-2">
                      <div>
                        <h4 className="font-serif text-sm text-stone-900 font-medium italic">{review.customerName}</h4>
                        <span className="text-[9px] font-mono text-stone-400 uppercase tracking-wider block mt-0.5">
                          Lodged on {review.date}
                        </span>
                      </div>
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <Star
                            key={idx}
                            size={12}
                            className={idx < review.rating ? "text-amber-400 fill-amber-400" : "text-stone-200"}
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-xs text-stone-700 font-sans leading-relaxed mt-2.5">
                      {review.review}
                    </p>

                    {/* Optional Image */}
                    {review.imageUrl && (
                      <div className="mt-4 max-w-xs aspect-video overflow-hidden border border-stone-200 bg-stone-50">
                        <img src={review.imageUrl} alt="client-wear" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                    )}

                    {/* Suggestions if any */}
                    {review.suggestions && (
                      <div className="mt-3 bg-stone-50 p-2.5 border-l-2 border-[#b89b72]/30 text-[10.5px] font-sans text-stone-500 italic">
                        <strong>Clint Suggestion:</strong> "{review.suggestions}"
                      </div>
                    )}

                    {/* Admin response */}
                    {review.reply && (
                      <div className="mt-4 bg-[#b89b72]/5 border border-[#b89b72]/15 p-4 relative overflow-hidden rounded-xl">
                        <div className="flex items-center gap-1.5 text-[#b89b72] font-mono text-[9px] uppercase tracking-widest font-semibold mb-1">
                          <Award size={10} />
                          Maison Director Response
                        </div>
                        <p className="text-[11px] font-serif italic text-stone-600 leading-relaxed">
                          "{review.reply}"
                        </p>
                      </div>
                    )}

                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-stone-50 border border-dashed border-stone-200">
                <MessageSquare size={24} className="text-[#b89b72]/30 mx-auto mb-3" />
                <p className="font-serif text-xs text-stone-500 italic">No approved client journals on record.</p>
                <p className="text-[10px] text-stone-400 mt-1">Be the first to leave a review above!</p>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
