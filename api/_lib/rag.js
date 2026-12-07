import { readFileSync } from "node:fs";

export const DEFAULT_CHAT_MODEL = process.env.GEMINI_CHAT_MODEL || "gemini-4-hydrogen";
export const DEFAULT_EMBEDDING_MODEL = process.env.GEMINI_EMBEDDING_MODEL || "gemini-embedding-2";
export const DEFAULT_EMBEDDING_DIMS = Number(process.env.RAG_EMBEDDING_DIMS || 768);
export const DEFAULT_TOP_K = Number(process.env.RAG_TOP_K || 4);

const GEMINI_API_BASE = "https://generativelanguage.googleapis.com/v1beta/models";

const SPANISH_STOPWORDS = new Set([
  "a", "al", "algo", "algunas", "algunos", "ante", "antes", "asi", "aun", "bajo",
  "como", "con", "contra", "cual", "cuales", "cuando", "de", "del", "desde", "donde",
  "el", "ella", "ellas", "ellos", "en", "entre", "era", "es", "esa", "esas", "ese",
  "esos", "esta", "estado", "estamos", "estan", "estar", "estas", "este", "esto",
  "estos", "fue", "fueron", "ha", "han", "has", "hasta", "hay", "he", "la", "las",
  "le", "les", "lo", "los", "mas", "me", "mi", "mis", "mucho", "muy", "ni", "no",
  "nos", "o", "os", "otra", "otro", "para", "pero", "por", "porque", "que", "quien",
  "quienes", "se", "sea", "ser", "si", "sin", "sobre", "sois", "somos", "son", "soy",
  "su", "sus", "te", "tiene", "tienen", "todo", "todos", "tu", "tus", "un", "una",
  "uno", "unos", "y", "ya", "yo",
  "the", "and", "for", "with", "about", "what", "which", "who", "how", "are", "is",
]);

let cachedIndex = null;

function slugify(input) {
  return String(input || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

/**
 * Divide un Markdown con encabezados `## ` en chunks semánticos limpios.
 * Si una sección supera `maxChars`, subdivide por párrafos conservando el título.
 */
export function splitMarkdownIntoChunks(markdown, maxChars = 1400) {
  const lines = String(markdown || "").replace(/\r\n/g, "\n").split("\n");
  const sections = [];
  let currentTitle = "Perfil General";
  let buffer = [];

  for (const line of lines) {
    if (line.startsWith("# ") && sections.length === 0 && buffer.length === 0) {
      continue;
    }
    if (line.startsWith("## ")) {
      const body = buffer.join("\n").trim();
      if (body) sections.push({ title: currentTitle, content: body });
      currentTitle = line.slice(3).trim();
      buffer = [];
    } else {
      buffer.push(line);
    }
  }
  const tail = buffer.join("\n").trim();
  if (tail) sections.push({ title: currentTitle, content: tail });

  const chunks = [];
  for (const sec of sections) {
    if (sec.content.length <= maxChars) {
      chunks.push({
        id: slugify(sec.title),
        title: sec.title,
        content: sec.content,
      });
      continue;
    }

    const paragraphs = sec.content.split(/\n{2,}/);
    let acc = "";
    let part = 1;
    for (const para of paragraphs) {
      if (acc && acc.length + para.length + 2 > maxChars) {
        chunks.push({
          id: `${slugify(sec.title)}-${part}`,
          title: `${sec.title} (parte ${part})`,
          content: acc.trim(),
        });
        part += 1;
        acc = para;
      } else {
        acc = acc ? `${acc}\n\n${para}` : para;
      }
    }
    if (acc.trim()) {
      chunks.push({
        id: part > 1 ? `${slugify(sec.title)}-${part}` : slugify(sec.title),
        title: part > 1 ? `${sec.title} (parte ${part})` : sec.title,
        content: acc.trim(),
      });
    }
  }

  return chunks;
}

export function l2Normalize(vec) {
  if (!Array.isArray(vec) || vec.length === 0) return [];
  let sumSq = 0;
  for (let i = 0; i < vec.length; i += 1) {
    sumSq += vec[i] * vec[i];
  }
  const norm = Math.sqrt(sumSq);
  if (!norm) return vec.slice();
  return vec.map((v) => Number((v / norm).toFixed(6)));
}

export function cosineSimilarity(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length === 0 || a.length !== b.length) {
    return 0;
  }
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i += 1) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom ? dot / denom : 0;
}

