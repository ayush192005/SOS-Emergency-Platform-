/* eslint-disable no-undef */

import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// eslint-disable-next-line no-undef
const PORT = process.env.PORT || 5000;

const allowedOrigins = (
  // eslint-disable-next-line no-undef
  process.env.FRONTEND_URL || "http://localhost:5173"
)
  .split(",")
  .map((origin) => origin.trim());

app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json({ limit: "10kb" }));

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "SOS backend is running",
  });
});

// Send emergency SMS through OpenSMS
app.post("/api/send-sms", async (req, res) => {
  try {
    const { to, message } = req.body ?? {};

    if (!to || !message) {
      return res.status(400).json({
        success: false,
        message: "Phone number and message are required.",
      });
    }

    if (!/^\+[1-9]\d{7,14}$/.test(to)) {
      return res.status(400).json({
        success: false,
        message: "Invalid international phone number.",
      });
    }

    if (!process.env.OPENSMS_API_KEY) {
      console.error("OpenSMS credentials missing");

      return res.status(503).json({
        success: false,
        message: "SMS service is not configured.",
      });
    }

    const response = await fetch(
      "https://opensms.dev/api/v1/messages",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENSMS_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ to, message }),
        signal: AbortSignal.timeout(15000),
      }
    );

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      console.error("OpenSMS request failed:", response.status);

      return res.status(502).json({
        success: false,
        message: "SMS provider rejected the request.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "SMS request accepted.",
      id: data.id,
      status: data.status,
    });
  } catch (error) {
    console.error("SMS error:", error.message);

    return res.status(502).json({
      success: false,
      message: "Unable to process SMS request.",
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend running on port ${PORT}`);
});
