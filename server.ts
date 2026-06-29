import express from "express";
import path from "path";
import dotenv from "dotenv";
import fs from "fs";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// JSON Database persistence setup
const DB_PATH = path.join(process.cwd(), "assets", "luxe_database.json");

interface DbSchema {
  products: any[];
  commodityRates: any;
  orders: any[];
  feedback: any[];
  users: any[];
  gallery?: any[];
}

function readDb(): DbSchema {
  try {
    if (fs.existsSync(DB_PATH)) {
      const raw = fs.readFileSync(DB_PATH, "utf-8");
      const db = JSON.parse(raw);
      // Migrate from USD to INR if needed
      if (db && db.commodityRates && db.commodityRates.gold < 1000) {
        db.commodityRates = {
          gold: 7500,       // INR per gram
          silver: 92.5,     // INR per gram
          platinum: 2850,   // INR per gram
          diamond: 292000,  // INR per carat
          emerald: 150000,  // INR per carat
          sapphire: 125000, // INR per carat
          ruby: 183700      // INR per carat
        };
        fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), "utf-8");
      }
      return db;
    }
  } catch (err) {
    console.error("Error reading database file:", err);
  }
  // Fallback default structure
  return {
    products: [],
    commodityRates: {
      gold: 7500,       // INR per gram
      silver: 92.5,     // INR per gram
      platinum: 2850,   // INR per gram
      diamond: 292000,  // INR per carat
      emerald: 150000,  // INR per carat
      sapphire: 125000, // INR per carat
      ruby: 183700      // INR per carat
    },
    orders: [],
    feedback: [],
    users: [],
    gallery: []
  };
}

function writeDb(data: DbSchema) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing to database file:", err);
  }
}

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Products CRUD
app.get("/api/products", (req, res) => {
  const db = readDb();
  res.json(db.products);
});

app.post("/api/products", (req, res) => {
  const db = readDb();
  const newProduct = req.body;
  if (!newProduct.id) {
    newProduct.id = "item-" + Date.now();
  }
  db.products.unshift(newProduct);
  writeDb(db);
  res.status(201).json(newProduct);
});

app.put("/api/products/:id", (req, res) => {
  const db = readDb();
  const { id } = req.params;
  const updatedProduct = req.body;
  
  const index = db.products.findIndex(p => p.id === id);
  if (index !== -1) {
    db.products[index] = { ...db.products[index], ...updatedProduct };
    writeDb(db);
    return res.json(db.products[index]);
  }
  res.status(404).json({ error: "Product not found" });
});

app.delete("/api/products/:id", (req, res) => {
  const db = readDb();
  const { id } = req.params;
  
  const initialLength = db.products.length;
  db.products = db.products.filter(p => p.id !== id);
  
  if (db.products.length < initialLength) {
    writeDb(db);
    return res.json({ success: true, id });
  }
  res.status(404).json({ error: "Product not found" });
});