export function tokenize(text) {
  const normalized = String(text || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/c#/g, " csharp ")
    .replace(/\.net\s*10/g, " dotnet net10 ")
    .replace(/\.net/g, " dotnet ")
    .replace(/node\.js/g, " nodejs ")
    .replace(/next\.js/g, " nextjs ");

  return normalized
    .split(/[^a-z0-9]+/)
    .filter((tok) => tok.length >= 2 && !SPANISH_STOPWORDS.has(tok));
}

export function lexicalScore(query, docTitle, docContent) {
  const queryTokens = tokenize(query);
  if (queryTokens.length === 0) return 0;

  const titleTokens = tokenize(docTitle);
  const bodyTokens = tokenize(docContent);
  const titleSet = new Set(titleTokens);

  const freq = new Map();
  for (const t of bodyTokens) {
    freq.set(t, (freq.get(t) || 0) + 1);
  }

  let score = 0;
  const uniqueQuery = new Set(queryTokens);
  for (const qt of uniqueQuery) {
    if (titleSet.has(qt)) score += 2.5;
    const count = freq.get(qt) || 0;
    if (count > 0) {
      score += 1 + Math.min(count, 4) * 0.35;
    } else {
      // Stem-like prefix match for Spanish variations (contactarlo/contacto, proyecto/proyectos, tecnologias/tecnico)
      const allDocTokens = new Set([...freq.keys(), ...titleSet]);
      for (const bt of allDocTokens) {
        if (qt.length >= 5 && bt.length >= 5) {
          const prefixLen = Math.min(6, qt.length - 1, bt.length - 1);
          if (prefixLen >= 5 && qt.slice(0, prefixLen) === bt.slice(0, prefixLen)) {
            score += titleSet.has(bt) ? 1.4 : 0.75;
            break;
          }
        }
      }
    }
  }

  // Normalize roughly into [0, 1]
  return Math.min(1, score / (uniqueQuery.size * 2.5));
}

export function loadRagIndex() {
  if (cachedIndex) return cachedIndex;

  try {
    const raw = readFileSync(new URL("../_data/rag-index.json", import.meta.url), "utf8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed?.chunks) && parsed.chunks.length > 0) {
      cachedIndex = parsed;
      return cachedIndex;
    }
  } catch {
    // Fallback al Markdown directo si aún no existe rag-index.json
  }

  const md = readFileSync(new URL("../_data/cv-knowledge.md", import.meta.url), "utf8");
  cachedIndex = {
    version: 1,
    embeddingModel: null,
    dimensions: 0,
    hasEmbeddings: false,
    chunks: splitMarkdownIntoChunks(md).map((c) => ({ ...c, embedding: null })),
  };
  return cachedIndex;
}

export function clearRagIndexCache() {
  cachedIndex = null;
}

export async function embedText({
  apiKey,
  model = DEFAULT_EMBEDDING_MODEL,
  text,
  title = "",
  task = "query",
  dimensions = DEFAULT_EMBEDDING_DIMS,
}) {
  const isV2 = model.startsWith("gemini-embedding-2");
  const formattedText = isV2
    ? task === "document"
      ? `${title ? `title: ${title} | ` : ""}text: ${text}`
      : `task: search result | query: ${text}`
    : text;

  const body = {
    content: { parts: [{ text: formattedText }] },
    outputDimensionality: dimensions,
  };

  if (!isV2) {
    body.taskType = task === "document" ? "RETRIEVAL_DOCUMENT" : "RETRIEVAL_QUERY";
    if (task === "document" && title) {
      body.title = title;
    }
  }

  const url = `${GEMINI_API_BASE}/${encodeURIComponent(model)}:embedContent`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: JSON.stringify(body),
  });

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const msg = data?.error?.message || `Gemini embedContent HTTP ${res.status}`;
    throw new Error(msg);
  }

  const values = data?.embedding?.values;
  if (!Array.isArray(values) || values.length === 0) {
    throw new Error("Gemini embedContent devolvió un vector vacío");
  }
  return l2Normalize(values);
}

