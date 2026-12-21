import { ExternalLink, ArrowUpRight, Github } from "lucide-react";
import RevealSection from "./RevealSection";
import imgGestionCitas from "@/assets/gestion_citas_api.webp";
import imgMegashop from "@/assets/megashop_nosql.webp";
import imgOmnitron from "@/assets/omnitron.webp";
import imgSoporte from "@/assets/Gestion_solicitudes.webp";
import imgBarberia from "@/assets/barberia.webp";
import imgRestaurant from "@/assets/restaurant.webp";
import imgPos from "@/assets/POs.webp";

const GITHUB_URL = "https://github.com/luisllatas-dev";

const PROJECTS = [
  {
    id: "gestion-citas-api",
    num: "01",
    featured: true,
    title: "Gestión de Citas Médicas API",
    description:
      "Web API REST en C# / .NET 10 para gestionar pacientes, médicos, especialidades, turnos y citas. Arquitectura por capas desacopladas, DTOs, 8 reglas de negocio (bloques de 20 min y control de cruces), manejo global de errores RFC 7807 y documentación interactiva con OpenAPI + Scalar.",
    tech: ["C#", ".NET 10", "OpenAPI", "Scalar", "RFC 7807"],
    image: imgGestionCitas,
    accent: "#00E5FF",
    glitch: false,
    tag: "API_REST_DOTNET",
    repoUrl: "https://github.com/luisllatas-dev/GestionCitasAPI",
  },
  {
    id: "megashop-nosql",
    num: "02",
    title: "Megashop — Arquitectura NoSQL Políglota",
    description:
      "Persistencia híbrida de alto rendimiento para e-commerce y delivery combinando MongoDB 7.0 (5 colecciones BSON con $jsonSchema y 14 índices) y Redis Stack (tracking GPS, caché de clientes y códigos OTP con TTL). Incluye 260 registros, Docker y simulador interactivo en línea.",
    tech: ["MongoDB", "Redis", "Docker", "JavaScript"],
    image: imgMegashop,
    accent: "#7C3AED",
    glitch: false,
    tag: "NOSQL_POLYGLOT",
    repoUrl: "https://github.com/luisllatas-dev/megashop-nosql-mongodb-redis",
    demoUrl: "https://luisllatas-dev.github.io/megashop-nosql-mongodb-redis/",
  },
  {
    id: "omnitron",
    num: "03",
    title: "Omnitron — Plataforma en Microservicios",
    description:
      "E-commerce multivertical de productos digitales contenerizado con Docker. Arquitectura de microservicios independientes (Auth, Catalog y Order & Payments) detrás de un Nginx API Gateway, MongoDB, pasarelas adaptadas y frontend SPA en React + Tailwind CSS.",
    tech: ["Node.js", "Express", "MongoDB", "Nginx", "React", "Docker"],
    image: imgOmnitron,
    accent: "#00E5FF",
    glitch: false,
    tag: "MICROSERVICES_APP",
    repoUrl: "https://github.com/luisllatas-dev/Proyecto_Omnitron",
  },
  {
    id: "soporte",
    num: "04",
    title: "Sistema de Soporte Técnico Empresarial",
    description:
      "Lideré y desarrollé este proyecto distribuido para gestionar el ciclo de vida de tickets de soporte técnico: creación, asignación, seguimiento de estados, observaciones, autenticación JWT con RBAC y notificaciones asíncronas con RabbitMQ.",
    tech: ["Java", "Spring Boot", "React", "MySQL", "RabbitMQ", "Docker"],
    image: imgSoporte,
    accent: "#7C3AED",
    glitch: true,
    tag: "SYSTEM_SUPPORT",
    repoUrl: "https://github.com/luisllatas-dev/sistema-soporte",
    demoUrl: "http://3.138.113.34/login",
  },
  {
    id: "barberia",
    num: "05",
    title: "MVP Barbería Clásica — Reservas",
    description:
      "Sistema full-stack de reservas para barbería con web pública y panel de gestión. Los clientes se registran, eligen servicio, barbero y hueco libre; el admin gestiona citas, catálogo, horarios y usuarios desde un dashboard con KPIs, gráficos y exportación CSV.",
    tech: ["TypeScript", "Next.js", "React", "Tailwind", "SQLite"],
    image: imgBarberia,
    accent: "#00E5FF",
    glitch: false,
    tag: "MVP_PROJECT",
    repoUrl: "https://github.com/luisllatas-dev/barberia-clasica-reservas",
  },
  {
    id: "pos",
    num: "06",
    title: "Sistema de Punto de Venta (POS)",
    description:
      "POS local para minimarket: inventario con código de barras y stock mínimo, caja con carrito y cobro en efectivo, tickets imprimibles e informes diarios de ventas.",
    tech: ["TypeScript", "React", "Node.js", "Express", "SQLite"],
    image: imgPos,
    accent: "#7C3AED",
    glitch: false,
    tag: "SYSTEM_POS",
    repoUrl: "https://github.com/luisllatas-dev/Sistema-de-Punto-de-Venta-para-Bodega",
  },
  {
    id: "vet",
    num: "07",
    title: "Sistema de Reservas de Restaurant",
    description:
      "Interfaz de usuario completa para la gestión de citas de restaurantes. UI/UX intuitiva que simplifica el agendamiento de citas, seguimiento de mesas y estados.",
    tech: ["JavaScript", "React", "Tailwind"],
    image: imgRestaurant,
    accent: "#00E5FF",
    glitch: false,
    tag: "FRONTEND_FULL",
  },
];

