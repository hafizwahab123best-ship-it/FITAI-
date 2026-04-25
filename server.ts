import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import Stripe from "stripe";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Stripe setup (Lazy init)
  let stripe: Stripe | null = null;
  const getStripe = () => {
    if (!stripe && process.env.STRIPE_SECRET_KEY) {
      stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
        apiVersion: "2025-02-24-preview" as any,
      });
    }
    return stripe;
  };

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.post("/api/create-checkout-session", async (req, res) => {
    const { plan, priceId } = req.body;
    const s = getStripe();
    if (!s) {
      return res.status(500).json({ error: "Stripe not configured" });
    }

    try {
      const session = await s.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: [
          {
            price: priceId,
            quantity: 1,
          },
        ],
        mode: "subscription",
        success_url: `${process.env.APP_URL || "http://localhost:3000"}/success`,
        cancel_url: `${process.env.APP_URL || "http://localhost:3000"}/paywall`,
      });
      res.json({ id: session.id });
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  // Admin secret stats mock
  app.get("/api/admin/stats", (req, res) => {
    // In a real app, verify secret code here
    res.json({
      totalUsers: 1250,
      revenue: 25400,
      activeUsers: [120, 150, 180, 140, 200, 220, 190], // last 7 days
      mostViewed: [
        { name: "Bench Press", views: 450 },
        { name: "Squats", views: 320 },
        { name: "Deadlift", views: 280 }
      ]
    });
  });

  // Vite integration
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
