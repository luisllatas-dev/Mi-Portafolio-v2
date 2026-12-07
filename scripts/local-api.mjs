/**
 * API local del chat RAG (desarrollo).
 * Ejecuta el mismo handler serverless de Vercel (api/chat.js) en local.
 *
 * Uso:
 *   npm run dev:api
 *   npm run dev   → http://localhost:5173
 */
import http from "node:http";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import handler from "../api/chat.js";
import { loadEnvFiles } from "./env-loader.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

loadEnvFiles(ROOT);

const PORT = Number(process.env.LOCAL_API_PORT || 8787);

function createExpressLikeRes(nodeRes) {
  const wrapper = {
    statusCode: 200,
    setHeader(name, value) {
      nodeRes.setHeader(name, value);
      return wrapper;
    },
    status(code) {
      wrapper.statusCode = code;
      return wrapper;
    },
    json(payload) {
      nodeRes.writeHead(wrapper.statusCode, {
        "Content-Type": "application/json; charset=utf-8",
      });
      nodeRes.end(JSON.stringify(payload));
      return wrapper;
    },
    end(body) {
      nodeRes.writeHead(wrapper.statusCode);
      nodeRes.end(body);
      return wrapper;
    },
  };
  return wrapper;
}

const server = http.createServer(async (req, res) => {
  if (!req.url?.startsWith("/api/chat")) {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Not found" }));
    return;
  }

  let raw = "";
  for await (const chunk of req) raw += chunk;

  req.body = raw;
  try {
    await handler(req, createExpressLikeRes(res));
  } catch (err) {
    console.error("Local API error:", err);
    if (!res.headersSent) {
      res.writeHead(500, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ error: "Error interno" }));
    }
  }
});

server.listen(PORT, () => {
  console.log(`Local RAG API → http://localhost:${PORT}/api/chat`);
  console.log(`Chat model: ${process.env.GEMINI_CHAT_MODEL || "gemini-4-hydrogen"}`);
  console.log(
    `GEMINI_API_KEY: ${process.env.GEMINI_API_KEY ? "configurada" : "NO configurada (agrégala en .env.local)"}`
  );
});