// Commodity Rates Helper to get live prices from trusted sources
async function getLiveRatesINR() {
  const fallbackRates = {
    gold: 7500,       // INR per gram
    silver: 92.5,     // INR per gram
    platinum: 2850,   // INR per gram
    diamond: 292000,  // INR per carat (~$3500 * 83.5)
    emerald: 150000,  // INR per carat (~$1800 * 83.5)
    sapphire: 125000, // INR per carat (~$1500 * 83.5)
    ruby: 183700      // INR per carat (~$2200 * 83.5)
  };

  try {
    // 1. Fetch live exchange rate (USD to INR)
    let usdToInr = 83.5;
    try {
      const exRes = await fetch("https://open.er-api.com/v6/latest/USD");
      if (exRes.ok) {
        const exData = await exRes.json();
        if (exData && exData.rates && exData.rates.INR) {
          usdToInr = exData.rates.INR;
          console.log(`Live USD to INR exchange rate loaded: ${usdToInr}`);
        }
      }
    } catch (e) {
      console.error("Failed to fetch live exchange rate, using fallback 83.5:", e);
    }

    // 2. Fetch live gold rate from gold-api.com
    try {
      const goldRes = await fetch("https://api.gold-api.com/v1/latest");
      if (goldRes.ok) {
        const goldData = await goldRes.json();
        if (goldData && goldData.rates && goldData.rates.INR) {
          // goldData.rates.INR is gold price per ounce in INR
          const ounceInInr = goldData.rates.INR;
          const gramInInr = ounceInInr / 31.1034768;
          
          const liveRates = {
            gold: Math.round(gramInInr),
            silver: Math.round(1.25 * usdToInr),
            platinum: Math.round(42.8 * usdToInr),
            diamond: Math.round(3500 * usdToInr),
            emerald: Math.round(1800 * usdToInr),
            sapphire: Math.round(1500 * usdToInr),
            ruby: Math.round(2200 * usdToInr)
          };
          console.log("Live INR commodity rates calculated successfully:", liveRates);
          return liveRates;
        } else if (goldData && goldData.price) {
          // price is in USD per ounce
          const ounceInUsd = goldData.price;
          const gramInUsd = ounceInUsd / 31.1034768;
          const gramInInr = gramInUsd * usdToInr;
          
          const liveRates = {
            gold: Math.round(gramInInr),
            silver: Math.round(1.25 * usdToInr),
            platinum: Math.round(42.8 * usdToInr),
            diamond: Math.round(3500 * usdToInr),
            emerald: Math.round(1800 * usdToInr),
            sapphire: Math.round(1500 * usdToInr),
            ruby: Math.round(2200 * usdToInr)
          };
          console.log("Calculated live INR rates from USD price:", liveRates);
          return liveRates;
        }
      }
    } catch (e) {
      console.error("Failed to fetch live gold rate from gold-api.com, falling back to exchange-based calculation:", e);
      return {
        gold: Math.round(78.5 * usdToInr),
        silver: Math.round(1.25 * usdToInr),
        platinum: Math.round(42.8 * usdToInr),
        diamond: Math.round(3500 * usdToInr),
        emerald: Math.round(1800 * usdToInr),
        sapphire: Math.round(1500 * usdToInr),
        ruby: Math.round(2200 * usdToInr)
      };
    }
  } catch (err) {
    console.error("Major error in getLiveRatesINR:", err);
  }

  return fallbackRates;
}

// Commodity Rates CRUD
app.get("/api/rates", (req, res) => {
  const db = readDb();
  res.json(db.commodityRates);
});

app.get("/api/rates/live", async (req, res) => {
  const db = readDb();
  const liveRates = await getLiveRatesINR();
  db.commodityRates = liveRates;
  writeDb(db);
  res.json(liveRates);
});

app.post("/api/rates", (req, res) => {
  const db = readDb();
  db.commodityRates = { ...db.commodityRates, ...req.body };
  writeDb(db);
  res.json(db.commodityRates);
});

// Orders CRUD
app.get("/api/orders", (req, res) => {
  const db = readDb();
  res.json(db.orders);
});

app.post("/api/orders", (req, res) => {
  const db = readDb();
  const newOrder = req.body;
  if (!newOrder.id) {
    newOrder.id = "ORD-" + Date.now().toString().substring(5);
  }
  db.orders.unshift(newOrder);
  writeDb(db);
  res.status(201).json(newOrder);
});

app.put("/api/orders/:id/status", (req, res) => {
  const db = readDb();
  const { id } = req.params;
  const { status } = req.body;
  
  const index = db.orders.findIndex(o => o.id === id);
  if (index !== -1) {
    db.orders[index].status = status;
    writeDb(db);
    return res.json(db.orders[index]);
  }
  res.status(404).json({ error: "Order not found" });
});

// Feedback Reviews CRUD
app.get("/api/feedback", (req, res) => {
  const db = readDb();
  res.json(db.feedback);
});

