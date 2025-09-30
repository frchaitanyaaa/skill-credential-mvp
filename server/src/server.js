import express from "express";
import cors from "cors";
import multer from "multer";
import { config } from "dotenv";
import { v4 as uuidv4 } from "uuid";
import { ledger, put, get as getCert, all as allCerts } from "./ledger.js";
import { sha256Hex, certId } from "./util.js";

config();

const app = express();
const PORT = process.env.PORT || 4000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:5173";

app.use(cors({ origin: CORS_ORIGIN }));
app.use(express.json());

// Multer for file uploads (kept in memory for demo)
const upload = multer({ storage: multer.memoryStorage() });

/**
 * POST /api/issue
 * multipart/form-data
 * fields: learnerName (string), title (string), issueDate (YYYY-MM-DD)
 * one of: file (binary) OR text (string) to simulate PDF
 */
app.post("/api/issue", upload.single("file"), async (req, res) => {
  try {
    const { learnerName, title, issueDate, text } = req.body;
    const fileBuf = req.file?.buffer;

    if (!learnerName || !title || !issueDate || (!fileBuf && !text)) {
      return res.status(400).json({ error: "Missing required fields." });
    }

    const payload = fileBuf || Buffer.from(String(text), "utf-8");
    const hash = sha256Hex(payload);
    const id = certId();

    const record = {
      sha256: hash,
      status: "ACTIVE",
      meta: {
        title,
        issueDate,
        issuerId: "DEMO-ISSUER",
        version: 1
      },
      offchain: {
        learnerName,
        objectKey: req.file?.originalname || `text_${uuidv4()}.txt`
      }
    };

    put(id, record);
    return res.json({ id, ...record });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Internal error" });
  }
});

/**
 * POST /api/verify
 * multipart/form-data
 * fields: certificateId
 * one of: file OR text (simulate the certificate bytes)
 */
app.post("/api/verify", upload.single("file"), async (req, res) => {
  try {
    const { certificateId, text } = req.body;
    const fileBuf = req.file?.buffer;

    if (!certificateId || (!fileBuf && !text)) {
      return res.status(400).json({ error: "Provide certificateId and file/text." });
    }

    const onChain = getCert(certificateId);
    if (!onChain) return res.json({ valid: false, reason: "NOT_FOUND" });

    const payload = fileBuf || Buffer.from(String(text), "utf-8");
    const hash = sha256Hex(payload);

    const valid = onChain.sha256 === hash && onChain.status === "ACTIVE";
    return res.json({
      valid,
      status: onChain.status,
      meta: onChain.meta,
      reason: valid ? "OK" : (onChain.status !== "ACTIVE" ? "REVOKED" : "HASH_MISMATCH")
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Internal error" });
  }
});

/**
 * POST /api/revoke
 * body: { certificateId, reason }
 */
app.post("/api/revoke", async (req, res) => {
  try {
    const { certificateId, reason } = req.body || {};
    const rec = getCert(certificateId);
    if (!rec) return res.status(404).json({ error: "Not found" });
    rec.status = "REVOKED";
    rec.meta.revocationReason = reason || "Unspecified";
    return res.json({ ok: true, certificateId, status: rec.status });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Internal error" });
  }
});

/** GET /api/ledger : view demo ledger */
app.get("/api/ledger", (req, res) => {
  res.json(allCerts());
});

app.listen(PORT, () =>
  console.log(`MVP server running on http://localhost:${PORT}`)
);