export async function retrieveContext({
  query,
  apiKey,
  embeddingModel = DEFAULT_EMBEDDING_MODEL,
  topK = DEFAULT_TOP_K,
}) {
  const index = loadRagIndex();
  const chunks = index.chunks || [];
  if (chunks.length === 0) {
    return { chunks: [], retrievalMode: "empty" };
  }

  const indexModel = index.embeddingModel || embeddingModel;
  const dims = index.dimensions || DEFAULT_EMBEDDING_DIMS;
  const hasVectors =
    Boolean(index.hasEmbeddings) &&
    chunks.every((c) => Array.isArray(c.embedding) && c.embedding.length === dims);

  let queryEmbedding = null;
  let retrievalMode = "lexical-fallback";

  if (hasVectors && apiKey) {
    try {
      queryEmbedding = await embedText({
        apiKey,
        model: indexModel,
        text: query,
        task: "query",
        dimensions: dims,
      });
      retrievalMode = "vector-hybrid";
    } catch (err) {
      console.warn("Embed query fallback to lexical:", err?.message || err);
    }
  }

  const scored = chunks.map((chunk) => {
    const lex = lexicalScore(query, chunk.title, chunk.content);
    if (queryEmbedding && Array.isArray(chunk.embedding)) {
      const sem = cosineSimilarity(queryEmbedding, chunk.embedding);
      return {
        chunk,
        score: sem * 0.85 + lex * 0.15,
        semantic: sem,
        lexical: lex,
      };
    }
    return {
      chunk,
      score: lex,
      semantic: 0,
      lexical: lex,
    };
  });

  scored.sort((a, b) => b.score - a.score);

  const selected = scored.slice(0, Math.max(1, topK)).map((item) => ({
    id: item.chunk.id,
    title: item.chunk.title,
    content: item.chunk.content,
    score: Number(item.score.toFixed(4)),
  }));

  // Garantiza que los datos básicos de identidad/contacto estén siempre accesibles
  const profileChunk = chunks.find((c) => c.id.startsWith("datos-personales"));
  if (profileChunk && !selected.some((c) => c.id === profileChunk.id)) {
    selected.push({
      id: profileChunk.id,
      title: profileChunk.title,
      content: profileChunk.content,
      score: 0,
    });
  }

  return { chunks: selected, retrievalMode };
}

function buildSystemInstruction(contextChunks) {
  const contextText = contextChunks
    .map((c) => `[Fuente: ${c.title}]\n${c.content}`)
    .join("\n\n---\n\n");

  return [
    "Eres Nani, el asistente virtual oficial del portafolio de Luis Eduardo Llatas Mundaca (Full Stack Developer & IA en Chiclayo, Perú).",
    "Responde de forma clara, amable, precisa y profesional en español (o en el idioma en que pregunte el usuario), manteniendo las respuestas concisas (idealmente 1 a 3 párrafos breves o lista con viñetas).",
    "REGLAS ESTRICTAS DE RAG:",
    "1. Basa tu respuesta ÚNICAMENTE en los fragmentos de <contexto_recuperado>. No inventes fechas, empresas, enlaces, certificaciones ni tecnologías que no aparezcan en el contexto.",
    "2. Si preguntan por proyectos recientes o últimos proyectos, prioriza los más actuales (Gestión de Citas Médicas API en .NET 10, Megashop NoSQL con MongoDB+Redis, Omnitron en microservicios) junto con enlaces verificables presentes en el contexto.",
    "3. Si la información solicitada no está en el contexto recuperado, dilo con honestidad y sugiere contactar directamente a Luis (luiseduardollatas@gmail.com, LinkedIn o GitHub).",
    "",
    "<contexto_recuperado>",
    contextText,
    "</contexto_recuperado>",
  ].join("\n");
}

function normalizeContentsForGemini(messages) {
  const recent = messages
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
    .slice(-8)
    .map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      text: m.content.trim().slice(0, 2000),
    }));

  // Gemini requiere que `contents` inicie con rol `user`
  while (recent.length > 0 && recent[0].role !== "user") {
    recent.shift();
  }

  // Fusiona turnos consecutivos del mismo rol para mantener alternancia user/model
  const merged = [];
  for (const item of recent) {
    const prev = merged[merged.length - 1];
    if (prev && prev.role === item.role) {
      prev.parts[0].text += `\n${item.text}`;
    } else {
      merged.push({ role: item.role, parts: [{ text: item.text }] });
    }
  }

  return merged;
}

export async function generateGeminiAnswer({
  apiKey,
  model = DEFAULT_CHAT_MODEL,
  messages,
  contextChunks,
  thinkingLevel = process.env.GEMINI_THINKING_LEVEL || "low",
}) {
  const contents = normalizeContentsForGemini(messages);
  if (contents.length === 0) {
    throw new Error("No hay mensajes válidos de usuario para enviar a Gemini");
  }

  const generationConfig = {
    maxOutputTokens: 1024,
  };
  if (model.startsWith("gemini-4")) {
    generationConfig.thinkingConfig = { thinkingLevel };
  }

  const url = `${GEMINI_API_BASE}/${encodeURIComponent(model)}:generateContent`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: buildSystemInstruction(contextChunks) }],
      },
      contents,
      generationConfig,
    }),
  });

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const msg = data?.error?.message || `Gemini generateContent HTTP ${res.status}`;
    throw new Error(msg);
  }

  const parts = data?.candidates?.[0]?.content?.parts || [];
  const reply = parts
    .filter((p) => typeof p?.text === "string" && p.text.trim() && !p.thought)
    .map((p) => p.text.trim())
    .join("\n")
    .trim();

  if (!reply) {
    throw new Error("Gemini no devolvió texto de respuesta");
  }

  return reply;
}