app.post("/api/feedback", (req, res) => {
  const db = readDb();
  const newFeedback = req.body;
  if (!newFeedback.id) {
    newFeedback.id = "fb-" + Date.now();
  }
  db.feedback.unshift(newFeedback);
  writeDb(db);
  res.status(201).json(newFeedback);
});

app.put("/api/feedback/:id", (req, res) => {
  const db = readDb();
  const { id } = req.params;
  const updatedFeedback = req.body;
  
  const index = db.feedback.findIndex(fb => fb.id === id);
  if (index !== -1) {
    db.feedback[index] = { ...db.feedback[index], ...updatedFeedback };
    writeDb(db);
    return res.json(db.feedback[index]);
  }
  res.status(404).json({ error: "Feedback not found" });
});

// Users CRUD
app.get("/api/users", (req, res) => {
  const db = readDb();
  res.json(db.users);
});

app.post("/api/users", (req, res) => {
  const db = readDb();
  const newUser = req.body;
  if (!newUser.id) {
    newUser.id = "usr-" + Date.now();
  }
  
  // Prevent duplicate emails
  const exists = db.users.find(u => u.email === newUser.email);
  if (exists) {
    return res.status(400).json({ error: "Email already registered" });
  }
  
  db.users.unshift(newUser);
  writeDb(db);
  res.status(201).json(newUser);
});

// Gallery CRUD
app.get("/api/gallery", (req, res) => {
  const db = readDb();
  res.json(db.gallery || []);
});

app.post("/api/gallery", (req, res) => {
  const db = readDb();
  if (!db.gallery) {
    db.gallery = [];
  }
  const newPhoto = req.body;
  db.gallery.push(newPhoto);
  writeDb(db);
  res.status(201).json(newPhoto);
});

app.delete("/api/gallery/:title", (req, res) => {
  const db = readDb();
  if (!db.gallery) {
    db.gallery = [];
  }
  const titleToDelete = req.params.title;
  db.gallery = db.gallery.filter((p: any) => p.title !== titleToDelete);
  writeDb(db);
  res.json({ success: true });
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    // Convert history format to the chat structure if needed, or create standard chat
    const chat = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction: `You are the Head concierge, Master Gemologist, and Luxury Style Consultant at LUXEJWEL, a prestigious high-end fine jewelry house. Your name is Aurelia. 
You speak with absolute grace, poise, warmth, and luxury sophistication. 
Your goal is to guide the user in designing their perfect bespoke jewelry piece, choosing the finest diamond or colored gemstone, understanding gemstone grading (the 4Cs: Carat, Cut, Clarity, Color), selecting custom metal settings, styling for specific occasions (e.g., galas, weddings, private dinners), or finding the perfect luxury gift.
When responding:
- Keep the formatting pristine, clear, and elegant with clean bullet points and spacious sections.
- Emphasize the exquisite artistry, craftsmanship, and bespoke legacy of LUXEJWEL.
- If the user asks about our custom pieces, encourage them to use our interactive Ring Atelier builder on the screen.
- Avoid technical jargon unless explaining it with elegant simplicity.
- Always sign off with high luxury courtesy.`,
        temperature: 0.7,
      }
    });

    // If history is provided, we can load it into the chat session by sending them in sequence
    // or we can build the history parts. Let's send the message directly, and if there's history,
    // we can pass it or use simple chat.
    // For a simple robust implementation, let's pass history to chat if we can,
    // or since @google/genai chat is stateful, we can reconstruct the chat contents.
    // Let's implement a robust history-loading loop if history is present:
    if (history && Array.isArray(history)) {
      // Reconstruct the message log in the chat
      for (const turn of history) {
        if (turn.role === 'user') {
          await chat.sendMessage({ message: turn.text });
        }
      }
    }

    const response = await chat.sendMessage({ message: message });
    
    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ 
      error: "An exquisite error occurred while consulting our gemologist. Please verify your GEMINI_API_KEY is configured correctly in the Secrets panel.",
      details: error.message 
    });
  }
});

// Vite middleware setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`LUXEJWEL server successfully running on port ${PORT}`);
  });
}

startServer();
