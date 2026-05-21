import express from "express";
import cors, { CorsOptions } from "cors";
import multer from "multer";

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

const allowedOrigins = [
  process.env.FRONTEND_URL,
  process.env.CORS_ORIGIN,
  "http://localhost:3000",
]
  .filter(Boolean)
  .map((origin) => String(origin).replace(/\/$/, ""));

const corsOptions: CorsOptions = {
  origin(origin, callback) {
    if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin.replace(/\/$/, ""))) {
      callback(null, true);
      return;
    }

    callback(new Error(`CORS blocked origin: ${origin}`));
  },
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With", "Accept", "Origin"],
  optionsSuccessStatus: 204,
};

export const app = express();
app.use(cors(corsOptions));
app.options("*", cors(corsOptions));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "forge-backend", time: new Date().toISOString() });
});

// Stub parser — replace with real PDF/CSV parsing + LLM extraction in V1.
app.post("/api/parse", upload.single("file"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });

  const { originalname, size, mimetype } = req.file;

  // Mocked runway calculation
  const mockBalance = 4_82_00_000; // ₹4.82 Cr
  const mockBurn = 38_50_000; // ₹38.5 L / month
  const gstReserve = 6_20_000;
  const runwayMonths = +((mockBalance - gstReserve) / mockBurn).toFixed(1);

  res.json({
    file: { originalname, size, mimetype },
    summary: {
      currency: "INR",
      closing_balance: mockBalance,
      monthly_burn: mockBurn,
      gst_reserve: gstReserve,
      runway_months: runwayMonths,
    },
    notes: [
      "This is a stub response. Wire a real parser (pdf-parse, papaparse) + LLM call here.",
      "Factor in TDS (7th), GST (20th), and Advance Tax milestones.",
    ],
  });
});

app.post("/api/ask", (req, res) => {
  const q = String(req.body?.question ?? "").slice(0, 500);
  res.json({ question: q, answer: "Connect an LLM provider here (OpenAI, Anthropic, or Lovable AI Gateway)." });
});
