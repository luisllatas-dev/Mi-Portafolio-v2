/**
 * Prueba local del sistema RAG de Nani (recuperación + generación con Gemini).
 *
 * Uso:
 *   npm run rag:test "¿Cuáles son los últimos proyectos de Luis?"
 *   node scripts/test-nani.mjs --retrieval-only "¿Qué APIs ha hecho?"
 */
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  DEFAULT_CHAT_MODEL,
  DEFAULT_EMBEDDING_MODEL,
  generateGeminiAnswer,
  retrieveContext,
} from "../api/_lib/rag.js";
import { loadEnvFiles } from "./env-loader.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

loadEnvFiles(ROOT);

const args = process.argv.slice(2);
const retrievalOnly = args.includes("--retrieval-only");
const question =
  args.find((a) => !a.startsWith("--")) || "¿Cuáles son los últimos proyectos y tecnologías de Luis?";

const apiKey = process.env.GEMINI_API_KEY?.trim() || "";
const chatModel = process.env.GEMINI_CHAT_MODEL || DEFAULT_CHAT_MODEL;
const embeddingModel = process.env.GEMINI_EMBEDDING_MODEL || DEFAULT_EMBEDDING_MODEL;

async function main() {
  console.log("Pregunta:", question);
  console.log("Chat model:", chatModel);
  console.log("Embedding model:", embeddingModel);
  console.log("---");

  const { chunks, retrievalMode } = await retrieveContext({
    query: question,
    apiKey,
    embeddingModel,
    topK: 4,
  });

  console.log("Modo de recuperación:", retrievalMode);
  console.log("Chunks recuperados:");
  for (const c of chunks) {
    console.log(`  - [${c.score}] ${c.title} (${c.id})`);
  }

  if (retrievalOnly || !apiKey) {
    if (!apiKey && !retrievalOnly) {
      console.log("\n(Sin GEMINI_API_KEY: se omitió la llamada de generación a Gemini).");
    }
    return;
  }

  console.log("\nGenerando respuesta con Gemini...");
  const reply = await generateGeminiAnswer({
    apiKey,
    model: chatModel,
    messages: [{ role: "user", content: question }],
    contextChunks: chunks,
  });
  console.log("\nRespuesta de Nani:\n" + reply);
}

main().catch((err) => {
  console.error("ERROR:", err?.message || err);
  process.exit(1);
});
