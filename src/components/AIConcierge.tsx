/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from "react";
import { ChatMessage } from "../types";
import { Send, Sparkles, AlertCircle, RefreshCw, Landmark } from "lucide-react";

interface AIConciergeProps {
  onOpenAtelierWithPreset: (gemstone: string, metal: string) => void;
}

export default function AIConcierge({ onOpenAtelierWithPreset }: AIConciergeProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "msg-initial",
      role: "assistant",
      text: "Welcome to the LUXEJWEL Private Lounge. I am Aurelia Vance, your personal master gemologist and concierge adviser. \n\nWhether you are seeking a peerless flawless diamond, designing a custom commitment ring, learning GIA grading criteria, or selecting a timeless heirloom gift, I am honored to assist you with absolute poise. How may I serve you today, my esteemed friend?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [input, setInput] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to latest chats
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const quickPrompts = [
    "Explain the 4Cs of diamond grading",
    "Platinum vs. 18k Yellow Gold: which is more durable?",
    "Recommend a romantic sapphire engagement setting",
    "What makes Colombian Emeralds so exceptionally rare?",
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `user-msg-${Date.now()}`,
      role: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      // Build a clean history object of the past messages
      const historyContext = messages.map((m) => ({
        role: m.role,
        text: m.text,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: historyContext,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "An exquisite error occurred during the consultation.");
      }

      const data = await res.json();
      
      const assistantMsg: ChatMessage = {
        id: `assistant-msg-${Date.now()}`,
        role: "assistant",
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to communicate with our gemstone advisor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-12 bg-[#0a0a0a] text-neutral-100 min-h-screen flex items-center sophisticated-grid-bg">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Salon Box Header */}
        <div className="bg-[#0d0d0d] border border-white/5 rounded-none overflow-hidden shadow-2xl flex flex-col md:flex-row h-[70vh] backdrop-blur-md">
          
          {/* Left Column: Ambassador Intro & Quick Prompts (5 cols) */}
          <div className="w-full md:w-[35%] bg-[#0d0d0d] p-6 md:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/5">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Landmark className="text-[#b89b72] w-4 h-4" />
                <span className="text-[10px] uppercase tracking-widest font-mono text-[#b89b72]">Maison Representative</span>
              </div>

              {/* Aurelia Vance Avatar Representation */}
              <div className="flex items-center gap-4 mb-6">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white font-serif bg-white/5 font-bold text-sm shadow">
                    AV
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#b89b72] border-2 border-[#0d0d0d]" />
                </div>
                <div>
                  <h4 className="font-serif text-sm text-white italic">Aurelia Vance</h4>
                  <p className="text-[10px] font-sans text-white/40">Master Gemologist & Styling Head</p>
                </div>
              </div>

              <div className="h-[1px] bg-white/5 mb-6" />

              <span className="text-[10px] uppercase font-mono tracking-widest text-white/30 block mb-3">Suggested Topics</span>
              
              <div className="space-y-2">
                {quickPrompts.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(p)}
                    className="w-full text-left p-2.5 bg-[#0a0a0a] hover:bg-white/5 border border-white/5 hover:border-white/20 rounded-none text-[10px] font-serif italic tracking-wider text-white/50 hover:text-[#b89b72] transition-all cursor-pointer"
                    id={`quick-prompt-btn-${idx}`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* In-chat Atelier recommendation shortcuts */}
            <div className="hidden md:block pt-6 border-t border-white/5 text-[10px] font-sans text-white/30">
              <span className="text-[#b89b72] font-semibold uppercase font-mono text-[8px] tracking-widest block mb-1">Interactive Atelier Presets</span>
              <div className="flex flex-wrap gap-1.5 mt-2">
                <button
                  onClick={() => onOpenAtelierWithPreset("sapphire", "platinum")}
                  className="px-2 py-1 bg-[#0a0a0a] border border-white/5 hover:border-[#b89b72]/40 text-white/50 hover:text-[#b89b72] rounded-none cursor-pointer"
                >
                  Ceylon Sapphire Platinum
                </button>
                <button
                  onClick={() => onOpenAtelierWithPreset("emerald", "yellow-gold")}
                  className="px-2 py-1 bg-[#0a0a0a] border border-white/5 hover:border-[#b89b72]/40 text-white/50 hover:text-[#b89b72] rounded-none cursor-pointer"
                >
                  Colombian Emerald Gold
                </button>
              </div>
            </div>

          </div>

          {/* Right Column: Chat Box Messages & Inputs */}
          <div className="flex-1 flex flex-col justify-between bg-[#0c0c0c] h-full">
            
            {/* Message Flow Container */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4 max-h-[calc(70vh-80px)]">
              {messages.map((msg) => (
                <div 
                  key={msg.id}
                  className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
                >
                  <div className={`max-w-[85%] rounded-none p-4 shadow-md font-serif text-xs leading-relaxed whitespace-pre-wrap ${
                    msg.role === "user" 
                      ? "bg-white/5 border border-white/10 text-white" 
                      : "bg-[#0a0a0a] border border-white/5 text-white/80"
                  }`}>
                    {msg.text}
                  </div>
                  <span className="text-[8px] font-mono text-white/30 mt-1 px-1">{msg.timestamp}</span>
                </div>
              ))}

              {/* Shimmer loading feedback */}
              {loading && (
                <div className="flex flex-col items-start">
                  <div className="bg-[#0a0a0a] border border-white/5 rounded-none p-4 max-w-[80%] flex items-center gap-3 shadow-md">
                    <Sparkles className="text-[#b89b72] w-4 h-4 animate-spin shrink-0" />
                    <span className="text-[10px] font-sans text-white/40 tracking-wider">Aurelia is selecting an exquisite response...</span>
                  </div>
                </div>
              )}

              {/* Error feedback in dialogue */}
              {error && (
                <div className="bg-red-950/20 border border-red-500/30 p-4 rounded-none flex gap-3 items-center text-red-200">
                  <AlertCircle size={16} className="text-red-500 shrink-0" />
                  <div className="text-[11px] font-sans">
                    <strong>Concierge Connection Error:</strong> {error}
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Input form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(input);
              }}
              className="p-4 border-t border-white/5 bg-[#0a0a0a] flex items-center gap-3"
            >
              <input
                type="text"
                placeholder="Compose a private inquiry to Aurelia..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 px-4 py-3 bg-[#0d0d0d] border border-white/10 rounded-none text-white placeholder-white/20 focus:outline-none focus:border-white/30 text-xs font-sans transition-all"
                id="concierge-text-input"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="p-3 bg-white text-black hover:bg-black hover:text-white hover:border-white/20 border border-transparent rounded-none cursor-pointer disabled:bg-[#0a0a0a] disabled:text-white/20 transition-all shrink-0 flex items-center justify-center"
                id="concierge-submit-btn"
              >
                <Send size={14} />
              </button>
            </form>

          </div>

        </div>

      </div>
    </div>
  );
}
