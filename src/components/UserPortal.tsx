import React, { useState, useEffect } from "react";
import { UserAccount, Order, JewelryItem, Coupon } from "../types";
import { formatINR } from "../utils";
import { 
  User, 
  Lock, 
  Mail, 
  Phone, 
  MapPin, 
  ShoppingBag, 
  Heart, 
  CheckCircle, 
  TrendingUp, 
  LogOut, 
  Gift,
  Key,
  ShieldCheck,
  ClipboardList,
  CreditCard,
  Check,
  X
} from "lucide-react";

interface UserPortalProps {
  currentUser: UserAccount | null;
  onLogin: (user: UserAccount) => void;
  onLogout: () => void;
  favorites: string[];
  products: JewelryItem[];
  cart: { item: JewelryItem; quantity: number; engraving?: string }[];
  onClearCart: () => void;
  onOpenShowroom: () => void;
}

export const APPLICABLE_COUPONS: Coupon[] = [
  { code: "DIWALI20", discountPercentage: 20, description: "Festival lights discount - 20% Off" },
  { code: "WEDDING10", discountPercentage: 10, description: "Exclusive bridal offering - 10% Off" },
  { code: "GOLDENFREE", discountPercentage: 5, description: "Welcome to the Maison - 5% Off" }
];

export default function UserPortal({
  currentUser,
  onLogin,
  onLogout,
  favorites,
  products,
  cart,
  onClearCart,
  onOpenShowroom
}: UserPortalProps) {
  // Toggle Auth Modes: 'login', 'register'
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  
  // Registration States
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  
  // Login States
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  
  // Feedback States
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  
  // Order Placement form
  const [checkoutAddress, setCheckoutAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "wire" | "cod">("card");
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState("");
  const [isOrdering, setIsOrdering] = useState(false);

  // Load orders
  const [orders, setOrders] = useState<Order[]>([]);

  // Payment Form States
  const [payingOrder, setPayingOrder] = useState<Order | null>(null);
  const [paymentCardNumber, setPaymentCardNumber] = useState("");
  const [paymentCardHolder, setPaymentCardHolder] = useState("");
  const [paymentCardExpiry, setPaymentCardExpiry] = useState("");
  const [paymentCardCVV, setPaymentCardCVV] = useState("");
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [isPaying, setIsPaying] = useState(false);

  const fetchUserOrders = () => {
    if (!currentUser) {
      setOrders([]);
      return;
    }
    fetch("/api/orders")
      .then(res => res.json())
      .then((data: Order[]) => {
        if (Array.isArray(data)) {
          const userOrders = data.filter(o => o.userId === currentUser.id || o.customerEmail.toLowerCase() === currentUser.email.toLowerCase());
          setOrders(userOrders);
          localStorage.setItem("maison_orders", JSON.stringify(data));
        }
      })
      .catch(err => {
        console.error("Error fetching orders from backend, falling back to localStorage:", err);
        const savedOrders = localStorage.getItem("maison_orders");
        if (savedOrders) {
          try {
            const parsed = JSON.parse(savedOrders) as Order[];
            setOrders(parsed.filter(o => o.userId === currentUser.id));
          } catch (e) {
            console.error(e);
          }
        }
      });
  };

  useEffect(() => {
    fetchUserOrders();
  }, [currentUser]);

  // Handle Register
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !mobile || !address || !password) {
      setErrorMsg("All information fields are required.");
      return;
    }

    const savedUsers = localStorage.getItem("maison_users") || "[]";
    const usersList = JSON.parse(savedUsers) as UserAccount[];
    
    // Check if email exists
    if (usersList.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      setErrorMsg("This email is already registered with our Maison.");
      return;
    }

    const newUser: UserAccount = {
      id: `usr-${Date.now()}`,
      name,
      email,
      mobile,
      address,
      password,
      createdAt: new Date().toLocaleDateString()
    };

    usersList.push(newUser);
    localStorage.setItem("maison_users", JSON.stringify(usersList));

    setSuccessMsg("Registration complete! Welcome to LuxeJewel.");
    setErrorMsg("");
    
    // Auto-login
    setTimeout(() => {
      onLogin(newUser);
      setSuccessMsg("");
      resetAuthFields();
    }, 1200);
  };

  // Handle Login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) {
      setErrorMsg("Please enter both email and secure passcode.");
      return;
    }

    // Default users or registered users
    const savedUsers = localStorage.getItem("maison_users") || "[]";
    const usersList = JSON.parse(savedUsers) as UserAccount[];

    // Include a default client user if empty
    if (usersList.length === 0) {
      const defaultUser: UserAccount = {
        id: "usr-default",
        name: "Lady Penelope Sterling",
        email: "client@luxury.com",
        mobile: "+1 (555) 234-8901",
        address: "742 Kensington High St, London, W8 4SG",
        password: "password",
        createdAt: "2026-01-01"
      };
      usersList.push(defaultUser);
      localStorage.setItem("maison_users", JSON.stringify(usersList));
    }

    const matched = usersList.find(
      u => u.email.toLowerCase() === loginEmail.toLowerCase() && u.password === loginPassword
    );

    if (matched) {
      setSuccessMsg("Welcome back, esteemed customer.");
      setErrorMsg("");
      setTimeout(() => {
        onLogin(matched);
        setSuccessMsg("");
        resetAuthFields();
      }, 1000);
    } else {
      setErrorMsg("Invalid credentials. Please verify security passcode.");
    }
  };

  const resetAuthFields = () => {
    setName("");
    setEmail("");
    setMobile("");
    setAddress("");
    setPassword("");
    setLoginEmail("");
    setLoginPassword("");
  };

  // Apply Coupon
  const handleApplyCoupon = () => {
    const matched = APPLICABLE_COUPONS.find(c => c.code.toUpperCase() === couponInput.trim().toUpperCase());
    if (matched) {
      setAppliedCoupon(matched);
      setCouponError("");
    } else {
      setCouponError("Invalid or expired Coupon Code.");
      setAppliedCoupon(null);
    }
  };

  // Place Order
  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    if (cart.length === 0) {
      setErrorMsg("Your client collection is empty.");
      return;
    }

    const deliveryAddr = checkoutAddress || currentUser.address;
    if (!deliveryAddr) {
      setErrorMsg("A delivery address is required.");
      return;
    }

    setIsOrdering(true);

    const subtotal = cart.reduce((acc, c) => acc + (c.item.price * c.quantity), 0);
    const discount = appliedCoupon ? (subtotal * appliedCoupon.discountPercentage / 100) : 0;
    const totalWithDiscount = subtotal - discount;

    const newOrder: Order = {
      id: `ORD-${Math.floor(Math.random() * 90000 + 10000)}`,
      userId: currentUser.id,
      customerName: currentUser.name,
      customerEmail: currentUser.email,
      customerMobile: currentUser.mobile,
      items: cart.map(c => ({
        id: c.item.id,
        name: c.item.name,
        price: c.item.price,
        image: c.item.image,
        quantity: c.quantity,
        engraving: c.engraving
      })),
      total: totalWithDiscount,
      address: deliveryAddr,
      paymentMethod,
      status: "Pending",
      date: new Date().toLocaleDateString()
    };

    // Save order to backend and localStorage
    fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newOrder),
    })
      .then(res => res.json())
      .then((savedBackendOrder) => {
        const savedOrders = localStorage.getItem("maison_orders") || "[]";
        const ordersList = JSON.parse(savedOrders) as Order[];
        ordersList.push(savedBackendOrder || newOrder);
        localStorage.setItem("maison_orders", JSON.stringify(ordersList));
        
        setOrders(prev => [savedBackendOrder || newOrder, ...prev]);
        onClearCart();
        setIsOrdering(false);
        setSuccessMsg(`Order ${(savedBackendOrder || newOrder).id} successfully lodged with our curators!`);
        setAppliedCoupon(null);
        setCouponInput("");
        setTimeout(() => setSuccessMsg(""), 5000);
      })
      .catch((err) => {
        console.error("Error sending order to backend, falling back to local only:", err);
        const savedOrders = localStorage.getItem("maison_orders") || "[]";
        const ordersList = JSON.parse(savedOrders) as Order[];
        ordersList.push(newOrder);
        localStorage.setItem("maison_orders", JSON.stringify(ordersList));
        
        setOrders(prev => [newOrder, ...prev]);
        onClearCart();
        setIsOrdering(false);
        setSuccessMsg(`Order ${newOrder.id} successfully lodged with our curators!`);
        setAppliedCoupon(null);
        setCouponInput("");
        setTimeout(() => setSuccessMsg(""), 5000);
      });
  };

  const cartTotal = cart.reduce((acc, c) => acc + (c.item.price * c.quantity), 0);
  const discountAmount = appliedCoupon ? (cartTotal * appliedCoupon.discountPercentage / 100) : 0;
  const finalTotal = cartTotal - discountAmount;

  // Render Wishlist Pieces
  const wishlistItems = products.filter(p => favorites.includes(p.id));

  return (
    <div className="py-12 bg-[#FCFBF9] text-stone-900 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* LOGGED IN VIEW */}
        {currentUser ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left Column: Client Profile & Wishlist */}
            <div className="lg:col-span-1 space-y-8">
              
              {/* Profile Card */}
              <div className="bg-white border border-stone-200 p-6 rounded-none relative overflow-hidden shadow-xs">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-[#b89b72]" />
                
                <div className="flex items-center gap-3.5 mb-6">
                  <div className="w-12 h-12 rounded-full bg-stone-100 border border-[#b89b72]/30 flex items-center justify-center text-[#b89b72]">
                    <User size={22} />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-light text-stone-900">{currentUser.name}</h3>
                    <span className="text-[9px] font-mono text-stone-400 uppercase tracking-widest block mt-0.5">
                      Est. Client Since {currentUser.createdAt || "2026"}
                    </span>
                  </div>
                </div>

                <div className="space-y-4 text-xs text-stone-600 font-sans border-t border-stone-100 pt-4">
                  <div className="flex items-center gap-2">
                    <Mail size={13} className="text-[#b89b72]" />
                    <span>{currentUser.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone size={13} className="text-[#b89b72]" />
                    <span>{currentUser.mobile}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin size={13} className="text-[#b89b72] shrink-0 mt-0.5" />
                    <span>{currentUser.address}</span>
                  </div>
                </div>

                <button
                  onClick={onLogout}
                  className="mt-6 w-full py-2 bg-stone-50 border border-stone-200 text-stone-600 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all font-mono text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer"
                  id="client-logout-btn"
                >
                  <LogOut size={12} />
                  Sign Out Account
                </button>
              </div>

              {/* Saved Wishlist */}
              <div className="bg-white border border-stone-200 p-6 rounded-none shadow-xs">
                <h3 className="font-serif text-sm font-medium text-stone-900 mb-4 border-b border-stone-100 pb-2 flex items-center gap-2">
                  <Heart size={14} className="text-[#b89b72] fill-[#b89b72]" />
                  Your Maison Wishlist ({wishlistItems.length})
                </h3>

                {wishlistItems.length > 0 ? (
                  <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                    {wishlistItems.map(item => (
                      <div key={item.id} className="flex gap-3 items-center border-b border-stone-50 pb-2">
                        <img src={item.image} alt={item.name} className="w-10 h-10 object-cover border border-stone-100" />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-[11px] font-serif font-light text-stone-900 truncate italic">{item.name}</h4>
                          <span className="text-[9px] text-[#b89b72] font-mono">{formatINR(item.price)}</span>
                        </div>
                        <button
                          onClick={onOpenShowroom}
                          className="px-2 py-1 text-[9px] font-mono uppercase bg-stone-900 text-white hover:bg-[#b89b72] cursor-pointer"
                        >
                          Acquire
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-stone-400 text-[11px] font-serif italic bg-stone-50 border border-dashed border-stone-200">
                    Your luxury wishlist is currently empty.
                  </div>
                )}
              </div>

            </div>

            {/* Right Column: Active Ordering & Order History */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Checkout Placement */}
              {cart.length > 0 && (
                <div className="bg-white border border-[#b89b72]/30 p-6 rounded-none shadow-xs relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[#b89b72]/5 rounded-bl-full flex items-center justify-end p-2 text-[#b89b72]">
                    <ShoppingBag size={22} className="opacity-40" />
                  </div>

                  <h3 className="font-serif text-lg font-light text-stone-900 mb-4 italic">
                    Acquire Selected Jewels
                  </h3>

                  <form onSubmit={handlePlaceOrder} className="space-y-4">
                    <div className="bg-stone-50/50 border border-stone-150 p-4 rounded-xl space-y-2.5 mb-4">
                      {cart.map((c, idx) => (
                        <div key={idx} className="flex justify-between items-center text-xs">
                          <span className="font-serif italic text-stone-700 font-light truncate max-w-sm">
                            {c.item.name} <span className="text-[10px] text-[#b89b72]">x{c.quantity}</span>
                            {c.engraving && <span className="block text-[8px] font-mono text-stone-400 not-italic">Engraving: "{c.engraving}"</span>}
                          </span>
                          <span className="font-mono text-stone-800">{formatINR(c.item.price * c.quantity)}</span>
                        </div>
                      ))}
                      
                      {/* Coupon Application */}
                      <div className="border-t border-stone-200/80 pt-3 mt-3">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Maison Coupon Code (e.g., DIWALI20)"
                            value={couponInput}
                            onChange={(e) => setCouponInput(e.target.value)}
                            className="flex-1 px-3 py-1.5 bg-white border border-stone-200 rounded-lg text-xs font-mono outline-none text-stone-700"
                          />
                          <button
                            type="button"
                            onClick={handleApplyCoupon}
                            className="px-3 py-1.5 bg-stone-900 hover:bg-[#b89b72] text-white font-mono text-[10px] uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                          >
                            Apply
                          </button>
                        </div>
                        {couponError && <p className="text-[9px] text-red-600 font-mono mt-1">{couponError}</p>}
                        {appliedCoupon && (
                          <p className="text-[9px] text-emerald-600 font-mono mt-1 flex items-center gap-1">
                            <Gift size={11} />
                            Code <strong>{appliedCoupon.code}</strong> Applied: {appliedCoupon.description} ({appliedCoupon.discountPercentage}% Off!)
                          </p>
                        )}
                      </div>

                      <div className="border-t border-stone-200 pt-3 mt-2 space-y-1.5 text-xs">
                        <div className="flex justify-between text-stone-500">
                          <span>Creations Total</span>
                          <span>{formatINR(cartTotal)}</span>
                        </div>
                        {appliedCoupon && (
                          <div className="flex justify-between text-emerald-600">
                            <span>Special Offer Discount</span>
                            <span>-{formatINR(discountAmount)}</span>
                          </div>
                        )}
                        <div className="flex justify-between font-serif font-bold text-stone-900 border-t border-stone-150 pt-1.5">
                          <span>Acquisition Value</span>
                          <span className="text-[#b89b72]">{formatINR(finalTotal)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Shipping Address overrides */}
                    <div>
                      <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-widest mb-1.5">
                        Acquisition Dispatch Address
                      </label>
                      <input
                        type="text"
                        value={checkoutAddress}
                        onChange={(e) => setCheckoutAddress(e.target.value)}
                        placeholder={`Maison will default ship to: ${currentUser.address}`}
                        className="w-full px-3 py-2 bg-stone-50 border border-stone-200 focus:border-[#b89b72] rounded-xl text-xs font-sans outline-none text-stone-800 transition-colors"
                        id="checkout-address-input"
                      />
                    </div>

                    {/* Payment methods selection */}
                    <div className="space-y-1.5">
                      <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-widest mb-1">
                        Secure Payment Channel
                      </label>
                      <div className="grid grid-cols-3 gap-3">
                        <button
                          type="button"
                          onClick={() => setPaymentMethod("card")}
                          className={`py-2 px-3 border rounded-xl text-[10px] font-mono uppercase tracking-wider transition-all cursor-pointer ${paymentMethod === "card" ? "border-[#b89b72] bg-amber-50/10 text-[#b89b72] font-semibold" : "border-stone-200 hover:border-stone-400 text-stone-500"}`}
                        >
                          Credit Card
                        </button>
                        <button
                          type="button"
                          onClick={() => setPaymentMethod("wire")}
                          className={`py-2 px-3 border rounded-xl text-[10px] font-mono uppercase tracking-wider transition-all cursor-pointer ${paymentMethod === "wire" ? "border-[#b89b72] bg-amber-50/10 text-[#b89b72] font-semibold" : "border-stone-200 hover:border-stone-400 text-stone-500"}`}
                        >
                          Bank Wire
                        </button>
                        <button
                          type="button"
                          onClick={() => setPaymentMethod("cod")}
                          className={`py-2 px-3 border rounded-xl text-[10px] font-mono uppercase tracking-wider transition-all cursor-pointer ${paymentMethod === "cod" ? "border-[#b89b72] bg-amber-50/10 text-[#b89b72] font-semibold" : "border-stone-200 hover:border-stone-400 text-stone-500"}`}
                        >
                          COD Delivery
                        </button>
                      </div>
                    </div>

                    {successMsg && (
                      <div className="p-3 bg-stone-900 border border-[#b89b72]/40 text-[#b89b72] text-[11px] font-serif text-center italic">
                        {successMsg}
                      </div>
                    )}
                    {errorMsg && (
                      <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-[11px] font-sans text-center rounded-xl">
                        {errorMsg}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isOrdering}
                      className="w-full py-3.5 bg-stone-900 text-white font-serif text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#b89b72] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                      id="lodge-order-btn"
                    >
                      <CheckCircle size={14} />
                      {isOrdering ? "Transmitting Acquisition..." : "Confirm Secure Order"}
                    </button>
                  </form>
                </div>
              )}

              {/* Order History Panel */}
              <div className="bg-white border border-stone-200 p-6 rounded-none shadow-xs">
                <h3 className="font-serif text-sm font-medium text-stone-900 mb-6 border-b border-stone-100 pb-2 flex items-center gap-2">
                  <ClipboardList size={14} className="text-[#b89b72]" />
                  Maison Acquisitions History ({orders.length})
                </h3>

                {orders.length > 0 ? (
                  <div className="space-y-6">
                    {orders.map(order => (
                      <div key={order.id} className="border border-stone-150/80 p-5 bg-stone-50/30 rounded-2xl relative">
                        {/* Order status badge */}
                        <div className="absolute top-4 right-4 flex items-center gap-1.5">
                          <span className={`w-2 h-2 rounded-full ${
                            order.status === "Pending" ? "bg-amber-400" :
                            order.status === "Approved" ? "bg-indigo-500" :
                            order.status === "Paid" ? "bg-emerald-500" :
                            order.status === "Packed" ? "bg-cyan-500" :
                            order.status === "Delivered" ? "bg-emerald-600" : "bg-red-400"
                          }`} />
                          <span className="text-[9px] font-mono uppercase tracking-wider text-stone-600 font-semibold bg-stone-100 px-2.5 py-1 border border-stone-200">
                            {order.status}
                          </span>
                        </div>

                        <div className="text-[10px] font-mono text-stone-400 space-y-0.5">
                          <p>ACQUISITION ID: <span className="font-bold text-stone-800">{order.id}</span></p>
                          <p>DATE: {order.date}</p>
                        </div>

                        {/* Order Items */}
                        <div className="mt-4 space-y-3.5 border-t border-b border-stone-100 py-4 my-4">
                          {order.items.map((it, idx) => (
                            <div key={idx} className="flex gap-3.5 items-center">
                              <img src={it.image} alt={it.name} className="w-10 h-10 object-cover border border-stone-200" />
                              <div className="flex-1 min-w-0">
                                <h4 className="text-[12px] font-serif font-medium text-stone-950 truncate italic">{it.name}</h4>
                                <span className="text-[10px] text-stone-500 font-sans block mt-0.5">
                                  Quantity: {it.quantity} · Price: {formatINR(it.price)}
                                  {it.engraving && <span className="text-[8.5px] font-mono text-[#b89b72] block mt-0.5 font-bold">Inscribed: "{it.engraving}"</span>}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Summary specifications */}
                        <div className="flex flex-col sm:flex-row justify-between text-xs font-sans gap-2 text-stone-500">
                          <div>
                            <span className="font-mono text-[9px] uppercase text-stone-400 block mb-0.5">Shipping Location</span>
                            <span>{order.address}</span>
                          </div>
                          <div className="text-right">
                            <span className="font-mono text-[9px] uppercase text-stone-400 block mb-0.5">Secure Transaction Value</span>
                            <span className="font-serif font-bold text-stone-900 text-sm">{formatINR(order.total)}</span>
                          </div>
                        </div>



                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16 bg-stone-50 border border-dashed border-stone-200">
                    <TrendingUp size={24} className="text-[#b89b72]/30 mx-auto mb-3" />
                    <p className="font-serif text-xs text-stone-500 italic">No acquisitions found in active registries.</p>
                    <p className="text-[10px] text-stone-400 mt-1">Acquire creations in the Showroom to begin your ledger.</p>
                    <button
                      onClick={onOpenShowroom}
                      className="mt-4 px-4 py-2 bg-stone-900 hover:bg-[#b89b72] text-white text-[9px] font-mono uppercase tracking-widest transition-colors cursor-pointer"
                    >
                      Browse Showroom
                    </button>
                  </div>
                )}
              </div>

            </div>

          </div>
        ) : (
          /* AUTH / REGISTER PANEL */
          <div className="max-w-md mx-auto bg-white border border-stone-200 p-8 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-[#b89b72]" />

            <div className="text-center mb-8">
              <span className="text-[9px] font-mono text-[#b89b72] uppercase tracking-[0.3em] font-semibold block mb-2">
                Maison Vault Entrance
              </span>
              <h3 className="font-serif text-2xl font-light tracking-wide text-stone-950">
                {authMode === "login" ? "Est. Clientele Login" : "Est. Clientele Registration"}
              </h3>
              <p className="text-[10px] font-serif italic text-stone-500 mt-2">
                {authMode === "login" 
                  ? "Present your cryptographic signature key to manage acquisitions." 
                  : "Begin your bespoke ledger with our master vault coordinators."}
              </p>
            </div>

            {successMsg && (
              <div className="mb-4 p-3 bg-stone-900 border border-[#b89b72]/40 text-[#b89b72] text-[11px] font-serif text-center italic rounded-xl animate-pulse">
                {successMsg}
              </div>
            )}
            {errorMsg && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 text-[11px] font-sans text-center rounded-xl">
                {errorMsg}
              </div>
            )}

            {/* LOGIN FORM */}
            {authMode === "login" ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-wider mb-1">
                    Email Address
                  </label>
                  <div className="relative flex items-center">
                    <Mail size={12} className="absolute left-3.5 text-[#b89b72]" />
                    <input
                      type="email"
                      value={loginEmail}
                      onChange={(e) => { setLoginEmail(e.target.value); setErrorMsg(""); }}
                      placeholder="e.g., client@luxury.com"
                      className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-200 focus:border-[#b89b72] text-xs font-sans outline-none transition-colors rounded-xl text-stone-800"
                      required
                      id="login-email-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-wider mb-1">
                    Client Secure Passcode
                  </label>
                  <div className="relative flex items-center">
                    <Key size={12} className="absolute left-3.5 text-[#b89b72]" />
                    <input
                      type="password"
                      value={loginPassword}
                      onChange={(e) => { setLoginPassword(e.target.value); setErrorMsg(""); }}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-200 focus:border-[#b89b72] text-xs font-mono tracking-widest outline-none transition-colors rounded-xl text-stone-800"
                      required
                      id="login-password-input"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-stone-900 text-white font-serif text-[11px] uppercase tracking-[0.2em] hover:bg-[#b89b72] transition-colors rounded-xl cursor-pointer font-bold"
                  id="login-submit-btn"
                >
                  Verify Cryptographic Access
                </button>

                <div className="mt-6 pt-5 border-t border-stone-100 text-center">
                  <p className="text-[10px] text-stone-400">
                    * Note: For design review, default client is <span className="font-mono text-stone-600 font-semibold bg-stone-100 px-1 py-0.5 rounded">client@luxury.com</span> passcode <span className="font-mono text-stone-600 font-semibold bg-stone-100 px-1 py-0.5 rounded">password</span>.
                  </p>
                </div>
              </form>
            ) : (
              /* REGISTRATION FORM */
              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-wider mb-1">
                    Full Bespoke Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Duchess Penelope Sterling"
                    className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 focus:border-[#b89b72] text-xs font-sans outline-none transition-colors rounded-xl text-stone-800"
                    required
                    id="register-name-input"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-wider mb-1">
                    Secure Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g., penelope@royal.uk"
                    className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 focus:border-[#b89b72] text-xs font-sans outline-none transition-colors rounded-xl text-stone-800"
                    required
                    id="register-email-input"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-wider mb-1">
                    Bespoke Contact Number (WhatsApp)
                  </label>
                  <input
                    type="text"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="e.g., +44 20 7946 0192"
                    className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 focus:border-[#b89b72] text-xs font-sans outline-none transition-colors rounded-xl text-stone-800"
                    required
                    id="register-mobile-input"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-wider mb-1">
                    Beseech Dispatch Address
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="e.g., 742 Kensington High St, London"
                    className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 focus:border-[#b89b72] text-xs font-sans outline-none transition-colors rounded-xl text-stone-800"
                    required
                    id="register-address-input"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-mono text-stone-400 uppercase tracking-wider mb-1">
                    Secure Cryptographic Passcode
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 focus:border-[#b89b72] text-xs font-mono tracking-widest outline-none transition-colors rounded-xl text-stone-800"
                    required
                    id="register-password-input"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-stone-900 text-white font-serif text-[11px] uppercase tracking-[0.2em] hover:bg-[#b89b72] transition-colors rounded-xl cursor-pointer font-bold"
                  id="register-submit-btn"
                >
                  Create Est. Ledger Entry
                </button>
              </form>
            )}

            {/* Toggle Switch */}
            <div className="mt-6 pt-5 border-t border-stone-100 text-center text-xs font-sans">
              {authMode === "login" ? (
                <p className="text-stone-500">
                  New to our luxury showrooms?{" "}
                  <button
                    onClick={() => { setAuthMode("register"); setErrorMsg(""); }}
                    className="text-[#b89b72] font-semibold underline cursor-pointer"
                  >
                    Register bespoke ledger
                  </button>
                </p>
              ) : (
                <p className="text-stone-500">
                  Already have registered vault credentials?{" "}
                  <button
                    onClick={() => { setAuthMode("login"); setErrorMsg(""); }}
                    className="text-[#b89b72] font-semibold underline cursor-pointer"
                  >
                    Authenticate here
                  </button>
                </p>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
