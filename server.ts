import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json());

  // ==========================================
  // WHATSAPP CLOUD API MOCK ENDPOINTS (BACKEND)
  // ==========================================
  
  // Webhook verification endpoint (Meta required)
  app.get("/api/webhooks/whatsapp", (req, res) => {
    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];

    // In a real app, verify against your VERIFY_TOKEN env var
    if (mode === "subscribe" && token) {
      console.log("WEBHOOK_VERIFIED");
      res.status(200).send(challenge);
      return;
    }
    res.sendStatus(403);
  });

  // Webhook message reception endpoint
  app.post("/api/webhooks/whatsapp", (req, res) => {
    const body = req.body;
    
    if (body.object === "whatsapp_business_account") {
      // Iterate over entries and changes to extract messages/status updates
      body.entry?.forEach((entry: any) => {
        entry.changes?.forEach((change: any) => {
          if (change.value.messages) {
            console.log("Received message:", change.value.messages[0]);
          }
          if (change.value.statuses) {
            console.log("Received status update (read/delivered):", change.value.statuses[0]);
          }
        });
      });
      res.sendStatus(200);
    } else {
      res.sendStatus(404);
    }
  });

  // Endpoint to send templates or free-form messages
  app.post("/api/whatsapp/send", (req, res) => {
    const { to, type, template, text } = req.body;
    // Mock successful send to Meta Cloud API
    console.log(`Mocking send to ${to}. Type: ${type}`);
    res.status(200).json({
      messaging_product: "whatsapp",
      contacts: [{ input: to, wa_id: to }],
      messages: [{ id: "wamid.mock" + Math.random().toString(36).substring(7) }]
    });
  });

  // ==========================================
  // FRONTEND VITE MIDDLEWARE
  // ==========================================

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
    console.log("Meta WhatsApp Webhook Ready at /api/webhooks/whatsapp");
  });
}

startServer();
