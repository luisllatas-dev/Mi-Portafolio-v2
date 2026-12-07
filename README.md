# Portafolio IA — Luis Llatas

Portafolio personal de Full Stack Developer & AI. Sitio estático con React + Vite + Tailwind.

## Stack

- **React 18** + **Vite 6**
- **Tailwind CSS** + shadcn/ui (solo los componentes que se usan)
- **Framer Motion** (animaciones de entrada)
- **Lucide React** (iconos)
- **React Router** (Home + 404)

## Requisitos

- Node.js 18+ (en Windows, `node` y `npm` en el PATH)

## Arranque local

```bash
npm install
npm run dev
```

Abre la URL que imprime Vite (normalmente `http://localhost:5173`).

## Scripts

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run dev:api` | API local del asistente RAG (`/api/chat`) |
| `npm run rag:build` | Genera `api/_data/rag-index.json` con embeddings de Gemini |
| `npm run rag:test` | Prueba recuperación RAG y respuesta de Nani en consola |
| `npm run build` | Actualiza el índice (si hay `GEMINI_API_KEY`) y compila `dist/` |
| `npm run preview` | Previsualiza el build |
| `npm run lint` | ESLint |

## Estructura

```
api/
  _data/
    cv-knowledge.md # CV actualizado y fichas técnicas de proyectos
    rag-index.json  # Índice vectorial local (chunks + embeddings)
  _lib/rag.js       # Motor RAG (chunking, similitud coseno, fallback léxico y Gemini REST)
  chat.js           # Endpoint serverless de Vercel (/api/chat)
src/
  assets/           # Imágenes (perfil_render.png, capturas WebP, etc.)
  components/
    portfolio/      # Secciones del sitio (Hero, About, Skills, Projects…)
    ui/             # Componentes UI (toaster, etc.)
    ScrollToTop.jsx
  lib/              # utils (cn) y PageNotFound
  hooks/            # use-mobile
  pages/Home.jsx    # Página principal
  App.jsx           # Router
  main.jsx
  index.css
```

## Asistente IA (RAG propio con Google Gemini)

1. Copia `.env.example` a `.env.local` y agrega tu `GEMINI_API_KEY` (obtenida en Google AI Studio).
2. Genera los embeddings vectoriales en `api/_data/rag-index.json`:

```bash
npm run rag:build
```

3. Arranca el backend local y el frontend en dos terminales:

```bash
npm run dev:api
npm run dev
```

## Contenido

Los datos del portafolio (bio, skills, proyectos, certificaciones, contacto) están en los componentes de `src/components/portfolio/`, y el conocimiento del chatbot en `api/_data/cv-knowledge.md`.

## Despliegue en Vercel

Configura `GEMINI_API_KEY` en **Vercel → Project Settings → Environment Variables** y despliega. Durante `npm run build`, si `GEMINI_API_KEY` está configurada, el script regenerará automáticamente los vectores en `api/_data/rag-index.json` cuando cambie el CV.

