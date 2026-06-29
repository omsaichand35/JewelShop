import React, { useState, useEffect } from "react";
import { JewelryItem, CommodityRates, Order, Feedback } from "../types";
import VaultCurator from "./VaultCurator";
import { formatINR } from "../utils";
import { 
  Lock, 
  ShieldAlert, 
  TrendingUp, 
  ShoppingBag, 
  Users, 
  DollarSign, 
  CheckCircle, 
  X, 
  MessageSquare, 
  Tag, 
  Layers, 
  LogOut,
  Sliders,
  Bell,
  Check,
  Award,
  Trash2,
  Star,
  Printer,
  FileText,
  Sparkles,
  Gift,
  Plus,
  Image,
  CreditCard
} from "lucide-react";

interface AdminPortalProps {
  products: JewelryItem[];
  onAddProduct: (item: JewelryItem) => void;
  onUpdateProduct: (item: JewelryItem) => void;
  onDeleteProduct: (id: string) => void;
  commodityRates: CommodityRates;
  setCommodityRates: React.Dispatch<React.SetStateAction<CommodityRates>>;
  calculateProductPrice: (product: JewelryItem) => number;
  latestCollectionVisible: boolean;
  onToggleLatest: (val: boolean) => void;
  festiveCollectionVisible: boolean;
  onToggleFestive: (val: boolean) => void;
}

