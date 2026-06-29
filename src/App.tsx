/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import LuxuryHeader from "./components/LuxuryHeader";
import LuxuryFooter from "./components/Footer";
import ShowcaseGrid from "./components/ShowcaseGrid";
import RingSizer from "./components/RingSizer";
import VaultCurator from "./components/VaultCurator";
import { JewelryItem, CommodityRates, UserAccount } from "./types";
import { SHOWCASE_ITEMS } from "./data";
import { formatINR } from "./utils";
import { ShoppingBag, Heart, X, Sparkles, CheckCircle2, Lock, Key, ShieldCheck } from "lucide-react";

// Bespoke LuxeJewel Modules
import PhotoGallery from "./components/PhotoGallery";
import VideoGallery from "./components/VideoGallery";
import FeedbackReviews from "./components/FeedbackReviews";
import ContactModule from "./components/ContactModule";
import UserPortal from "./components/UserPortal";
import AdminPortal from "./components/AdminPortal";
import LatestCollection from "./components/LatestCollection";
import FestiveCollection from "./components/FestiveCollection";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("showroom");
  const [products, setProducts] = useState<JewelryItem[]>(SHOWCASE_ITEMS);
  const [cart, setCart] = useState<{ item: JewelryItem; quantity: number; engraving?: string }[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);

  // Commodity Rates state
  const [commodityRates, setCommodityRates] = useState<CommodityRates>({
    gold: 7500,       // INR per gram
    silver: 92.5,     // INR per gram
    platinum: 2850,   // INR per gram
    diamond: 292000,  // INR per carat
    emerald: 150000,  // INR per carat
    sapphire: 125000, // INR per carat
    ruby: 183700,     // INR per carat
  });

  // Dynamic price calculation
  const calculateProductPrice = (product: JewelryItem): number => {
    if (product.useDynamicPricing === false) {
      return product.price;
    }

    const metalGrams = product.metalGrams ?? (
      product.category === "ring" ? 6
      : product.category === "necklace" ? 24
      : product.category === "earring" ? 8
      : 18
    );

    let metalType: "gold" | "silver" | "platinum" | "none" = "gold";
    const mStr = (product.metalType || product.metal || "").toLowerCase();
    if (mStr.includes("platinum")) {
      metalType = "platinum";
    } else if (mStr.includes("silver")) {
      metalType = "silver";
    } else if (mStr.includes("none")) {
      metalType = "none";
    }

    const gemCarats = product.gemCarats ?? product.carats ?? 0;
    
    let gemType: "diamond" | "emerald" | "sapphire" | "ruby" | "none" = "diamond";
    const gStr = (product.gemType || product.gemstone || "").toLowerCase();
    if (gStr.includes("emerald")) {
      gemType = "emerald";
    } else if (gStr.includes("sapphire")) {
      gemType = "sapphire";
    } else if (gStr.includes("ruby")) {
      gemType = "ruby";
    } else if (gStr.includes("none")) {
      gemType = "none";
    }

    const makingCharges = product.makingCharges ?? (
      product.category === "ring" ? 250
      : product.category === "necklace" ? 600
      : product.category === "earring" ? 350
      : 450
    );

    const metalRate = metalType === "none" ? 0 : (commodityRates[metalType] ?? 0);
    const gemRate = gemType === "none" ? 0 : (commodityRates[gemType] ?? 0);

    const calculatedPrice = (metalRate * metalGrams) + (gemRate * gemCarats) + makingCharges;
    return Math.round(calculatedPrice);
  };

  const productsWithDynamicPrices = products.map((p) => ({
    ...p,
    price: calculateProductPrice(p),
  }));

  const cartWithDynamicPrices = cart.map((c) => ({
    ...c,
    item: {
      ...c.item,
      price: calculateProductPrice(c.item),
    }
  }));

  // Product operations
  const handleAddProduct = (newProduct: JewelryItem) => {
    setProducts((prev) => [newProduct, ...prev]);
    fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newProduct),
    }).catch((err) => console.error("Error creating product:", err));
  };

  const handleUpdateProduct = (updatedProduct: JewelryItem) => {
    setProducts((prev) => prev.map((p) => p.id === updatedProduct.id ? updatedProduct : p));
    fetch(`/api/products/${updatedProduct.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedProduct),
    }).catch((err) => console.error("Error updating product:", err));
  };

  const handleDeleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setFavorites((prev) => prev.filter((favId) => favId !== id));
    setCart((prev) => prev.filter((c) => c.item.id !== id));
    fetch(`/api/products/${id}`, {
      method: "DELETE",
    }).catch((err) => console.error("Error deleting product:", err));
  };
  
  // Drawer Toggles
  const [showCart, setShowCart] = useState<boolean>(false);
  const [showFavorites, setShowFavorites] = useState<boolean>(false);

  // Client Dynamic Pages Toggles (saved to localStorage)
  const [latestCollectionVisible, setLatestCollectionVisible] = useState<boolean>(() => {
    try {
      return localStorage.getItem("maison_latest_visible") === "true";
    } catch {
      return false;
    }
  });

  const [festiveCollectionVisible, setFestiveCollectionVisible] = useState<boolean>(() => {
    try {
      return localStorage.getItem("maison_festive_visible") === "true";
    } catch {
      return false;
    }
  });

  const handleToggleLatest = (val: boolean) => {
    setLatestCollectionVisible(val);
    try {
      localStorage.setItem("maison_latest_visible", String(val));
    } catch {}
  };

  const handleToggleFestive = (val: boolean) => {
    setFestiveCollectionVisible(val);
    try {
      localStorage.setItem("maison_festive_visible", String(val));
    } catch {}
  };

  // Dedicated routing state to split consumer showroom and curator workspace completely
  const [route, setRoute] = useState<"user" | "admin">("user");

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === "#admin" || hash === "#admin-portal" || hash === "#director" || hash === "#curator") {
        setRoute("admin");
      } else {
        setRoute("user");
      }
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Fetch products and commodity rates from full-stack JSON database on load
  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (data && Array.isArray(data) && data.length > 0) {
          setProducts(data);
        }
      })
      .catch((err) => console.error("Error fetching products from database:", err));

    fetch("/api/rates/live")
      .then((res) => res.json())
      .then((data) => {
        if (data && typeof data === "object") {
          setCommodityRates(data);
        }
      })
      .catch((err) => {
        console.error("Error fetching live commodity rates, falling back to cached:", err);
        fetch("/api/rates")
          .then((res) => res.json())
          .then((data) => {
            if (data && typeof data === "object") {
              setCommodityRates(data);
            }
          });
      });
  }, []);

  // Automatically sync commodity rates changes to full-stack database
  useEffect(() => {
    fetch("/api/rates", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(commodityRates),
    }).catch((err) => console.error("Error saving commodity rates:", err));
  }, [commodityRates]);

  // Administrator Role Management (Persisted in localStorage)
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    try {
      return localStorage.getItem("luxejwel_isAdmin") === "true";
    } catch {
      return false;
    }
  });

  const handleSetAdmin = (adminVal: boolean) => {
    setIsAdmin(adminVal);
    try {
      localStorage.setItem("luxejwel_isAdmin", String(adminVal));
    } catch (e) {}
  };

  // User session state
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => {
    try {
      const saved = localStorage.getItem("maison_current_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const handleLoginUser = (user: UserAccount) => {
    setCurrentUser(user);
    try {
      localStorage.setItem("maison_current_user", JSON.stringify(user));
    } catch (e) {}
  };

  const handleLogoutUser = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem("maison_current_user");
    } catch (e) {}
  };

  const [authPasscode, setAuthPasscode] = useState<string>("");
  const [authError, setAuthError] = useState<string>("");
  const [authSuccess, setAuthSuccess] = useState<string>("");

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authPasscode === "1928" || authPasscode.toLowerCase() === "admin" || authPasscode === "1234") {
      setAuthSuccess("Maison Director access key authenticated successfully!");
      setAuthError("");
      setTimeout(() => {
        handleSetAdmin(true);
        setAuthPasscode("");
        setAuthSuccess("");
      }, 1000);
    } else {
      setAuthError("Invalid private signature key. Access denied by Maison Securities.");
      setAuthSuccess("");
    }
  };
  
  // Checkout certificate simulation
  const [checkoutComplete, setCheckoutComplete] = useState<boolean>(false);
  const [checkoutInvoiceId, setCheckoutInvoiceId] = useState<string>("");

  // Cart operations
  const handleAddToCart = (item: JewelryItem, engraving?: string) => {
    setCart((prevCart) => {
      const existing = prevCart.find((c) => c.item.id === item.id && c.engraving === engraving);
      if (existing) {
        return prevCart.map((c) => 
          c.item.id === item.id && c.engraving === engraving 
            ? { ...c, quantity: c.quantity + 1 } 
            : c
        );
      }
      return [...prevCart, { item, quantity: 1, engraving }];
    });
    setShowCart(true);
  };

  const handleRemoveFromCart = (itemId: string, engraving?: string) => {
    setCart((prevCart) => prevCart.filter((c) => !(c.item.id === itemId && c.engraving === engraving)));
  };

  const handleAddToFavorites = (item: JewelryItem) => {
    setFavorites((prevFavs) => {
      if (prevFavs.includes(item.id)) {
        return prevFavs.filter((id) => id !== item.id);
      }
      return [...prevFavs, item.id];
    });
  };

  // Calculate cart total
  const cartTotal = cartWithDynamicPrices.reduce((sum, c) => sum + c.item.price * c.quantity, 0);

  const handleCheckout = () => {
    const invId = `INV-${Date.now().toString().substring(5)}`;
    setCheckoutInvoiceId(invId);
    setCheckoutComplete(true);

    // Sync order details to persistent full-stack database
    const orderData = {
      id: invId,
      userId: currentUser?.id || "user-guest",
      customerName: currentUser?.name || "Anonymous Patron",
      customerEmail: currentUser?.email || "patron@luxury.com",
      customerMobile: currentUser?.mobile || "+1 (555) Luxe-1928",
      items: cartWithDynamicPrices.map((c) => ({
        id: c.item.id,
        name: c.item.name,
        price: c.item.price,
        image: c.item.image,
        quantity: c.quantity,
        engraving: c.engraving || undefined,
      })),
      total: cartTotal,
      address: currentUser?.address || "Atelier Showroom Collection",
      paymentMethod: "wire",
      status: "Pending",
      date: new Date().toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' })
    };

    fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderData),
    }).catch((err) => console.error("Error creating database order:", err));
  };

  const handleCloseCheckoutModal = () => {
    setCheckoutComplete(false);
    setCart([]);
    setShowCart(false);
  };

  if (route === "admin") {
    return (
      <AdminPortal
        products={products}
        onAddProduct={handleAddProduct}
        onUpdateProduct={handleUpdateProduct}
        onDeleteProduct={handleDeleteProduct}
        commodityRates={commodityRates}
        setCommodityRates={setCommodityRates}
        calculateProductPrice={calculateProductPrice}
        latestCollectionVisible={latestCollectionVisible}
        onToggleLatest={handleToggleLatest}
        festiveCollectionVisible={festiveCollectionVisible}
        onToggleFestive={handleToggleFestive}
      />
    );
  }

  return (
    <div className="bg-[#FCFBF9] text-stone-900 min-h-screen font-sans antialiased selection:bg-[#b89b72]/25 selection:text-stone-900 flex flex-col justify-between">
      
      {/* Premium Header */}
      <LuxuryHeader 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
        }} 
        cartCount={cartWithDynamicPrices.reduce((sum, c) => sum + c.quantity, 0)}
        openCart={() => setShowCart(true)}
        favoritesCount={favorites.length}
        openFavorites={() => setShowFavorites(true)}
        latestCollectionVisible={latestCollectionVisible}
        festiveCollectionVisible={festiveCollectionVisible}
      />

      {/* Showroom Hero Splash (Only displays on showroom landing) */}
      {activeTab === "showroom" && (
        <div className="relative overflow-hidden bg-[#FAF9F6] border-b border-stone-200 py-24 sm:py-32 sophisticated-grid-bg">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-t from-[#FAF9F6] via-white/45 to-[#FAF9F6]" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex justify-center items-center gap-2 mb-4">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#b89b72] font-semibold">Haute Joaillerie Private Vault</span>
              </div>

              <h1 className="font-serif text-5xl sm:text-7xl tracking-wide font-light text-stone-900 leading-[1.1] italic max-w-4xl mx-auto">
                L’Ombre du Silence <br />
                <span className="text-stone-500 text-4xl sm:text-5xl font-light not-italic block mt-4 tracking-[0.1em] uppercase">
                  Maison Showroom Legacy
                </span>
              </h1>
              
              <p className="mt-6 text-sm text-stone-600 leading-relaxed font-light font-serif italic max-w-xl mx-auto">
                A masterful exploration of pure refinement and luxurious light. Discover hand-selected ethical diamonds and precious gemstones, or calibrate your ring size with our physical-object-based Size Guider.
              </p>

              {/* Core shortcuts call-to-actions */}
              <div className="mt-10 flex flex-wrap justify-center gap-6">
                <button
                  onClick={() => {
                    const el = document.getElementById("private-showroom-anchor");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="px-8 py-4 border border-stone-900 text-[11px] uppercase tracking-[0.25em] bg-stone-900 text-white hover:bg-transparent hover:text-stone-900 transition-all duration-300 flex items-center justify-center space-x-3 cursor-pointer shadow-xs"
                  id="hero-explore-btn"
                >
                  <span>Explore Showcase</span>
                  <span>↓</span>
                </button>
                <button
                  onClick={() => setActiveTab("sizer")}
                  className="px-8 py-4 border border-stone-200 hover:border-stone-400 text-[11px] uppercase tracking-[0.25em] bg-white text-stone-700 transition-all duration-300 cursor-pointer shadow-xs"
                  id="hero-sizer-btn"
                >
                  Size Guider
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      )}

      {/* Main Content Area with elegant fade transition */}
      <main className="flex-1 bg-[#FCFBF9]">
        <div id="private-showroom-anchor" className="absolute -mt-20" />
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
          >
            {activeTab === "showroom" && (
              <ShowcaseGrid 
                products={productsWithDynamicPrices}
                onAddToCart={handleAddToCart}
                onAddToFavorites={handleAddToFavorites}
                favorites={favorites}
              />
            )}

            {activeTab === "latest" && (
              <LatestCollection
                products={productsWithDynamicPrices}
                onAddToCart={handleAddToCart}
                onAddToFavorites={handleAddToFavorites}
                favorites={favorites}
              />
            )}

            {activeTab === "festive" && (
              <FestiveCollection
                products={productsWithDynamicPrices}
                onAddToCart={handleAddToCart}
                onAddToFavorites={handleAddToFavorites}
                favorites={favorites}
              />
            )}

            {activeTab === "albums" && (
              <PhotoGallery 
                onAddToCart={handleAddToCart}
                onAddToFavorites={handleAddToFavorites}
                favorites={favorites}
              />
            )}

            {activeTab === "films" && <VideoGallery />}

            {activeTab === "sizer" && <RingSizer />}

            {activeTab === "reviews" && <FeedbackReviews currentUser={currentUser} />}

            {activeTab === "contact" && <ContactModule />}

            {activeTab === "account" && (
              <UserPortal
                currentUser={currentUser}
                onLogin={handleLoginUser}
                onLogout={handleLogoutUser}
                favorites={favorites}
                products={productsWithDynamicPrices}
                cart={cartWithDynamicPrices}
                onClearCart={() => setCart([])}
                onOpenShowroom={() => setActiveTab("showroom")}
              />
            )}

            {activeTab === "curator" && (
              <VaultCurator 
                products={products}
                onAddProduct={handleAddProduct}
                onUpdateProduct={handleUpdateProduct}
                onDeleteProduct={handleDeleteProduct}
                commodityRates={commodityRates}
                setCommodityRates={setCommodityRates}
                calculateProductPrice={calculateProductPrice}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Premium Footer */}
      <LuxuryFooter />

      {/* LUXURY CART DRAWER OVERLAY */}
      <AnimatePresence>
        {showCart && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCart(false)}
              className="absolute inset-0 bg-stone-900/40 backdrop-blur-xs cursor-pointer"
            />

            <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
              <motion.div 
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "tween", duration: 0.4 }}
                className="w-screen max-w-md bg-white border-l border-stone-200 shadow-2xl flex flex-col justify-between"
                id="luxury-cart-drawer"
              >
                
                {/* Drawer Header */}
                <div className="p-6 border-b border-stone-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="text-[#b89b72] w-4 h-4" />
                    <h3 className="font-serif text-sm tracking-widest uppercase text-stone-900 font-semibold">Your Acquisition Portfolio</h3>
                  </div>
                  <button 
                    onClick={() => setShowCart(false)}
                    className="p-1 text-stone-400 hover:text-stone-900 cursor-pointer transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Cart Items list */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {cart.length > 0 ? (
                    cart.map((c, idx) => (
                      <div 
                        key={idx}
                        className="flex gap-4 p-3.5 bg-stone-50 border border-stone-150 rounded-xl justify-between items-start"
                      >
                        <div className="flex gap-3">
                          <img
                            src={c.item.image}
                            alt={c.item.name}
                            className="w-12 h-12 object-cover rounded-lg border border-stone-200"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <h4 className="font-serif text-xs text-stone-900 font-medium">{c.item.name}</h4>
                            <p className="text-[10px] text-stone-500 mt-0.5">Quantity: {c.quantity}</p>
                            {c.engraving && (
                              <p className="text-[9px] font-mono text-[#b89b72] mt-1 italic font-medium">
                                Inscribed: "{c.engraving}"
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="text-right flex flex-col justify-between h-full items-end">
                          <span className="font-mono text-xs text-[#b89b72] font-semibold">{formatINR(c.item.price * c.quantity)}</span>
                          <button
                            onClick={() => handleRemoveFromCart(c.item.id, c.engraving)}
                            className="text-[9px] uppercase font-mono text-stone-400 hover:text-red-500 mt-3 cursor-pointer transition-colors"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-24 text-stone-400 font-serif">
                      <span className="text-3xl block mb-4 text-[#b89b72]">✧</span>
                      <p className="text-sm text-stone-600">Your portfolio is currently empty</p>
                      <p className="text-[10px] font-sans text-stone-400 mt-2 max-w-xs mx-auto">Explore our private showroom catalog to acquire masterpiece creations.</p>
                    </div>
                  )}
                </div>

                {/* Drawer Footer and total cost */}
                {cart.length > 0 && (
                  <div className="p-6 border-t border-stone-150 bg-stone-50 space-y-4">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-stone-500 uppercase">Portfolio Value</span>
                      <span className="font-serif text-lg text-[#b89b72] font-medium tracking-wider">{formatINR(cartTotal)}</span>
                    </div>

                    <p className="text-[9px] text-stone-500 leading-normal">
                      Includes complimentary armored shipping, custom laser engraving services, premium velvet chest gift boxes, and certified authenticity reports.
                    </p>

                    <button
                      onClick={handleCheckout}
                      className="w-full py-3 bg-stone-900 hover:bg-[#b89b72] text-white font-serif text-xs tracking-widest uppercase font-bold rounded-xl shadow-md transition-colors cursor-pointer"
                      id="drawer-checkout-btn"
                    >
                      Acquire Portfolio Portfolio
                    </button>
                  </div>
                )}

              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* WISHLIST FAVORITES DRAWER OVERLAY */}
      <AnimatePresence>
        {showFavorites && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFavorites(false)}
              className="absolute inset-0 bg-stone-900/40 backdrop-blur-xs cursor-pointer"
            />

            <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
              <motion.div 
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "tween", duration: 0.4 }}
                className="w-screen max-w-md bg-white border-l border-stone-200 shadow-2xl flex flex-col justify-between"
                id="wishlist-drawer"
              >
                
                {/* Drawer Header */}
                <div className="p-6 border-b border-stone-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Heart className="text-[#b89b72] w-4 h-4 fill-[#b89b72]" />
                    <h3 className="font-serif text-sm tracking-widest uppercase text-stone-900 font-semibold">Your Coveted Wishes</h3>
                  </div>
                  <button 
                    onClick={() => setShowFavorites(false)}
                    className="p-1 text-stone-400 hover:text-stone-900 cursor-pointer transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Wishlist Items list */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {favorites.length > 0 ? (
                    productsWithDynamicPrices.filter((item) => favorites.includes(item.id)).map((item) => (
                      <div 
                        key={item.id}
                        className="flex gap-4 p-3.5 bg-stone-50 border border-stone-150 rounded-xl justify-between items-start"
                      >
                        <div className="flex gap-3">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-12 h-12 object-cover rounded-lg border border-stone-200"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <h4 className="font-serif text-xs text-stone-900 font-medium">{item.name}</h4>
                            <p className="text-[10px] text-[#b89b72] font-mono mt-0.5 font-semibold">{formatINR(item.price)}</p>
                          </div>
                        </div>

                        <div className="flex flex-col gap-2">
                          <button
                            onClick={() => {
                              handleAddToCart(item);
                              setFavorites((prev) => prev.filter((id) => id !== item.id));
                            }}
                            className="p-1.5 bg-stone-900 text-white hover:bg-[#b89b72] rounded-lg text-[10px] cursor-pointer transition-colors"
                            title="Acquire Creation"
                          >
                            <ShoppingBag size={11} />
                          </button>
                          <button
                            onClick={() => handleAddToFavorites(item)}
                            className="text-[9px] uppercase font-mono text-stone-400 hover:text-red-500 cursor-pointer transition-colors"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-24 text-stone-400 font-serif">
                      <span className="text-3xl block mb-4 text-[#b89b72]">✧</span>
                      <p className="text-sm text-stone-600">No coveted wishes listed</p>
                      <p className="text-[10px] font-sans text-stone-400 mt-2 max-w-xs mx-auto">Explore the Showroom and tap the heart icon to save creations in your personal wishes list.</p>
                    </div>
                  )}
                </div>

                <div className="p-6 border-t border-stone-150 bg-stone-50">
                  <button
                    onClick={() => setShowFavorites(false)}
                    className="w-full py-3 bg-white border border-stone-200 hover:border-stone-400 text-stone-700 font-serif text-xs tracking-widest uppercase rounded-xl transition-all cursor-pointer shadow-xs"
                  >
                    Continue Exploring Showroom
                  </button>
                </div>

              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* CHECKOUT VALUATION INVOICE MODAL POPUP */}
      {checkoutComplete && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-stone-900/40 backdrop-blur-md">
          <div 
            className="relative w-full max-w-2xl bg-[#FCFBF9] text-stone-900 p-8 sm:p-12 rounded-2xl shadow-2xl border border-stone-200 flex flex-col items-center"
            id="checkout-invoice-modal"
          >
            
            {/* Stamp Seal */}
            <div className="w-16 h-16 rounded-full border border-dashed border-[#b89b72] flex items-center justify-center text-[#b89b72] bg-[#FAF9F6] mb-6 shadow-xs">
              <CheckCircle2 size={32} className="text-[#b89b72]" />
            </div>

            <h3 className="font-serif text-xs uppercase tracking-[0.4em] text-[#b89b72] mb-2 font-semibold">LUXEJWEL Fine Houses</h3>
            <h4 className="font-serif text-2xl tracking-wide font-light text-stone-800 uppercase mb-6">Maison Acquisition Receipt</h4>
            
            {/* Main invoice sheet */}
            <div className="w-full border border-stone-200 p-6 sm:p-8 rounded-xl bg-white space-y-4 text-xs font-sans text-stone-700">
              <div className="flex justify-between border-b border-stone-100 pb-2 text-[10px] text-stone-400 font-mono">
                <span>Receipt Ref: {checkoutInvoiceId}</span>
                <span>Date: {new Date().toLocaleDateString()}</span>
              </div>

              {/* Items listing inside sheet */}
              <div className="space-y-3 pt-2">
                {cartWithDynamicPrices.map((c, index) => (
                  <div key={index} className="flex justify-between items-start text-xs border-b border-stone-100 pb-2.5">
                    <div>
                      <span className="font-semibold text-stone-800">{c.item.name}</span>
                      <span className="text-[10px] text-stone-400 block mt-0.5">
                        {c.item.metal} · {c.item.carats}ct Gem Grade · Qty {c.quantity}
                      </span>
                      {c.engraving && (
                        <span className="text-[9px] font-mono text-[#b89b72] block mt-1 italic font-medium">
                          Inscription: "{c.engraving}"
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-stone-800 font-semibold">{formatINR(c.item.price * c.quantity)}</span>
                  </div>
                ))}
              </div>

              {/* Total calculations inside invoice sheet */}
              <div className="space-y-1.5 pt-4 text-xs font-sans">
                <div className="flex justify-between text-stone-400">
                  <span>Subtotal acquisition</span>
                  <span className="font-semibold text-stone-700">{formatINR(cartTotal)}</span>
                </div>
                <div className="flex justify-between text-stone-400">
                  <span>Armored Insured Shipping</span>
                  <span className="text-emerald-600 font-medium font-mono uppercase text-[9px]">Complimentary</span>
                </div>
                <div className="flex justify-between text-stone-400">
                  <span>Laser Inscription & Gift Box</span>
                  <span className="text-emerald-600 font-medium font-mono uppercase text-[9px]">Complimentary</span>
                </div>
                <div className="flex justify-between text-[#b89b72] font-semibold">
                  <span>Maison Sales Tax (Fine Class)</span>
                  <span className="font-mono">₹0 (Maison Covered)</span>
                </div>
                
                <div className="flex justify-between pt-4 border-t border-stone-200 text-sm font-serif text-stone-900 font-semibold">
                  <span className="uppercase text-stone-800 font-semibold">Net Valuation Certified</span>
                  <span className="font-mono text-[#b89b72] font-semibold">{formatINR(cartTotal)}</span>
                </div>
              </div>

              {/* Bank Transfer Wire instructions or secure card submission notification */}
              <div className="pt-4 border-t border-stone-100 text-[10px] text-stone-400 leading-relaxed font-sans text-center">
                <p>
                  To complete acquisition, please authorize secure transfer matching the certified net value. Our private courier will contact you within 2 hours to coordinate hand delivery coordinates.
                </p>
                <p className="text-[#b89b72] font-semibold mt-2 font-serif text-[9px] uppercase tracking-wider">
                  LUXEJWEL SECURITIES — REGISTERED LONDON / NEW YORK / PARIS
                </p>
              </div>
            </div>

            <button
              onClick={handleCloseCheckoutModal}
              className="mt-8 px-8 py-3 bg-stone-900 hover:bg-[#b89b72] text-white font-serif text-xs tracking-widest uppercase rounded-xl shadow-lg transition-colors cursor-pointer"
              id="checkout-ok-btn"
            >
              Acknowledge Portfolio Acquisition
            </button>

          </div>
        </div>
      )}

    </div>
  );
}
