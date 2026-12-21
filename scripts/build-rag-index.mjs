/**
 * Construye el índice vectorial local en JSON (api/_data/rag-index.json)
 * a partir de api/_data/cv-knowledge.md usando Google Gemini Embeddings.
 *
 * Uso:
 *   npm run rag:build
 *   node scripts/build-rag-index.mjs --lexical-only
 *   node scripts/build-rag-index.mjs --auto   (solo genera vectores si hay GEMINI_API_KEY y cambió el contenido)
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { loadEnvFiles } from "./env-loader.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");

loadEnvFiles(ROOT);

const KNOWLEDGE_PATH = resolve(ROOT, "api/_data/cv-knowledge.md");
const INDEX_PATH = resolve(ROOT, "api/_data/rag-index.json");
const INDEX_MODULE_PATH = resolve(ROOT, "api/_data/rag-index.js");

if (!existsSync(INDEX_MODULE_PATH)) {
  writeFileSync(INDEX_MODULE_PATH, "export default null;\n", "utf8");
}

const {
  DEFAULT_EMBEDDING_DIMS,
  DEFAULT_EMBEDDING_MODEL,
  embedText,
  splitMarkdownIntoChunks,
} = await import("../api/_lib/rag.js");

const lexicalOnly = process.argv.includes("--lexical-only");
const requireEmbeddings = process.argv.includes("--require-embeddings");
const autoMode = process.argv.includes("--auto");
const apiKey = process.env.GEMINI_API_KEY?.trim() || "";
const embeddingModel = process.env.GEMINI_EMBEDDING_MODEL || DEFAULT_EMBEDDING_MODEL;
const dimensions = Number(process.env.RAG_EMBEDDING_DIMS || DEFAULT_EMBEDDING_DIMS);

function writeIndexArtifacts(payload) {
  const serialized = JSON.stringify(payload, null, 2);
  writeFileSync(INDEX_PATH, `${serialized}\n`, "utf8");
  writeFileSync(
    INDEX_MODULE_PATH,
    `// Auto-generado por scripts/build-rag-index.mjs — no editar manualmente.\nexport default ${serialized};\n`,
    "utf8"
  );
}

async function main() {
  const markdown = readFileSync(KNOWLEDGE_PATH, "utf8");
  const sourceHash = createHash("sha256").update(markdown).digest("hex");
  const baseChunks = splitMarkdownIntoChunks(markdown);

  if (baseChunks.length === 0) {
    throw new Error("No se encontraron secciones ## en cv-knowledge.md");
  }

  if (autoMode && !apiKey && existsSync(INDEX_PATH)) {
    try {
      const existing = JSON.parse(readFileSync(INDEX_PATH, "utf8"));
      if (existing?.sourceHash === sourceHash && Array.isArray(existing?.chunks) && existing.chunks.length > 0) {
        writeIndexArtifacts(existing);
        return;
      }
    } catch {
      /* regenerar índice léxico actualizado */
    }
  }

  if (autoMode && existsSync(INDEX_PATH)) {
    try {
      const existing = JSON.parse(readFileSync(INDEX_PATH, "utf8"));
      if (
        existing?.hasEmbeddings &&
        existing?.sourceHash === sourceHash &&
        existing?.embeddingModel === embeddingModel &&
        existing?.dimensions === dimensions
      ) {
        writeIndexArtifacts(existing);
        console.log("RAG index ya actualizado (sin cambios en cv-knowledge.md).");
        return;
      }
    } catch {
      /* regenerar */
    }
  }

  let hasEmbeddings = false;
  const chunks = [];

  if (!lexicalOnly && apiKey) {
    console.log(
      `Generando embeddings (${embeddingModel}, ${dimensions} dims) para ${baseChunks.length} chunks...`
    );
    try {
      for (let i = 0; i < baseChunks.length; i += 1) {
        const c = baseChunks[i];
        const embedding = await embedText({
          apiKey,
          model: embeddingModel,
          text: c.content,
          title: c.title,
          task: "document",
          dimensions,
        });
        chunks.push({ ...c, embedding });
        process.stdout.write(`  [${i + 1}/${baseChunks.length}] ${c.id}\n`);
      }
      hasEmbeddings = true;
    } catch (err) {
      if (autoMode && !requireEmbeddings) {
        console.warn("Aviso RAG build --auto (usando fallback léxico):", err?.message || err);
        chunks.length = 0;
        for (const c of baseChunks) chunks.push({ ...c, embedding: null });
      } else {
        throw err;
      }
    }
  } else {
    if (requireEmbeddings) {
      throw new Error("Falta GEMINI_API_KEY para generar embeddings vectoriales.");
    }
    console.log(
      apiKey
        ? "Modo --lexical-only: guardando chunks sin vectores."
        : "Sin GEMINI_API_KEY: guardando índice estructurado listo para fallback léxico (ejecuta `npm run rag:build` con GEMINI_API_KEY para poblar vectores)."
    );
    for (const c of baseChunks) {
      chunks.push({ ...c, embedding: null });
    }
  }

  const output = {
    version: 1,
    generatedAt: new Date().toISOString(),
    sourceFile: "api/_data/cv-knowledge.md",
    sourceHash,
    embeddingModel: hasEmbeddings ? embeddingModel : null,
    dimensions: hasEmbeddings ? dimensions : 0,
    hasEmbeddings,
    chunkCount: chunks.length,
    chunks,
  };

  writeIndexArtifacts(output);
  console.log(
    `Índice guardado en api/_data/rag-index.{json,js} (${chunks.length} chunks, embeddings: ${hasEmbeddings ? "sí" : "no"}).`
  );
}

main().catch((err) => {
  console.error("Error construyendo índice RAG:", err?.message || err);
  process.exit(1);
});