export default function Projects() {
  return (
    <section id="proyectos" className="relative py-24 lg:py-32 circuit-grid">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Module header */}
        <RevealSection>
          <div className="flex items-center gap-4 mb-16">
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[#00E5FF]">
              03
            </span>
            <span className="h-px flex-1 max-w-[60px] bg-[#00E5FF]/40" />
            <h2 className="font-mono-tech text-xs uppercase tracking-[0.3em] text-[#64748B]">
              Proyectos // Mission Logs
            </h2>
          </div>
        </RevealSection>

        <RevealSection delay={0.1}>
          <h3 className="font-heading text-3xl lg:text-5xl font-bold uppercase tracking-tight text-[#F0F4F8] mb-4 max-w-3xl">
            Problemas complejos,
            <br />
            <span className="text-[#00E5FF] text-glow-cyan">soluciones reales</span>
          </h3>
          <p className="text-lg text-[#64748B] max-w-2xl mb-16">
            Siete proyectos que demuestran capacidad analítica y técnica de extremo a extremo.
          </p>
        </RevealSection>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((p, idx) => (
            <RevealSection
              key={p.id}
              delay={0.08 * idx}
              className={p.featured ? "md:col-span-2" : ""}
            >
              <article
                className={`group relative h-full rounded-xl overflow-hidden border border-[#F0F4F8]/10 bg-[#08080A]/60 backdrop-blur-sm transition-all duration-500 ${
                  p.featured ? "grid md:grid-cols-12" : "flex flex-col"
                } ${p.glitch ? "glitch-hover" : ""}`}
                aria-describedby={`desc-${p.id}`}
              >
                {/* Thumbnail */}
                <div
                  className={`relative overflow-hidden ${
                    p.featured
                      ? "aspect-[16/10] md:aspect-auto md:min-h-[340px] md:col-span-7"
                      : "aspect-[16/10]"
                  }`}
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08080A]/80 via-transparent to-transparent z-[2]" />

                  {/* Project number */}
                  <div className="absolute top-4 left-4 z-[3]">
                    <span
                      className="font-heading text-5xl font-extrabold leading-none"
                      style={{ color: p.accent, opacity: 0.3 }}
                    >
                      {p.num}
                    </span>
                  </div>

                  {/* Status tag */}
                  <div className="absolute top-4 right-4 z-[3]">
                    <span
                      className="font-mono-tech text-[10px] uppercase tracking-widest px-2 py-1 rounded border"
                      style={{
                        borderColor: `${p.accent}40`,
                        color: p.accent,
                        backgroundColor: `${p.accent}10`,
                      }}
                    >
                      {p.tag}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div
                  className={`p-6 lg:p-7 flex flex-col justify-between ${
                    p.featured ? "md:col-span-5" : "flex-1"
                  }`}
                >
                  <div>
                    <h4
                      id={`desc-${p.id}`}
                      className="font-heading text-xl lg:text-2xl font-bold text-[#F0F4F8] mb-3 group-hover:text-[#00E5FF] transition-colors duration-300"
                    >
                      {p.title}
                    </h4>
                    <p className="text-[#94A3B8] leading-relaxed mb-5 text-[15px]">
                      {p.description}
                    </p>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-2">
                      {p.tech.map((t) => (
                        <span
                          key={t}
                          className="font-mono-tech text-xs text-[#64748B]"
                        >
                          <span style={{ color: p.accent }}>{"//"}</span> {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action links */}
                  <div className="mt-5 pt-4 border-t border-[#F0F4F8]/5 flex flex-wrap items-center gap-5">
                    {p.repoUrl && (
                      <a
                        href={p.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-wider text-[#94A3B8] hover:text-[#00E5FF] transition-colors duration-300"
                      >
                        <Github size={13} />
                        Código
                      </a>
                    )}
                    {p.demoUrl && (
                      <a
                        href={p.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-wider text-[#00E5FF] hover:text-[#F0F4F8] transition-colors duration-300"
                      >
                        Demo en vivo
                        <ExternalLink size={12} />
                      </a>
                    )}
                    <a
                      href="#contacto"
                      className="inline-flex items-center gap-1 font-mono-tech text-xs uppercase tracking-wider text-[#64748B] hover:text-[#00E5FF] transition-colors duration-300 ml-auto"
                    >
                      {p.repoUrl || p.demoUrl ? "Detalles" : "Solicitar detalles"}
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>

                {/* Glow border on hover */}
                <div
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ boxShadow: `inset 0 0 30px ${p.accent}15` }}
                />
              </article>
            </RevealSection>
          ))}
        </div>

        {/* More projects → GitHub */}
        <RevealSection delay={0.15}>
          <div className="mt-10 flex justify-end">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-widest text-[#00E5FF] text-glow-cyan hover:text-[#F0F4F8] transition-colors duration-300"
            >
              Mira aquí mis demás proyectos
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}