export default function AdminPortal({
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  commodityRates,
  setCommodityRates,
  calculateProductPrice,
  latestCollectionVisible,
  onToggleLatest,
  festiveCollectionVisible,
  onToggleFestive
}: AdminPortalProps) {
  // Authorization State
  const [passcode, setPasscode] = useState("");
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [authError, setAuthError] = useState("");

  // Sub-Navigation Views: 'dashboard' | 'orders' | 'reviews' | 'inventory' | 'register' | 'gallery'
  const [adminTab, setAdminTab] = useState<"dashboard" | "orders" | "reviews" | "inventory" | "register" | "gallery">("dashboard");

  // Gallery Management States
  const [galleryPhotos, setGalleryPhotos] = useState<any[]>([]);
  const [newPhotoUrl, setNewPhotoUrl] = useState("");
  const [newPhotoTitle, setNewPhotoTitle] = useState("");
  const [newPhotoAlbum, setNewPhotoAlbum] = useState<string>("Wedding Jewellery");
  const [newPhotoDesc, setNewPhotoDesc] = useState("");
  const [galleryError, setGalleryError] = useState("");
  const [gallerySuccess, setGallerySuccess] = useState("");

  // Atelier Point of Sale Register States
  const [registerCart, setRegisterCart] = useState<{ item: JewelryItem; quantity: number; engraving: string }[]>([]);
  const [registerSearch, setRegisterSearch] = useState("");
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>("guest");
  const [customerList, setCustomerList] = useState<{ id: string; name: string; email: string; mobile: string; address: string }[]>([]);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestMobile, setGuestMobile] = useState("");
  const [guestAddress, setGuestAddress] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [registerPaymentMethod, setRegisterPaymentMethod] = useState<"card" | "wire" | "cod">("card");
  const [finalizedBill, setFinalizedBill] = useState<Order | null>(null);
  const [certSerialNumber, setCertSerialNumber] = useState("");

  // Payment states for administrative sell
  const [activePOSOrderId, setActivePOSOrderId] = useState<string | null>(null);
  const [payingOrder, setPayingOrder] = useState<Order | null>(null);
  const [paymentCardNumber, setPaymentCardNumber] = useState("");
  const [paymentCardHolder, setPaymentCardHolder] = useState("");
  const [paymentCardExpiry, setPaymentCardExpiry] = useState("");
  const [paymentCardCVV, setPaymentCardCVV] = useState("");
  const [isPaying, setIsPaying] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Dynamic Metrics & Data
  const [orders, setOrders] = useState<Order[]>([]);
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [customerCount, setCustomerCount] = useState(0);
  const [visitorTracker, setVisitorTracker] = useState(2580);

  // Quick Action feedback replies
  const [replyText, setReplyText] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    // Check local Auth persistence
    const savedAuth = localStorage.getItem("maison_admin_authorized");
    if (savedAuth === "true") {
      setIsAuthorized(true);
    }

    // Read state from localStorage
    loadAdminData();

    // Increment visitors slightly for mock realism
    setVisitorTracker(Math.floor(Math.random() * 400 + 2400));
  }, []);

  const loadAdminData = () => {
    // Load Orders from database
    fetch("/api/orders")
      .then((res) => res.json())
      .then((data) => {
        if (data && Array.isArray(data)) {
          setOrders(data);
          localStorage.setItem("maison_orders", JSON.stringify(data));
        }
      })
      .catch((e) => console.error("Error loading orders from database:", e));

    // Load Feedback from database
    fetch("/api/feedback")
      .then((res) => res.json())
      .then((data) => {
        if (data && Array.isArray(data)) {
          setFeedbacks(data);
          localStorage.setItem("maison_reviews", JSON.stringify(data));
        }
      })
      .catch((e) => console.error("Error loading feedback from database:", e));

    // Load Gallery photos
    fetch("/api/gallery")
      .then((res) => res.json())
      .then((data) => {
        if (data && Array.isArray(data)) {
          setGalleryPhotos(data);
        }
      })
      .catch((e) => console.error("Error loading gallery from database:", e));

    // Load Registered Users from database
    fetch("/api/users")
      .then((res) => res.json())
      .then((data) => {
        const defaultUser = {
          id: "usr-penelope",
          name: "Lady Penelope Sterling",
          email: "penelope@sterling-manor.com",
          mobile: "+44 (0) 20 7946 0912",
          address: "The Sterling Manor, Kensington Gardens, London, W8 4PX"
        };
        if (data && Array.isArray(data) && data.length > 0) {
          setCustomerCount(data.length);
          setCustomerList(data);
          localStorage.setItem("maison_users", JSON.stringify(data));
        } else {
          setCustomerCount(1);
          setCustomerList([defaultUser]);
        }
      })
      .catch((e) => console.error("Error loading users from database:", e));
  };

  // Handle Code Authorization
  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === "1928") {
      setIsAuthorized(true);
      setAuthError("");
      localStorage.setItem("maison_admin_authorized", "true");
      loadAdminData();
    } else {
      setAuthError("Incorrect code security signature.");
    }
  };

  const handleDeauth = () => {
    setIsAuthorized(false);
    setPasscode("");
    localStorage.removeItem("maison_admin_authorized");
  };

  // Update Order Status
  const handleUpdateOrderStatus = (orderId: string, nextStatus: Order["status"]) => {
    const updated = orders.map(o => {
      if (o.id === orderId) {
        return { ...o, status: nextStatus };
      }
      return o;
    });
    setOrders(updated);
    localStorage.setItem("maison_orders", JSON.stringify(updated));

    // Sync status back to full-stack database
    fetch(`/api/orders/${orderId}/status`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus })
    }).catch(err => console.error("Error updating order status:", err));
  };

  // Delete Order
  const handleDeleteOrder = (orderId: string) => {
    const filtered = orders.filter(o => o.id !== orderId);
    setOrders(filtered);
    localStorage.setItem("maison_orders", JSON.stringify(filtered));
  };

  // Add Gallery Photo Handler
  const handleAddGalleryPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPhotoUrl || !newPhotoTitle || !newPhotoDesc) {
      setGalleryError("All fields must be elegant and filled.");
      setGallerySuccess("");
      return;
    }
    setGalleryError("");
    setGallerySuccess("");

    const newPhotoItem = {
      url: newPhotoUrl,
      title: newPhotoTitle,
      album: newPhotoAlbum,
      desc: newPhotoDesc,
    };

    fetch("/api/gallery", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newPhotoItem),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Network error publishing photo");
        return res.json();
      })
      .then((savedPhoto) => {
        setGalleryPhotos((prev) => [...prev, savedPhoto]);
        setGallerySuccess(`"${savedPhoto.title}" has been successfully archived in your visual catalog.`);
        // Reset form fields
        setNewPhotoUrl("");
        setNewPhotoTitle("");
        setNewPhotoDesc("");
      })
      .catch((err) => {
        console.error("Error creating gallery photo:", err);
        setGalleryError("An error occurred during submission.");
      });
  };

  // Handle Review Actions
  const handleReviewStatus = (reviewId: string, nextStatus: Feedback["status"]) => {
    const updated = feedbacks.map(fb => {
      if (fb.id === reviewId) {
        return { ...fb, status: nextStatus };
      }
      return fb;
    });
    setFeedbacks(updated);
    localStorage.setItem("maison_reviews", JSON.stringify(updated));

    // Sync feedback status back to full-stack database
    fetch(`/api/feedback/${reviewId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus })
    }).catch(err => console.error("Error updating feedback status:", err));
  };

  // Handle Review Reply
  const handleReviewReplySubmit = (reviewId: string) => {
    const text = replyText[reviewId];
    if (!text || !text.trim()) return;

    const updated = feedbacks.map(fb => {
      if (fb.id === reviewId) {
        return { ...fb, reply: text.trim(), status: "Approved" as Feedback["status"] };
      }
      return fb;
    });

    setFeedbacks(updated);
    localStorage.setItem("maison_reviews", JSON.stringify(updated));
    setReplyText(prev => ({ ...prev, [reviewId]: "" }));
  };

  // Calculate Metrics
  const totalRevenue = orders
    .filter(o => o.status !== "Cancelled")
    .reduce((acc, o) => acc + o.total, 0);

  const pendingOrdersCount = orders.filter(o => o.status === "Pending").length;
  const pendingReviewsCount = feedbacks.filter(fb => fb.status === "Pending").length;

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-stone-950 flex items-center justify-center p-6 text-white">
        <div className="max-w-md w-full bg-stone-900 border border-[#b89b72]/20 p-8 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-1 bg-[#b89b72]" />
          
          <div className="w-14 h-14 bg-stone-950 border border-[#b89b72]/40 rounded-full flex items-center justify-center mx-auto mb-6 text-[#b89b72] animate-pulse">
            <Lock size={22} />
          </div>

          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#b89b72] font-semibold block mb-2">
            Maison Security Gateway
          </span>
          <h2 className="font-serif text-2xl font-light text-white italic">
            Director Access Key
          </h2>
          <p className="text-xs text-stone-400 font-serif italic mt-3 leading-relaxed max-w-sm mx-auto">
            Authorized private entry is restricted. Submit your secure vault passcode signature to initialize the control panel.
          </p>

          <form onSubmit={handleAuth} className="mt-8 space-y-4">
            <div>
              <input
                type="password"
                placeholder="Secure Access Passcode"
                value={passcode}
                onChange={(e) => { setPasscode(e.target.value); setAuthError(""); }}
                className="w-full text-center px-4 py-3 bg-stone-950 border border-stone-800 rounded-lg text-white font-mono tracking-widest text-sm focus:border-[#b89b72] focus:outline-none transition-colors"
                required
                id="admin-passcode-input"
              />
            </div>

            {authError && (
              <p className="text-xs text-red-400 font-mono flex items-center justify-center gap-1.5 bg-red-950/20 border border-red-900/50 py-2 rounded">
                <ShieldAlert size={12} />
                {authError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-stone-800 border border-[#b89b72]/50 hover:bg-[#b89b72] hover:text-stone-950 text-[#b89b72] font-mono text-xs uppercase tracking-[0.2em] font-bold transition-all cursor-pointer shadow-lg"
              id="admin-auth-submit-btn"
            >
              Verify Directorship
            </button>

            <p className="text-[9px] text-stone-500 font-mono mt-4">
              * Note: For review directorship testing, code passcode is <span className="text-[#b89b72] font-bold font-mono">1928</span>.
            </p>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      
      {/* Admin Subheader Navigation Bar */}
      <div className="bg-stone-900 text-white border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center py-4 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-stone-950 border border-[#b89b72] flex items-center justify-center text-[#b89b72] text-xs font-serif font-bold italic">
              D
            </div>
            <div>
              <h1 className="font-serif text-base font-light tracking-wide flex items-center gap-2">
                Maison Director Portal
                <span className="text-[9px] font-mono uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 tracking-widest">
                  Live DB Connect
                </span>
              </h1>
              <p className="text-[9px] text-stone-400 font-mono tracking-wider">SECURE SALON WORKSPACE CONTROL</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setAdminTab("dashboard")}
              className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${adminTab === "dashboard" ? "bg-stone-800 text-[#b89b72]" : "text-stone-400 hover:text-white"}`}
            >
              Dashboard
            </button>
            <button
              onClick={() => { setAdminTab("orders"); loadAdminData(); }}
              className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors relative cursor-pointer ${adminTab === "orders" ? "bg-stone-800 text-[#b89b72]" : "text-stone-400 hover:text-white"}`}
            >
              Orders Manager
              {pendingOrdersCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[8px] flex items-center justify-center font-bold font-mono">
                  {pendingOrdersCount}
                </span>
              )}
            </button>
            <button
              onClick={() => { setAdminTab("reviews"); loadAdminData(); }}
              className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors relative cursor-pointer ${adminTab === "reviews" ? "bg-stone-800 text-[#b89b72]" : "text-stone-400 hover:text-white"}`}
            >
              Client Journals
              {pendingReviewsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[8px] flex items-center justify-center font-bold font-mono">
                  {pendingReviewsCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setAdminTab("inventory")}
              className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${adminTab === "inventory" ? "bg-stone-800 text-[#b89b72]" : "text-stone-400 hover:text-white"}`}
            >
              Inventory Curation
            </button>

            <button
              onClick={() => { setAdminTab("gallery"); loadAdminData(); }}
              className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${adminTab === "gallery" ? "bg-stone-800 text-[#b89b72]" : "text-stone-400 hover:text-white"}`}
            >
              Visual Gallery
            </button>

            <button
              onClick={() => { setAdminTab("register"); loadAdminData(); }}
              className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-all cursor-pointer rounded-sm border ${adminTab === "register" ? "bg-[#b89b72] text-stone-950 font-semibold border-none" : "text-stone-200 border-stone-700/60 hover:border-[#b89b72]/40"}`}
            >
              Atelier Register
            </button>
            
            <button
              onClick={handleDeauth}
              className="px-3 py-1.5 border border-red-500/40 hover:bg-red-500/10 text-red-400 font-mono text-[10px] uppercase tracking-wider flex items-center gap-1 ml-4 cursor-pointer"
            >
              <LogOut size={11} />
              Exit Secure Desk
            </button>
          </div>
        </div>
      </div>

      {/* Main Administrative Screens */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* VIEW 1: METRIC DASHBOARD */}
        {adminTab === "dashboard" && (
          <div className="space-y-8">
            
            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="bg-white border border-stone-200 p-6 rounded-none shadow-xs flex justify-between items-center">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-stone-400 block mb-1">Maison Catalog Size</span>
                  <span className="text-3xl font-serif text-stone-900">{products.length}</span>
                  <span className="block text-[9px] font-mono text-emerald-500 mt-2">Active showcases live</span>
                </div>
                <div className="p-3 bg-stone-50 rounded text-[#b89b72]">
                  <Layers size={22} />
                </div>
              </div>

              <div className="bg-white border border-stone-200 p-6 rounded-none shadow-xs flex justify-between items-center">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-stone-400 block mb-1">Lodged Acquisitions</span>
                  <span className="text-3xl font-serif text-stone-900">{orders.length}</span>
                  <span className="block text-[9px] font-mono text-amber-500 mt-2">{pendingOrdersCount} pending approval</span>
                </div>
                <div className="p-3 bg-stone-50 rounded text-[#b89b72]">
                  <ShoppingBag size={22} />
                </div>
              </div>

              <div className="bg-white border border-stone-200 p-6 rounded-none shadow-xs flex justify-between items-center">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-stone-400 block mb-1">Registered Clients</span>
                  <span className="text-3xl font-serif text-stone-900">{customerCount}</span>
                  <span className="block text-[9px] font-mono text-stone-400 mt-2">Unique bespoke ledgers</span>
                </div>
                <div className="p-3 bg-stone-50 rounded text-[#b89b72]">
                  <Users size={22} />
                </div>
              </div>

              <div className="bg-white border border-stone-200 p-6 rounded-none shadow-xs flex justify-between items-center">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-stone-400 block mb-1">Calculated Sales</span>
                  <span className="text-3xl font-serif text-[#b89b72]">{formatINR(totalRevenue)}</span>
                  <span className="block text-[9px] font-mono text-emerald-500 mt-2">Revenue from valid orders</span>
                </div>
                <div className="p-3 bg-stone-50 rounded text-emerald-600">
                  <DollarSign size={22} />
                </div>
              </div>

            </div>

            {/* Middle Section: Live System Statuses & Activity Logs */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Commodity Rates Board (Read / Write) */}
              <div className="lg:col-span-1 bg-white border border-stone-200 p-6 rounded-none shadow-xs">
                <h3 className="font-serif text-sm font-medium text-stone-900 border-b border-stone-100 pb-2 mb-4 flex items-center gap-1.5">
                  <Sliders size={14} className="text-[#b89b72]" />
                  Active Commodity Valuations
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-wider mb-1">
                      Gold Rate (₹ / gram)
                    </label>
                    <input
                      type="number"
                      value={commodityRates.gold}
                      onChange={(e) => setCommodityRates({ ...commodityRates, gold: Number(e.target.value) })}
                      className="w-full px-3 py-1.5 bg-stone-50 border border-stone-200 rounded-lg text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-wider mb-1">
                      Silver Rate (₹ / gram)
                    </label>
                    <input
                      type="number"
                      value={commodityRates.silver}
                      onChange={(e) => setCommodityRates({ ...commodityRates, silver: Number(e.target.value) })}
                      className="w-full px-3 py-1.5 bg-stone-50 border border-stone-200 rounded-lg text-xs font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-wider mb-1">
                      Platinum Rate (₹ / gram)
                    </label>
                    <input
                      type="number"
                      value={commodityRates.platinum}
                      onChange={(e) => setCommodityRates({ ...commodityRates, platinum: Number(e.target.value) })}
                      className="w-full px-3 py-1.5 bg-stone-50 border border-stone-200 rounded-lg text-xs font-mono"
                    />
                  </div>

                  <p className="text-[10px] font-serif text-stone-400 italic">
                    * Changing commodity valuations re-adjusts dynamic metal prices instantly in the Showroom!
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-stone-200">
                  <h3 className="font-serif text-sm font-medium text-stone-900 pb-2 mb-4 flex items-center gap-1.5">
                    <Sparkles size={14} className="text-[#b89b72]" />
                    Client Collections Switchboard
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-stone-50 rounded-xl border border-stone-200">
                      <div>
                        <span className="block text-[10px] font-mono uppercase tracking-wider text-stone-700 font-bold">Latest Collection</span>
                        <span className="text-[9px] font-serif italic text-stone-400">Summer Masterpieces '26</span>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer select-none">
                        <input 
                          type="checkbox" 
                          checked={latestCollectionVisible}
                          onChange={(e) => onToggleLatest(e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 bg-stone-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#b89b72]" />
                      </label>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-stone-50 rounded-xl border border-stone-200">
                      <div>
                        <span className="block text-[10px] font-mono uppercase tracking-wider text-stone-700 font-bold">Festive Collection</span>
                        <span className="text-[9px] font-serif italic text-stone-400">Imperial Bridal Gala</span>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer select-none">
                        <input 
                          type="checkbox" 
                          checked={festiveCollectionVisible}
                          onChange={(e) => onToggleFestive(e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 bg-stone-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#b89b72]" />
                      </label>
                    </div>

                    <p className="text-[9.5px] font-serif text-stone-400 italic">
                      * Activating a collection displays a premium bespoke tab immediately in the client header!
                    </p>
                  </div>
                </div>
              </div>

              {/* Live Alerts list */}
              <div className="lg:col-span-2 bg-white border border-stone-200 p-6 rounded-none shadow-xs space-y-4">
                <h3 className="font-serif text-sm font-medium text-stone-900 border-b border-stone-100 pb-2 flex items-center gap-1.5">
                  <Bell size={14} className="text-red-500 animate-swing" />
                  Atelier Security & Event Logs
                </h3>

                <div className="space-y-3 font-mono text-[10.5px] max-h-[220px] overflow-y-auto">
                  <div className="p-2.5 bg-stone-50 border-l-2 border-[#b89b72] flex justify-between">
                    <span className="text-stone-700">Client PENELOPE logged into Kensington Suite</span>
                    <span className="text-stone-400">09:12 AM</span>
                  </div>
                  <div className="p-2.5 bg-stone-50 border-l-2 border-emerald-500 flex justify-between">
                    <span className="text-stone-700">Showroom dynamic catalog sync successful</span>
                    <span className="text-stone-400">08:00 AM</span>
                  </div>
                  <div className="p-2.5 bg-stone-50 border-l-2 border-amber-500 flex justify-between">
                    <span className="text-stone-700">Visitor threshold monitoring reached: {visitorTracker}</span>
                    <span className="text-stone-400">07:45 AM</span>
                  </div>
                  <div className="p-2.5 bg-stone-50 border-l-2 border-indigo-500 flex justify-between">
                    <span className="text-stone-700">Director cryptographic session initiated</span>
                    <span className="text-stone-400">Just Now</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* VIEW 2: ORDERS MANAGER */}
        {adminTab === "orders" && (
          <div className="bg-white border border-stone-200 p-6 rounded-none shadow-xs space-y-6">
            <h3 className="font-serif text-base font-light text-stone-900 border-b border-stone-100 pb-3 italic">
              Review and Dispatch Clientele Acquisitions
            </h3>

            {orders.length > 0 ? (
              <div className="space-y-6">
                {orders.map(order => (
                  <div key={order.id} className="border border-stone-200 p-5 bg-stone-50/50 rounded-2xl flex flex-col md:flex-row justify-between gap-6 relative">
                    
                    {/* Trash delete option */}
                    <button
                      onClick={() => {
                        if (confirm(`Delete Order record ${order.id} permanently?`)) {
                          handleDeleteOrder(order.id);
                        }
                      }}
                      className="absolute top-4 right-4 text-stone-400 hover:text-red-600 transition-colors p-1"
                      title="Purge record"
                    >
                      <Trash2 size={14} />
                    </button>

                    <div className="space-y-3 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono font-bold text-stone-900 tracking-wider text-xs">{order.id}</span>
                        <span className="text-[10px] text-stone-400 font-mono">· Lodged {order.date}</span>
                        
                        <span className={`px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest ${
                          order.status === "Pending" ? "bg-amber-100 text-amber-800" :
                          order.status === "Approved" ? "bg-indigo-100 text-indigo-800" :
                          order.status === "Paid" ? "bg-emerald-100 text-emerald-800 font-bold animate-pulse" :
                          order.status === "Packed" ? "bg-cyan-100 text-cyan-800" :
                          order.status === "Delivered" ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800"
                        }`}>
                          {order.status}
                        </span>
                      </div>

                      <div className="text-xs text-stone-600 font-sans space-y-1">
                        <p><strong>Customer:</strong> {order.customerName} ({order.customerEmail})</p>
                        <p><strong>Contact:</strong> {order.customerMobile}</p>
                        <p><strong>Shipping Destination:</strong> {order.address}</p>
                        <p className="text-[#b89b72] font-semibold"><strong>Secure Value:</strong> {formatINR(order.total)}</p>
                      </div>

                      {/* Items */}
                      <div className="border-t border-stone-200/65 pt-3 mt-3">
                        <h4 className="text-[10px] font-mono uppercase tracking-widest text-stone-400 mb-2">Acquired Pieces</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {order.items.map((it, idx) => (
                            <div key={idx} className="flex gap-2 items-center text-xs">
                              <img src={it.image} alt={it.name} className="w-8 h-8 object-cover border border-stone-150" />
                              <span className="font-serif italic text-stone-700 leading-tight">
                                {it.name} <span className="font-mono text-[9px] text-[#b89b72]">x{it.quantity}</span>
                                {it.engraving && <span className="block text-[8px] font-mono text-stone-400 not-italic">Engraved: "{it.engraving}"</span>}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Change Status Buttons controls */}
                    <div className="md:w-48 flex flex-col justify-center gap-2 border-l border-stone-150 pl-0 md:pl-6">
                      <span className="text-[9px] font-mono text-stone-400 uppercase tracking-wider block mb-1">Update Progress</span>
                      
                      <button
                        onClick={() => handleUpdateOrderStatus(order.id, "Approved")}
                        className={`py-1 px-2 text-[9px] font-mono uppercase tracking-wider rounded border ${order.status === "Approved" ? "bg-indigo-50 border-indigo-400 text-indigo-800 font-bold" : "border-stone-200 text-stone-500 hover:bg-stone-50 cursor-pointer"}`}
                      >
                        Approve Acquisition
                      </button>

                      {order.status === "Approved" && (
                        <button
                          onClick={() => {
                            // Track the active order ID for POS fulfillment
                            setActivePOSOrderId(order.id);
                            
                            // Map existing items from the order to the register cart
                            const cartItems = order.items.map(it => {
                              const product = products.find(p => p.id === it.id);
                              const fallbackProduct: JewelryItem = product || {
                                id: it.id,
                                name: it.name,
                                category: "Bespoke Request",
                                price: it.price,
                                image: it.image || "",
                                carats: 0,
                                metal: "Bespoke Metal",
                                gemstone: "Bespoke Gemstone",
                                specs: {
                                  metal: "Bespoke Metal",
                                  stone: "Bespoke Gemstone",
                                  clarity: "VVS1",
                                  color: "F",
                                  sku: `GAL-${it.id.substring(0, 4)}`
                                },
                                description: "Bespoke order creation"
                              };
                              return {
                                item: fallbackProduct,
                                quantity: it.quantity,
                                engraving: it.engraving || ""
                              };
                            });
                            setRegisterCart(cartItems);

                            // Auto-associate patron
                            const matchedCustomer = customerList.find(c => c.id === order.userId || c.email === order.customerEmail);
                            if (matchedCustomer) {
                              setSelectedCustomerId(matchedCustomer.id);
                            } else {
                              setSelectedCustomerId("guest");
                              setGuestName(order.customerName || "");
                              setGuestEmail(order.customerEmail || "");
                              setGuestMobile(order.customerMobile || "");
                              setGuestAddress(order.address || "");
                            }

                            // Switch to register tab
                            setAdminTab("register");
                          }}
                          className="py-1.5 px-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-[9px] font-mono uppercase tracking-widest rounded border border-emerald-600 hover:border-emerald-700 cursor-pointer font-bold flex items-center justify-center gap-1.5 mt-1 animate-pulse"
                        >
                          <CreditCard size={11} />
                          Proceed to Sell
                        </button>
                      )}

                      <button
                        onClick={() => handleUpdateOrderStatus(order.id, "Paid")}
                        className={`py-1 px-2 text-[9px] font-mono uppercase tracking-wider rounded border ${order.status === "Paid" ? "bg-emerald-50 border-emerald-400 text-emerald-800 font-bold" : "border-stone-200 text-stone-500 hover:bg-stone-50 cursor-pointer"}`}
                      >
                        Mark as Paid
                      </button>
                      <button
                        onClick={() => handleUpdateOrderStatus(order.id, "Packed")}
                        className={`py-1 px-2 text-[9px] font-mono uppercase tracking-wider rounded border ${order.status === "Packed" ? "bg-cyan-50 border-cyan-400 text-cyan-800 font-bold" : "border-stone-200 text-stone-500 hover:bg-stone-50 cursor-pointer"}`}
                      >
                        Package Jewel
                      </button>
                      <button
                        onClick={() => handleUpdateOrderStatus(order.id, "Delivered")}
                        className={`py-1 px-2 text-[9px] font-mono uppercase tracking-wider rounded border ${order.status === "Delivered" ? "bg-emerald-50 border-emerald-400 text-emerald-800 font-bold" : "border-stone-200 text-stone-500 hover:bg-stone-50 cursor-pointer"}`}
                      >
                        Complete Delivery
                      </button>
                      <button
                        onClick={() => handleUpdateOrderStatus(order.id, "Cancelled")}
                        className={`py-1 px-2 text-[9px] font-mono uppercase tracking-wider rounded border ${order.status === "Cancelled" ? "bg-red-50 border-red-400 text-red-800 font-bold" : "border-stone-200 text-stone-500 hover:bg-stone-50 cursor-pointer"}`}
                      >
                        Cancel Order
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 text-stone-400 font-serif italic bg-stone-50 border border-dashed border-stone-200">
                No orders lodged on record. Try registering a client and ordering in Showroom first!
              </div>
            )}
          </div>
        )}

        {/* VIEW 3: CLIENT JOURNAL MANAGEMENT */}
        {adminTab === "reviews" && (
          <div className="bg-white border border-stone-200 p-6 rounded-none shadow-xs space-y-6">
            <h3 className="font-serif text-base font-light text-stone-900 border-b border-stone-100 pb-3 italic">
              Client Feedback Approval Desk
            </h3>

            {feedbacks.length > 0 ? (
              <div className="space-y-6">
                {feedbacks.map((fb) => (
                  <div key={fb.id} className="border border-stone-200 p-5 bg-stone-50/40 rounded-xl space-y-4">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                      <div>
                        <h4 className="font-serif text-sm font-semibold text-stone-900 italic">{fb.customerName}</h4>
                        <span className="text-[9px] font-mono text-stone-400 uppercase tracking-widest block mt-0.5">
                          Submitted {fb.date} · {fb.customerEmail}
                        </span>
                      </div>
                      
                      {/* Rating displays */}
                      <div className="flex gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} size={11} className={i < fb.rating ? "text-amber-400 fill-amber-400" : "text-stone-200"} />
                        ))}
                      </div>
                    </div>

                    <p className="text-xs text-stone-700 leading-relaxed font-sans italic bg-white p-3 border border-stone-150">
                      "{fb.review}"
                    </p>

                    {fb.imageUrl && (
                      <div className="max-w-xs aspect-video overflow-hidden border border-stone-200 bg-stone-50 rounded">
                        <img src={fb.imageUrl} alt="Feedback attached" className="w-full h-full object-cover" />
                      </div>
                    )}

                    {fb.suggestions && (
                      <p className="text-[10.5px] font-mono text-stone-400">
                        <strong>SUGGESTION:</strong> {fb.suggestions}
                      </p>
                    )}

                    {/* Current review status / Action controls */}
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <span className="text-[9px] font-mono uppercase tracking-widest text-stone-400">STATUS:</span>
                      <span className={`px-2 py-0.5 text-[9px] font-mono rounded ${
                        fb.status === "Approved" ? "bg-emerald-100 text-emerald-800" :
                        fb.status === "Rejected" ? "bg-red-100 text-red-800" : "bg-amber-100 text-amber-800"
                      }`}>
                        {fb.status}
                      </span>

                      <button
                        onClick={() => handleReviewStatus(fb.id, "Approved")}
                        className="px-2.5 py-1 bg-white border border-stone-200 hover:border-emerald-500 text-[10px] font-mono text-stone-600 hover:text-emerald-700 rounded transition-colors cursor-pointer"
                      >
                        Approve Post
                      </button>
                      <button
                        onClick={() => handleReviewStatus(fb.id, "Rejected")}
                        className="px-2.5 py-1 bg-white border border-stone-200 hover:border-red-500 text-[10px] font-mono text-stone-600 hover:text-red-700 rounded transition-colors cursor-pointer"
                      >
                        Reject Post
                      </button>
                    </div>

                    {/* Response reply submission */}
                    <div className="border-t border-stone-200/60 pt-4 mt-2 space-y-2">
                      <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-widest">
                        Write Director Response
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={replyText[fb.id] || ""}
                          onChange={(e) => setReplyText({ ...replyText, [fb.id]: e.target.value })}
                          placeholder={fb.reply ? `Inscribed response: "${fb.reply}"` : "e.g., Thank you, Penelope Sterling. It is our pleasure..."}
                          className="flex-1 px-3 py-1.5 bg-white border border-stone-200 rounded-lg text-xs font-serif"
                        />
                        <button
                          type="button"
                          onClick={() => handleReviewReplySubmit(fb.id)}
                          className="px-3 py-1.5 bg-stone-900 hover:bg-[#b89b72] text-white font-mono text-[10px] uppercase rounded-lg cursor-pointer"
                        >
                          Inscribe Response
                        </button>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 text-stone-400 font-serif italic bg-stone-50 border border-dashed border-stone-200">
                No customer feedback found in active memory registries.
              </div>
            )}
          </div>
        )}

        {/* VIEW 4: VAULT CURATOR (CRUD LISTINGS) */}
        {adminTab === "inventory" && (
          <div className="bg-white border border-stone-200 p-2 rounded-none shadow-sm">
            <VaultCurator
              products={products}
              onAddProduct={onAddProduct}
              onUpdateProduct={onUpdateProduct}
              onDeleteProduct={onDeleteProduct}
              commodityRates={commodityRates}
              setCommodityRates={setCommodityRates}
              calculateProductPrice={calculateProductPrice}
            />
          </div>
        )}

        {/* VIEW 4.5: VISUAL GALLERY MANAGER */}
        {adminTab === "gallery" && (
          <div className="space-y-8 animate-fade-in">
            {/* Header banner */}
            <div className="bg-white border border-stone-200 p-8 shadow-xs relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-[#b89b72]" />
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#b89b72] font-semibold block mb-1">
                    Atelier Visual Archives
                  </span>
                  <h2 className="font-serif text-2xl font-light text-stone-900 italic">
                    Visual Gallery Curator
                  </h2>
                  <p className="text-xs text-stone-500 font-serif italic mt-1.5 leading-relaxed max-w-2xl">
                    Publish new high-society photographic stories into our public gallery, or manage and decommission old archives seamlessly.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Form card */}
              <div className="bg-white border border-stone-200 p-8 rounded-none shadow-xs h-fit">
                <div className="text-center mb-6">
                  <span className="text-[9px] font-mono uppercase tracking-widest text-[#b89b72] block mb-1">
                    Archival Records
                  </span>
                  <h3 className="font-serif text-lg text-stone-900 font-light italic">
                    Add New Masterpiece
                  </h3>
                  <div className="w-10 h-[1px] bg-stone-200 mx-auto mt-3" />
                </div>

                <form onSubmit={handleAddGalleryPhoto} className="space-y-4">
                  {galleryError && (
                    <p className="text-red-600 font-mono text-[10px] uppercase text-center bg-red-50 border border-red-200 py-2">
                      {galleryError}
                    </p>
                  )}
                  {gallerySuccess && (
                    <p className="text-emerald-700 font-mono text-[10px] uppercase text-center bg-emerald-50 border border-emerald-200 py-2 px-1">
                      {gallerySuccess}
                    </p>
                  )}

                  <div>
                    <label className="block text-[9px] font-mono uppercase tracking-wider text-stone-500 mb-1.5">
                      Image URL
                    </label>
                    <input
                      type="url"
                      value={newPhotoUrl}
                      onChange={(e) => setNewPhotoUrl(e.target.value)}
                      placeholder="https://images.unsplash.com/... or similar"
                      className="w-full px-3 py-2 border border-stone-200 text-xs focus:outline-none focus:border-[#b89b72] rounded-none bg-stone-50 text-stone-900"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] font-mono uppercase tracking-wider text-stone-500 mb-1.5">
                      Masterpiece Title
                    </label>
                    <input
                      type="text"
                      value={newPhotoTitle}
                      onChange={(e) => setNewPhotoTitle(e.target.value)}
                      placeholder="e.g. The Queen's Coronation Emerald"
                      className="w-full px-3 py-2 border border-stone-200 text-xs focus:outline-none focus:border-[#b89b72] rounded-none bg-stone-50 text-stone-900"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] font-mono uppercase tracking-wider text-stone-500 mb-1.5">
                      Select Album Category
                    </label>
                    <select
                      value={newPhotoAlbum}
                      onChange={(e) => setNewPhotoAlbum(e.target.value)}
                      className="w-full px-3 py-2 border border-stone-200 text-xs focus:outline-none focus:border-[#b89b72] rounded-none bg-stone-50 cursor-pointer text-stone-900 font-serif"
                    >
                      <option value="Wedding Jewellery">Wedding Jewellery</option>
                      <option value="Daily Wear">Daily Wear</option>
                      <option value="Temple Jewellery">Temple Jewellery</option>
                      <option value="Diamond Collection">Diamond Collection</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[9px] font-mono uppercase tracking-wider text-stone-500 mb-1.5">
                      Poetic Story / Description
                    </label>
                    <textarea
                      value={newPhotoDesc}
                      onChange={(e) => setNewPhotoDesc(e.target.value)}
                      rows={4}
                      placeholder="A narrative description celebrating the gems and metal artistry..."
                      className="w-full px-3 py-2 border border-stone-200 text-xs focus:outline-none focus:border-[#b89b72] rounded-none bg-stone-50 resize-none text-stone-900"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-stone-900 hover:bg-[#b89b72] text-white hover:text-stone-950 text-xs font-mono uppercase tracking-widest transition-all font-semibold rounded-none cursor-pointer mt-4"
                  >
                    Publish to Gallery
                  </button>
                </form>
              </div>

              {/* Photos grid list / delete panel */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white border border-stone-200 p-6 rounded-none shadow-xs">
                  <h3 className="font-serif text-lg font-light text-stone-900 italic mb-4">
                    Active Curation Archive ({galleryPhotos.length} Items)
                  </h3>

                  {galleryPhotos.length === 0 ? (
                    <div className="text-center py-12 text-stone-400 font-serif italic bg-stone-50 border border-dashed border-stone-200">
                      Visual gallery registry is empty.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[600px] overflow-y-auto pr-2">
                      {galleryPhotos.map((photo, index) => (
                        <div key={index} className="flex border border-stone-100 p-3 bg-stone-50 relative group">
                          <img
                            src={photo.url}
                            alt={photo.title}
                            className="w-16 h-16 object-cover border border-stone-200 bg-stone-200 flex-shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div className="ml-3 flex-1 min-w-0 pr-6">
                            <span className="text-[8px] font-mono uppercase tracking-wider text-[#b89b72] font-semibold block">
                              {photo.album}
                            </span>
                            <h4 className="font-serif text-xs font-medium text-stone-900 truncate italic mt-0.5">
                              {photo.title}
                            </h4>
                            <p className="text-[10px] text-stone-500 line-clamp-2 leading-tight mt-1 font-sans">
                              {photo.desc}
                            </p>
                          </div>
                          
                          <button
                            type="button"
                            onClick={() => {
                              if (confirm(`Decommission and remove "${photo.title}" from gallery?`)) {
                                fetch(`/api/gallery/${encodeURIComponent(photo.title)}`, { method: "DELETE" })
                                  .then(res => res.json())
                                  .then(() => {
                                    setGalleryPhotos(prev => prev.filter(p => p.title !== photo.title));
                                    setGallerySuccess(`Removed "${photo.title}" successfully.`);
                                    setGalleryError("");
                                  })
                                  .catch(err => {
                                    console.error(err);
                                    setGalleryError("Could not remove photo.");
                                  });
                              }
                            }}
                            className="absolute right-3 top-3 text-stone-400 hover:text-red-600 transition-colors p-1 cursor-pointer"
                            title="Decommission photo"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 5: ATELIER REGISTER (POS) */}
        {adminTab === "register" && (
          <div className="space-y-6">
            
            {finalizedBill ? (
              /* CERTIFICATE OF AUTHENTICITY & BILL OF SALE VIEW */
              <div className="max-w-2xl mx-auto bg-white border-2 border-stone-900 p-8 sm:p-12 shadow-xl relative overflow-hidden" id="pos-bill-certificate">
                {/* Print styles injected dynamically when invoice is visible */}
                <style dangerouslySetInnerHTML={{ __html: `
                  @media print {
                    body {
                      background-color: white !important;
                      color: black !important;
                    }
                    /* Hide absolute everything else on the screen */
                    body > div:not(#pos-bill-certificate), 
                    #root > *:not(#pos-bill-certificate) {
                      display: none !important;
                      visibility: hidden !important;
                    }
                    /* Ensure only the bill certificate is shown */
                    #pos-bill-certificate, #pos-bill-certificate * {
                      visibility: visible !important;
                    }
                    /* Maximize printing layout */
                    #pos-bill-certificate {
                      position: fixed !important;
                      left: 0 !important;
                      top: 0 !important;
                      width: 100% !important;
                      height: auto !important;
                      border: none !important;
                      box-sizing: border-box !important;
                      box-shadow: none !important;
                      padding: 24px !important;
                      margin: 0 !important;
                      background-color: white !important;
                      -webkit-print-color-adjust: exact !important;
                      print-color-adjust: exact !important;
                    }
                    /* Explicitly hide the print action buttons inside the certificate container */
                    .no-print {
                      display: none !important;
                      visibility: hidden !important;
                    }
                  }
                `}} />

                {/* Decorative luxury watermark */}
                <div className="absolute inset-0 bg-[radial-gradient(#e5e5e5_1px,transparent_1px)] [background-size:20px_20px] opacity-25 pointer-events-none" />
                
                {/* Gold outer border */}
                <div className="absolute inset-4 border border-[#b89b72]/40 pointer-events-none" />

                <div className="relative z-10 space-y-8">
                  
                  {/* Header */}
                  <div className="text-center space-y-2">
                    <span className="text-[9px] font-mono uppercase tracking-[0.4em] text-[#b89b72] font-semibold">Bespoke Fine Jewelry Salon</span>
                    <h2 className="font-serif text-3xl font-light tracking-widest text-stone-950 uppercase">Maison Luxe</h2>
                    <p className="text-[10px] font-sans text-stone-500 tracking-wider">Kensington, London · Bond Street Boutique</p>
                    <div className="w-24 h-[1px] bg-[#b89b72] mx-auto my-3" />
                  </div>

                  {/* Certificate & Badge Banner */}
                  <div className="border border-[#b89b72]/30 bg-[#FAF9F6] p-6 rounded-none relative overflow-hidden">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                      <div className="md:col-span-3 space-y-2 text-left md:border-r md:border-stone-200/60 md:pr-4">
                        <h4 className="font-serif text-xs uppercase tracking-widest text-stone-900 font-bold flex items-center gap-1.5">
                          <Award size={14} className="text-[#b89b72]" />
                          Certificate of Authenticity
                        </h4>
                        <p className="text-[10.5px] font-serif italic text-stone-600 leading-relaxed">
                          "This official deed certifies that the listed fine jewelry piece(s) are original masterworks hand-sculpted in our London atelier, conforming to supreme luxury metal weights and gemstone purity standards."
                        </p>
                        <span className="block text-[9px] font-mono text-[#b89b72] tracking-widest uppercase pt-2">
                          SERIAL NUMBER: {certSerialNumber || "CERT-LUXE-9281318"}
                        </span>
                      </div>
                      
                      <div className="flex justify-center md:col-span-1">
                        {/* Gilded 'Certified Authentic' Badge */}
                        <div className="relative w-24 h-24 flex flex-col items-center justify-center rounded-full border-2 border-dashed border-[#b89b72] bg-white p-1 shadow-xs">
                          <div className="absolute inset-1 border border-[#b89b72]/40 rounded-full" />
                          <Award size={18} className="text-[#b89b72] mb-0.5" />
                          <span className="text-[6.5px] font-mono font-black tracking-[0.15em] text-stone-900 leading-none uppercase">Certified</span>
                          <span className="text-[6px] font-mono tracking-[0.1em] text-[#b89b72] uppercase mt-0.5">Authentic</span>
                          <span className="text-[5px] font-sans text-stone-400 mt-1 tracking-wider uppercase font-bold">Maison Luxe</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Client Info, Invoice ID & Date Grid */}
                  <div className="grid grid-cols-3 gap-4 text-xs font-serif border-b border-stone-100 pb-4">
                    <div>
                      <span className="block text-[9px] font-mono uppercase tracking-wider text-stone-400">PATRON / CLIENT</span>
                      <strong className="text-stone-900 italic text-sm">{finalizedBill.customerName}</strong>
                      <span className="block text-stone-500 text-[10px]">{finalizedBill.customerEmail}</span>
                      {finalizedBill.customerMobile && (
                        <span className="block text-stone-400 text-[9px] font-mono">{finalizedBill.customerMobile}</span>
                      )}
                    </div>
                    <div>
                      <span className="block text-[9px] font-mono uppercase tracking-wider text-stone-400 font-bold">INVOICE ID</span>
                      <strong className="text-[#b89b72] font-mono text-xs">{finalizedBill.id}</strong>
                      <span className="block text-stone-400 text-[9px] uppercase font-mono mt-0.5">Status: {finalizedBill.status}</span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[9px] font-mono uppercase tracking-wider text-stone-400">TRANSACTION DATE</span>
                      <strong className="text-stone-950">{finalizedBill.date}</strong>
                      <span className="block text-stone-500 text-[10px]">{finalizedBill.paymentMethod === "card" ? "Credit Card Swipe" : finalizedBill.paymentMethod === "wire" ? "Bank Wire Transfer" : "Vault Cash Settlement"}</span>
                    </div>
                  </div>

                  {/* Item Specifications & Carats */}
                  <div className="space-y-3">
                    <span className="block text-[9px] font-mono uppercase tracking-widest text-stone-500">Authenticated Creation Specs</span>
                    
                    <div className="divide-y divide-stone-100 border-t border-b border-stone-200">
                      {finalizedBill.items.map((it, idx) => {
                        const originalProd = products.find(p => p.id === it.id);
                        return (
                          <div key={idx} className="py-3 flex justify-between items-start gap-4">
                            <div className="space-y-1">
                              <h5 className="font-serif text-xs font-semibold text-stone-900">{it.name} <span className="text-stone-400 font-normal font-mono text-[10px]">({it.quantity}x)</span></h5>
                              {originalProd && (
                                <span className="block text-[9.5px] font-mono text-stone-500 leading-none">
                                  {originalProd.metal} · {originalProd.gemstone} ({originalProd.carats} Carats)
                                </span>
                              )}
                              {it.engraving && (
                                <span className="block text-[10px] text-[#b89b72] font-serif italic">
                                  Engraved: "{it.engraving}"
                                </span>
                              )}
                            </div>
                            <div className="text-right">
                              <span className="text-xs font-mono text-stone-800">{formatINR(it.price * it.quantity)}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Total Calculations */}
                  <div className="flex justify-end pt-2">
                    <div className="w-1/2 space-y-1 text-xs">
                      <div className="flex justify-between text-stone-500">
                        <span>Salon Subtotal:</span>
                        <span className="font-mono text-stone-900">{formatINR(finalizedBill.total * 1.1)}</span>
                      </div>
                      <div className="flex justify-between text-stone-500">
                        <span>Director Incentive (In-store discount):</span>
                        <span className="font-mono text-emerald-700">-{formatINR((finalizedBill.total * 1.1) - finalizedBill.total)}</span>
                      </div>
                      <div className="flex justify-between border-t border-stone-900 pt-2 text-stone-950 font-bold">
                        <span>Total Settled Price:</span>
                        <span className="font-mono text-sm">{formatINR(finalizedBill.total)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Signatures */}
                  <div className="grid grid-cols-2 gap-8 pt-6 border-t border-stone-100">
                    <div className="text-center space-y-1">
                      <div className="h-10 border-b border-stone-200 flex items-end justify-center">
                        <span className="font-serif italic text-stone-400 text-xs">Penelope Sterling</span>
                      </div>
                      <span className="block text-[8px] font-mono uppercase text-stone-400 tracking-wider">Atelier Director Signature</span>
                    </div>
                    <div className="text-center space-y-1">
                      <div className="h-10 border-b border-stone-200 flex items-end justify-center">
                        <span className="font-serif italic text-stone-400 text-xs">Master Gemologist</span>
                      </div>
                      <span className="block text-[8px] font-mono uppercase text-stone-400 tracking-wider">Maison Assayer Stamp</span>
                    </div>
                  </div>

                  {/* Bottom Controls */}
                  <div className="flex flex-wrap gap-3 pt-6 justify-center no-print">
                    <button
                      onClick={() => {
                        const originalTitle = document.title;
                        document.title = `Maison_Luxe_Invoice_${finalizedBill.id}`;
                        window.print();
                        document.title = originalTitle;
                      }}
                      className="px-6 py-2.5 bg-stone-900 hover:bg-stone-800 text-white font-mono text-[10px] uppercase tracking-wider rounded-lg flex items-center gap-1.5 cursor-pointer shadow-sm transition-all"
                    >
                      <Printer size={12} />
                      Download PDF / Print
                    </button>
                    <button
                      onClick={() => {
                        setFinalizedBill(null);
                        setRegisterCart([]);
                        setDiscountPercent(0);
                        setGuestName("");
                        setGuestEmail("");
                        setGuestMobile("");
                        setGuestAddress("");
                        setActivePOSOrderId(null);
                      }}
                      className="px-6 py-2.5 bg-white border border-stone-200 hover:border-stone-400 text-stone-700 font-mono text-[10px] uppercase tracking-wider rounded-lg cursor-pointer transition-all"
                    >
                      Draft Next Register Sale
                    </button>
                  </div>

                </div>
              </div>
            ) : (
              /* DRAFTING REGISTER / CHECKOUT WORKSPACE */
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* LEFT PANEL: QUICK CATALOG LISTINGS (Showroom Items Selector) */}
                <div className="lg:col-span-7 bg-white border border-stone-200 p-6 rounded-none shadow-xs space-y-4">
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                    <div>
                      <h4 className="font-serif text-base font-light text-stone-900 italic">Select Showroom Item</h4>
                      <p className="text-[10px] font-mono text-stone-400 uppercase tracking-widest">Active stock catalog</p>
                    </div>
                    <input
                      type="text"
                      placeholder="Search items by name / category..."
                      value={registerSearch}
                      onChange={(e) => setRegisterSearch(e.target.value)}
                      className="px-3 py-1.5 bg-stone-50 border border-stone-200 rounded-lg text-xs font-mono max-w-xs focus:outline-none focus:border-[#b89b72]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[550px] overflow-y-auto pr-1">
                    {products
                      .filter(p => p.name.toLowerCase().includes(registerSearch.toLowerCase()) || p.category.toLowerCase().includes(registerSearch.toLowerCase()))
                      .map((item) => {
                        const dynamicPrice = calculateProductPrice(item);
                        return (
                          <div 
                            key={item.id}
                            onClick={() => {
                              const existing = registerCart.find(c => c.item.id === item.id);
                              if (existing) {
                                setRegisterCart(registerCart.map(c => c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c));
                              } else {
                                setRegisterCart([...registerCart, { item, quantity: 1, engraving: "" }]);
                              }
                            }}
                            className="border border-stone-150 p-3 rounded-xl flex gap-3 hover:border-[#b89b72] hover:bg-stone-50/50 cursor-pointer transition-all group"
                          >
                            <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-md border border-stone-200" />
                            <div className="flex-1 min-w-0 space-y-0.5">
                              <span className="block text-[8px] font-mono text-[#b89b72] uppercase tracking-wider">{item.category}</span>
                              <h5 className="font-serif text-xs font-semibold text-stone-900 group-hover:text-[#b89b72] transition-colors truncate">{item.name}</h5>
                              <div className="flex justify-between items-center text-[10px] font-mono">
                                <span className="text-stone-600 font-bold">{formatINR(dynamicPrice)}</span>
                                <span className="text-stone-400">{item.specs.sku}</span>
                              </div>
                            </div>
                          </div>
                        );
                      })
                    }
                  </div>
                </div>

                {/* RIGHT PANEL: DRAFT INVOICE CART, PATRON SELECTOR & CASH PAYMENT GATEWAY */}
                <div className="lg:col-span-5 space-y-6">
                  
                  {/* Draft Register Cart */}
                  <div className="bg-white border border-stone-200 p-6 rounded-none shadow-xs space-y-4">
                    <h4 className="font-serif text-sm font-medium text-stone-900 border-b border-stone-100 pb-2 flex items-center justify-between">
                      <span className="flex items-center gap-1">
                        <ShoppingBag size={14} className="text-[#b89b72]" />
                        Active Register Cart
                      </span>
                      <span className="text-[10px] font-mono bg-stone-100 text-stone-600 px-2 py-0.5 rounded-full">
                        {registerCart.reduce((sum, c) => sum + c.quantity, 0)} Items
                      </span>
                    </h4>

                    {registerCart.length === 0 ? (
                      <div className="text-center py-12 text-stone-400 font-serif italic bg-stone-50 border border-dashed border-stone-150">
                        No showroom items drafted in active register. Click on items on the left catalog to add.
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="divide-y divide-stone-100 max-h-[220px] overflow-y-auto pr-1">
                          {registerCart.map((cartItem) => {
                            const price = calculateProductPrice(cartItem.item);
                            return (
                              <div key={cartItem.item.id} className="py-2.5 first:pt-0 space-y-2">
                                <div className="flex justify-between items-start gap-3">
                                  <div className="min-w-0 flex-1">
                                    <h5 className="font-serif text-xs font-semibold text-stone-900 truncate">{cartItem.item.name}</h5>
                                    <span className="block text-[9px] font-mono text-[#b89b72]">{formatINR(price)}</span>
                                  </div>
                                  <div className="flex items-center gap-1.5 no-print">
                                    <button
                                      onClick={() => {
                                        const qty = cartItem.quantity - 1;
                                        if (qty <= 0) {
                                          setRegisterCart(registerCart.filter(c => c.item.id !== cartItem.item.id));
                                        } else {
                                          setRegisterCart(registerCart.map(c => c.item.id === cartItem.item.id ? { ...c, quantity: qty } : c));
                                        }
                                      }}
                                      className="w-5 h-5 bg-stone-100 hover:bg-stone-200 rounded text-stone-600 flex items-center justify-center text-xs font-mono font-bold cursor-pointer"
                                    >
                                      -
                                    </button>
                                    <span className="font-mono text-xs w-6 text-center text-stone-800">{cartItem.quantity}</span>
                                    <button
                                      onClick={() => setRegisterCart(registerCart.map(c => c.item.id === cartItem.item.id ? { ...c, quantity: c.quantity + 1 } : c))}
                                      className="w-5 h-5 bg-stone-100 hover:bg-stone-200 rounded text-stone-600 flex items-center justify-center text-xs font-mono font-bold cursor-pointer"
                                    >
                                      +
                                    </button>
                                  </div>
                                </div>

                                {/* Engraving field */}
                                <div className="flex items-center gap-1 bg-stone-50 px-2 py-1 border border-stone-150 rounded">
                                  <span className="text-[8px] font-mono text-[#b89b72] uppercase tracking-wider">Engrave:</span>
                                  <input
                                    type="text"
                                    value={cartItem.engraving}
                                    onChange={(e) => {
                                      setRegisterCart(registerCart.map(c => c.item.id === cartItem.item.id ? { ...c, engraving: e.target.value } : c));
                                    }}
                                    placeholder="Click to type cursive custom inscription"
                                    className="bg-transparent border-none text-[10px] font-serif italic text-stone-700 focus:outline-none flex-1 placeholder-stone-400"
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {/* Patron (Customer) selector */}
                        <div className="space-y-3 pt-4 border-t border-stone-100 text-xs">
                          <div>
                            <label className="block text-[9px] font-mono uppercase tracking-widest text-stone-400 mb-1">
                              Associate Client / Patron
                            </label>
                            <select
                              value={selectedCustomerId}
                              onChange={(e) => setSelectedCustomerId(e.target.value)}
                              className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg text-xs font-serif"
                            >
                              <option value="guest">✕ In-Store Guest (Walk-in Client)</option>
                              {customerList.map((cust) => (
                                <option key={cust.id} value={cust.id}>
                                  👤 {cust.name} ({cust.email})
                                </option>
                              ))}
                            </select>
                          </div>

                          {/* Guest Form inputs if guest is chosen */}
                          {selectedCustomerId === "guest" && (
                            <div className="p-3 bg-stone-50 border border-stone-200 rounded-xl space-y-2.5 animate-fadeIn">
                              <span className="block text-[8px] font-mono text-[#b89b72] uppercase tracking-wider font-bold">
                                Quick walk-in Client Registry
                              </span>
                              <div className="grid grid-cols-2 gap-2">
                                <input
                                  type="text"
                                  placeholder="Full Name"
                                  value={guestName}
                                  onChange={(e) => setGuestName(e.target.value)}
                                  className="px-2.5 py-1.5 bg-white border border-stone-200 text-xs rounded"
                                />
                                <input
                                  type="text"
                                  placeholder="Mobile Phone"
                                  value={guestMobile}
                                  onChange={(e) => setGuestMobile(e.target.value)}
                                  className="px-2.5 py-1.5 bg-white border border-stone-200 text-xs rounded"
                                />
                              </div>
                              <input
                                type="email"
                                placeholder="Email Address"
                                value={guestEmail}
                                onChange={(e) => setGuestEmail(e.target.value)}
                                className="w-full px-2.5 py-1.5 bg-white border border-stone-200 text-xs rounded"
                              />
                              <input
                                type="text"
                                placeholder="Shipping/Billing Address (for certified courier)"
                                value={guestAddress}
                                onChange={(e) => setGuestAddress(e.target.value)}
                                className="w-full px-2.5 py-1.5 bg-white border border-stone-200 text-xs rounded"
                              />
                            </div>
                          )}

                          {/* Discount Incentive Controls */}
                          <div className="grid grid-cols-2 gap-3 pt-2">
                            <div>
                              <label className="block text-[9px] font-mono uppercase tracking-widest text-stone-400 mb-1">
                                Incentive Discount
                              </label>
                              <select
                                value={discountPercent}
                                onChange={(e) => setDiscountPercent(Number(e.target.value))}
                                className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg text-xs font-mono"
                              >
                                <option value={0}>0% Standard Rate</option>
                                <option value={5}>5% Gilded Friend</option>
                                <option value={10}>10% Festive Season</option>
                                <option value={15}>15% VIP Patron</option>
                                <option value={20}>20% Sovereign Tier</option>
                              </select>
                            </div>

                            <div>
                              <label className="block text-[9px] font-mono uppercase tracking-widest text-stone-400 mb-1">
                                Settlement Ledger
                              </label>
                              <select
                                value={registerPaymentMethod}
                                onChange={(e) => setRegisterPaymentMethod(e.target.value as any)}
                                className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg text-xs font-mono"
                              >
                                <option value="card">💳 Card Terminal swipe</option>
                                <option value="wire">🏛 Direct Bank Wire</option>
                                <option value="cod">💵 Cash Settlement</option>
                              </select>
                            </div>
                          </div>

                          {/* Settled Price details */}
                          <div className="bg-stone-50 p-4 border border-stone-200 rounded-xl space-y-2 mt-4">
                            <div className="flex justify-between text-stone-500">
                              <span>Subtotal:</span>
                              <span className="font-mono text-stone-800">
                                {formatINR(registerCart.reduce((sum, c) => sum + (calculateProductPrice(c.item) * c.quantity), 0))}
                              </span>
                            </div>
                            {discountPercent > 0 && (
                              <div className="flex justify-between text-emerald-700">
                                <span>Discount ({discountPercent}%):</span>
                                <span className="font-mono">
                                  -{formatINR(registerCart.reduce((sum, c) => sum + (calculateProductPrice(c.item) * c.quantity), 0) * (discountPercent / 100))}
                                </span>
                              </div>
                            )}
                            <div className="flex justify-between font-bold text-stone-900 border-t border-stone-200 pt-2 text-sm">
                              <span>Total Due:</span>
                              <span className="font-mono text-[#b89b72]">
                                {formatINR(registerCart.reduce((sum, c) => sum + (calculateProductPrice(c.item) * c.quantity), 0) * (1 - discountPercent / 100))}
                              </span>
                            </div>
                          </div>

                          {/* Process button */}
                          <button
                            type="button"
                            onClick={() => {
                              if (registerCart.length === 0) return;
                              
                              const calculatedSubtotal = registerCart.reduce((sum, c) => {
                                const price = calculateProductPrice(c.item);
                                return sum + (price * c.quantity);
                              }, 0);
                              
                              const discountAmount = calculatedSubtotal * (discountPercent / 100);
                              const calculatedTotal = calculatedSubtotal - discountAmount;
                              
                              // Select current customer values
                              const currentCustomer = selectedCustomerId === "guest" 
                                ? { id: "guest", name: guestName || "Showroom Walk-in Client", email: guestEmail || "showroom@luxury-walkin.com", mobile: guestMobile || "Unknown Phone", address: guestAddress || "Physical Showroom Walk-in Client" }
                                : customerList.find(c => c.id === selectedCustomerId) || { id: "guest", name: guestName || "Showroom Walk-in Client", email: guestEmail || "showroom@luxury-walkin.com", mobile: guestMobile || "Unknown Phone", address: guestAddress || "Physical Showroom Walk-in Client" };

                              const nextOrderId = `ORD-POS-${Math.floor(Math.random() * 900000 + 100000)}`;
                              const serialNum = `CERT-LUXE-${Math.floor(Math.random() * 9000000 + 1000000)}`;
                              setCertSerialNumber(serialNum);
                              
                              const orderIdToUse = activePOSOrderId || nextOrderId;
                              const orderStatusToUse = activePOSOrderId ? "Paid" : "Delivered";
                              
                              const orderData: Order = {
                                id: orderIdToUse,
                                userId: selectedCustomerId,
                                customerName: currentCustomer.name,
                                customerEmail: currentCustomer.email,
                                customerMobile: currentCustomer.mobile,
                                items: registerCart.map(c => ({
                                  id: c.item.id,
                                  name: c.item.name,
                                  price: calculateProductPrice(c.item),
                                  image: c.item.image,
                                  quantity: c.quantity,
                                  engraving: c.engraving || undefined
                                })),
                                total: calculatedTotal,
                                status: orderStatusToUse,
                                date: new Date().toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' }),
                                address: currentCustomer.address,
                                paymentMethod: registerPaymentMethod
                              };
                              
                              let updatedOrders;
                              if (activePOSOrderId) {
                                updatedOrders = orders.map(o => o.id === activePOSOrderId ? orderData : o);
                              } else {
                                updatedOrders = [orderData, ...orders];
                              }
                              setOrders(updatedOrders);
                              localStorage.setItem("maison_orders", JSON.stringify(updatedOrders));
                              
                              setFinalizedBill(orderData);

                              if (activePOSOrderId) {
                                // Sync updated status to database
                                fetch(`/api/orders/${activePOSOrderId}/status`, {
                                  method: "PUT",
                                  headers: { "Content-Type": "application/json" },
                                  body: JSON.stringify({ status: "Paid" })
                                }).catch((err) => console.error("Error updating order status:", err));
                              } else {
                                // Sync POS order to database
                                fetch("/api/orders", {
                                  method: "POST",
                                  headers: { "Content-Type": "application/json" },
                                  body: JSON.stringify(orderData)
                                }).catch((err) => console.error("Error creating POS order:", err));
                              }
                            }}
                            className="w-full py-3 bg-stone-900 hover:bg-[#b89b72] text-white hover:text-stone-950 font-mono text-[10px] uppercase tracking-widest font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
                          >
                            <CheckCircle size={14} />
                            Settle & Inscribe Certificate
                          </button>

                        </div>
                      </div>
                    )}
                  </div>
                  
                </div>

              </div>
            )}

          </div>
        )}

        {payingOrder && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-stone-900/65 backdrop-blur-md">
            <div className="relative w-full max-w-md bg-white border border-stone-200 shadow-2xl overflow-hidden rounded-2xl flex flex-col animate-in fade-in zoom-in duration-200">
              {/* Gold Header Accent */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-[#b89b72]" />

              {/* Close Button */}
              <button
                onClick={() => setPayingOrder(null)}
                className="absolute top-4 right-4 p-1.5 text-stone-400 hover:text-stone-900 bg-stone-50 hover:bg-stone-100 rounded-full cursor-pointer transition-colors"
              >
                <X size={16} />
              </button>

              <div className="p-6 text-stone-900">
                <div className="text-center mb-6">
                  <span className="text-[9px] font-mono text-[#b89b72] uppercase tracking-[0.25em] font-semibold block mb-1">
                    Sovereign Payment Terminal (Admin Mode)
                  </span>
                  <h3 className="font-serif text-xl font-light tracking-wide text-stone-950">
                    Bespoke Acquisition Settled
                  </h3>
                  <p className="text-[10px] font-serif italic text-stone-500 mt-1">
                    Complete and authorize secure transaction on behalf of patron.
                  </p>
                </div>

                {paymentSuccess ? (
                  <div className="text-center py-8 space-y-4">
                    <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto border border-emerald-200 animate-bounce">
                      <Check className="text-emerald-600" size={32} />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-serif text-base text-stone-900 font-medium">Payment Recorded</h4>
                      <p className="text-[11px] text-stone-500 font-sans max-w-xs mx-auto">
                        Transaction of <span className="font-bold text-stone-800">{formatINR(payingOrder.total)}</span> has been authenticated successfully. Secure metal vault certificate updated to "Paid".
                      </p>
                    </div>
                    <button
                      onClick={() => setPayingOrder(null)}
                      className="px-6 py-2 bg-stone-900 hover:bg-[#b89b72] hover:text-stone-950 text-white text-[10px] font-mono uppercase tracking-widest transition-colors rounded-xl cursor-pointer"
                    >
                      Return to Ledgers
                    </button>
                  </div>
                ) : (
                  <form onSubmit={(e) => {
                    e.preventDefault();
                    setIsPaying(true);

                    // Call the backend API to update status to "Paid"
                    fetch(`/api/orders/${payingOrder.id}/status`, {
                      method: "PUT",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ status: "Paid" })
                    })
                      .then(res => res.json())
                      .then((updatedOrder) => {
                        // Update in local state
                        setOrders(prev => prev.map(o => o.id === payingOrder.id ? { ...o, status: "Paid" } : o));
                        
                        // Update in localStorage
                        const savedOrders = localStorage.getItem("maison_orders") || "[]";
                        try {
                          const ordersList = JSON.parse(savedOrders) as Order[];
                          const index = ordersList.findIndex(o => o.id === payingOrder.id);
                          if (index !== -1) {
                            ordersList[index].status = "Paid";
                            localStorage.setItem("maison_orders", JSON.stringify(ordersList));
                          }
                        } catch (e) {
                          console.error(e);
                        }

                        setTimeout(() => {
                          setIsPaying(false);
                          setPaymentSuccess(true);
                        }, 1800);
                      })
                      .catch(err => {
                        console.error("Backend payment update failed, performing local state update:", err);
                        // Fallback
                        setTimeout(() => {
                          setIsPaying(false);
                          setPaymentSuccess(true);
                          setOrders(prev => prev.map(o => o.id === payingOrder.id ? { ...o, status: "Paid" } : o));
                        }, 1800);
                      });
                  }} className="space-y-4 text-left">
                    {/* Order summary info inside form */}
                    <div className="bg-stone-50 border border-stone-200 p-3.5 rounded-xl space-y-1 font-mono text-[10.5px]">
                      <div className="flex justify-between text-stone-500">
                        <span>Acquisition ID:</span>
                        <span className="font-bold text-stone-800">{payingOrder.id}</span>
                      </div>
                      <div className="flex justify-between text-stone-500">
                        <span>Patron Client:</span>
                        <span className="font-bold text-stone-800">{payingOrder.customerName}</span>
                      </div>
                      <div className="flex justify-between text-stone-500">
                        <span>Secure Premium Items:</span>
                        <span className="text-stone-800 font-medium">
                          {payingOrder.items.reduce((acc, i) => acc + i.quantity, 0)} Pcs
                        </span>
                      </div>
                      <div className="flex justify-between text-stone-500 pt-1.5 border-t border-dashed border-stone-200 mt-1.5 text-xs font-serif font-bold">
                        <span className="text-stone-900">Total Transaction Value:</span>
                        <span className="text-indigo-600">{formatINR(payingOrder.total)}</span>
                      </div>
                    </div>

                    {/* Card inputs */}
                    <div className="space-y-3 pt-2">
                      <div>
                        <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-wider mb-1">
                          Secure Card Number
                        </label>
                        <input
                          type="text"
                          required
                          value={paymentCardNumber}
                          onChange={(e) => {
                            // Format 16 digit spaces
                            const val = e.target.value.replace(/\s+/g, "").substring(0, 16);
                            const formatted = val.replace(/(\d{4})/g, "$1 ").trim();
                            setPaymentCardNumber(formatted);
                          }}
                          placeholder="4111 2222 3333 4444"
                          className="w-full px-4 py-2 bg-stone-50 border border-stone-200 focus:border-[#b89b72] text-xs font-mono outline-none transition-colors rounded-xl text-stone-800"
                        />
                      </div>

                      <div>
                        <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-wider mb-1">
                          Cardholder Name
                        </label>
                        <input
                          type="text"
                          required
                          value={paymentCardHolder}
                          onChange={(e) => setPaymentCardHolder(e.target.value)}
                          placeholder="Penelope Sterling"
                          className="w-full px-4 py-2 bg-stone-50 border border-stone-200 focus:border-[#b89b72] text-xs font-sans outline-none transition-colors rounded-xl text-stone-800"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-wider mb-1">
                            Expiry Date
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="MM/YY"
                            maxLength={5}
                            value={paymentCardExpiry}
                            onChange={(e) => {
                              let val = e.target.value.replace(/[^\d]/g, "");
                              if (val.length > 2) {
                                val = val.substring(0, 2) + "/" + val.substring(2, 4);
                              }
                              setPaymentCardExpiry(val);
                            }}
                            className="w-full px-4 py-2 bg-stone-50 border border-stone-200 focus:border-[#b89b72] text-xs font-mono outline-none transition-colors rounded-xl text-stone-800"
                          />
                        </div>

                        <div>
                          <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-wider mb-1">
                            CVV Code
                          </label>
                          <input
                            type="password"
                            required
                            maxLength={3}
                            placeholder="•••"
                            value={paymentCardCVV}
                            onChange={(e) => setPaymentCardCVV(e.target.value.replace(/[^\d]/g, ""))}
                            className="w-full px-4 py-2 bg-stone-50 border border-stone-200 focus:border-[#b89b72] text-xs font-mono tracking-widest outline-none transition-colors rounded-xl text-stone-800"
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isPaying}
                      className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-mono text-[10px] uppercase tracking-[0.15em] transition-all rounded-xl cursor-pointer font-bold flex items-center justify-center gap-2 mt-4 shadow-md disabled:bg-indigo-400"
                    >
                      {isPaying ? (
                        <span className="flex items-center gap-1.5 animate-pulse">
                          <span>Connecting Bank Vault...</span>
                        </span>
                      ) : (
                        <>
                          <CreditCard size={14} />
                          Authorize Payment & Sell: {formatINR(payingOrder.total)}
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
