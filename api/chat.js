import {
  DEFAULT_CHAT_MODEL,
  DEFAULT_EMBEDDING_MODEL,
  DEFAULT_TOP_K,
  generateGeminiAnswer,
  retrieveContext,
} from "./_lib/rag.js";

const MAX_QUESTIONS = Number(process.env.CHAT_MAX_QUESTIONS || 5);
const IP_WINDOW_MS = 10 * 60 * 1000;
const IP_MAX_REQUESTS = Number(process.env.CHAT_IP_RATE_LIMIT || 25);

const ipBuckets = new Map();

export const config = { maxDuration: 60 };

function normalizeOrigin(origin) {
  return typeof origin === "string" ? origin.trim().replace(/\/+$/, "") : "";
}

function expandOriginVariants(origin) {
  const clean = normalizeOrigin(origin);
  if (!clean || clean === "*") return clean ? [clean] : [];
  try {
    const u = new URL(clean);
    const host = u.hostname;
    const altHost = host.startsWith("www.") ? host.slice(4) : `www.${host}`;
    const portPart = u.port ? `:${u.port}` : "";
    return [clean, `${u.protocol}//${altHost}${portPart}`];
  } catch {
    return [clean];
  }
}

function resolveAllowedOrigin(requestOrigin) {
  const configured = (process.env.SITE_ORIGIN || "*")
    .split(",")
    .map(normalizeOrigin)
    .filter(Boolean);

  if (configured.includes("*")) {
    return "*";
  }

  const expanded = new Set(configured.flatMap(expandOriginVariants));
  const normalizedReq = normalizeOrigin(requestOrigin);
  if (normalizedReq && expanded.has(normalizedReq)) {
    return normalizedReq;
  }
  return configured[0] || "*";
}

function getClientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.trim()) {
    return forwarded.split(",")[0].trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

function isIpRateLimited(ip) {
  const now = Date.now();
  const timestamps = (ipBuckets.get(ip) || []).filter((ts) => now - ts < IP_WINDOW_MS);
  if (timestamps.length >= IP_MAX_REQUESTS) {
    ipBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipBuckets.set(ip, timestamps);

  // Limpieza simple para evitar crecimiento ilimitado en instancias cálidas
  if (ipBuckets.size > 500) {
    for (const [key, list] of ipBuckets.entries()) {
      if (list.every((ts) => now - ts >= IP_WINDOW_MS)) {
        ipBuckets.delete(key);
      }
    }
  }
  return false;
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", resolveAllowedOrigin(req.headers?.origin));
  res.setHeader("Vary", "Origin");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Método no permitido" });

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return res.status(503).json({
      error: "Falta GEMINI_API_KEY en las variables de entorno del servidor.",
      code: "MISSING_API_KEY",
    });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: "JSON inválido" });
    }
  }

  const messages = body?.messages;
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: "Falta el historial de mensajes" });
  }

  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  const question = typeof lastUser?.content === "string" ? lastUser.content.trim() : "";
  if (!question) return res.status(400).json({ error: "Mensaje vacío" });
  if (question.length > 1000) return res.status(400).json({ error: "Mensaje demasiado largo" });

  const asked = Number(body?.asked ?? 0);
  if (asked >= MAX_QUESTIONS) {
    return res.status(429).json({
      error: "Has alcanzado el límite de preguntas de esta sesión.",
      limitReached: true,
      maxQuestions: MAX_QUESTIONS,
    });
  }

  const ip = getClientIp(req);
  if (isIpRateLimited(ip)) {
    return res.status(429).json({
      error: "Demasiadas consultas en poco tiempo. Intenta de nuevo en unos minutos.",
      limitReached: false,
    });
  }

  try {
    const chatModel = process.env.GEMINI_CHAT_MODEL || DEFAULT_CHAT_MODEL;
    const embeddingModel = process.env.GEMINI_EMBEDDING_MODEL || DEFAULT_EMBEDDING_MODEL;
    const topK = Number(process.env.RAG_TOP_K || DEFAULT_TOP_K);

    const { chunks, retrievalMode } = await retrieveContext({
      query: question,
      apiKey,
      embeddingModel,
      topK,
    });

    const reply = await generateGeminiAnswer({
      apiKey,
      model: chatModel,
      messages,
      contextChunks: chunks,
    });

    return res.status(200).json({
      reply,
      asked: asked + 1,
      maxQuestions: MAX_QUESTIONS,
      limitReached: asked + 1 >= MAX_QUESTIONS,
      retrievalMode,
      sources: chunks.map((c) => c.title),
    });
  } catch (err) {
    console.error("Gemini RAG API error:", err?.code || "ERROR", err?.message || err);

    if (err?.code === "GEMINI_QUOTA_EXCEEDED" || err?.httpStatus === 429) {
      return res.status(429).json({
        error:
          "El asistente está recibiendo muchas consultas en este momento. Intenta de nuevo en unos segundos.",
        code: "GEMINI_QUOTA_EXCEEDED",
        limitReached: false,
      });
    }

    if (err?.code === "GEMINI_AUTH_ERROR") {
      return res.status(503).json({
        error:
          "La clave de IA del servidor requiere verificación o actualización en Google AI Studio.",
        code: "GEMINI_AUTH_ERROR",
      });
    }

    return res.status(502).json({
      error: "El asistente no pudo responder en este momento. Intenta de nuevo en unos segundos.",
      code: err?.code || "GEMINI_UPSTREAM_ERROR",
    });
  }
}
