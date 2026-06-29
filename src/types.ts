/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface JewelryItem {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  images?: string[];
  videoUrl?: string;
  metal: string;
  gemstone: string;
  carats: number;
  description: string;
  specs: {
    metal: string;
    stone: string;
    clarity: string;
    color: string;
    sku: string;
  };
  
  // Dynamic Pricing Specifications & Custom Metadata
  useDynamicPricing?: boolean;
  metalType?: "gold" | "silver" | "platinum" | "none";
  metalGrams?: number;
  gemType?: "diamond" | "emerald" | "sapphire" | "ruby" | "none";
  gemCarats?: number;
  makingCharges?: number;
  
  // Custom Product Fields
  purity?: string;
  weightGrams?: number;
  stoneDetails?: string;
  occasion?: string;
  size?: string;
  availability?: boolean;
}

export interface CommodityRates {
  gold: number;
  silver: number;
  platinum: number;
  diamond: number;
  emerald: number;
  sapphire: number;
  ruby: number;
}

export interface CustomRingConfig {
  style: "classic" | "halo" | "vintage" | "tension" | "pave";
  metal: "yellow-gold" | "platinum" | "rose-gold";
  gemstone: "diamond" | "sapphire" | "emerald" | "ruby";
  cut: "round" | "oval" | "princess" | "emerald";
  carats: number;
  ringSize: number;
  engraving: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: string;
}

export interface QuizQuestion {
  id: number;
  text: string;
  options: {
    label: string;
    value: string;
    image?: string;
  }[];
}

export interface UserAccount {
  id: string;
  name: string;
  mobile: string;
  email: string;
  address: string;
  password?: string;
  createdAt: string;
}

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  engraving?: string;
}

export interface Order {
  id: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  customerMobile: string;
  items: OrderItem[];
  total: number;
  address: string;
  paymentMethod: "card" | "wire" | "cod";
  status: "Pending" | "Approved" | "Paid" | "Packed" | "Delivered" | "Cancelled";
  date: string;
}

export interface Feedback {
  id: string;
  customerName: string;
  customerEmail: string;
  rating: number;
  review: string;
  imageUrl?: string;
  suggestions?: string;
  status: "Pending" | "Approved" | "Rejected";
  reply?: string;
  date: string;
}

export interface Coupon {
  code: string;
  discountPercentage: number;
  description: string;
}
