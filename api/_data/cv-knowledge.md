# Base de Conocimiento — CV y Portafolio de Luis Eduardo Llatas Mundaca

## Datos Personales, Perfil Profesional y Contacto
- **Nombre completo:** Luis Eduardo Llatas Mundaca
- **Rol:** Desarrollador Web Full Stack & IA (Full Stack Developer)
- **Ubicación:** Chiclayo, Perú (disponible para trabajo remoto e híbrido)
- **Teléfono / WhatsApp:** +51 933 863 899
- **Correo electrónico:** luiseduardollatas@gmail.com
- **Portafolio web:** https://luiseduardo.online/
- **GitHub:** https://github.com/luisllatas-dev
- **LinkedIn:** https://www.linkedin.com/in/eduardollatas
- **Resumen profesional:** Estudiante destacado (Quinto Superior) de la carrera de Gestión de Sistemas de Información en ZEGEL IPAE (egreso estimado: diciembre 2027), con trayectoria previa en consultoría comercial, lo que le permite comprender rápidamente la lógica operativa de las empresas y traducirla en sistemas eficientes. Desarrolla soluciones completas de extremo a extremo: interfaces modernas en React, Next.js y Angular; APIs REST y arquitecturas de microservicios con C# / .NET 10, Java / Spring Boot y Node.js / Express; persistencia en bases de datos SQL (MySQL, SQL Server, Oracle DB, SQLite) y NoSQL (MongoDB, Redis); contenerización con Docker y flujos asistidos por agentes de IA.

## Educación y Formación Académica
- **Institución:** ZEGEL IPAE (Chiclayo, Perú)
- **Carrera:** Tecnología Superior en Gestión de Sistemas de Información
- **Rendimiento académico:** Quinto Superior, con proyectos académicos calificados con notas sobresalientes y reconocimiento docente.
- **Egreso estimado:** Diciembre de 2027
- **Áreas de formación:** Análisis y diseño orientado a objetos (UML, metodología RUP), ingeniería de requisitos, modelado de bases de datos relacionales y NoSQL, redes e infraestructura (Cisco CCNA), ciberseguridad, desarrollo de software y consultoría tecnológica empresarial.

## Stack Tecnológico y Habilidades Técnicas — Frontend, Backend y Bases de Datos
- **Stack tecnológico completo:** tecnologías modernas para desarrollo web Full Stack, APIs REST, microservicios y bases de datos.
- **Frontend:** TypeScript, JavaScript (ES6+), React (18 y 19), Next.js (16 / App Router), Angular (17), Tailwind CSS, Bootstrap 5, HTML5 semántico, CSS3.
- **Backend y APIs:** C# / .NET 10 (ASP.NET Core Web API, arquitectura por capas, DTOs, middleware RFC 7807, OpenAPI + Scalar), Java 21 / Spring Boot 3.4 (Spring Security 6, Spring Data JPA / Hibernate, JWT, RBAC), Node.js, Express, Python (FastAPI, PyQt5).
- **Bases de Datos y Modelado:** SQL Server, MySQL, Oracle DB, SQLite (`better-sqlite3`, Drizzle ORM, `node:sqlite`), MongoDB (Atlas, Compass, validación `$jsonSchema`, índices B-Tree compuestos), Redis Stack (caché en memoria RAM, hashes, strings, expiración automática `TTL`), CA ERwin Data Modeler.

## Stack Tecnológico y Habilidades Técnicas — Arquitectura, Redes, DevOps e IA
- **Arquitectura y DevOps:** Microservicios, API Gateway con Nginx, mensajería asíncrona con RabbitMQ, Docker y Docker Compose, Kubernetes (manifiestos y aprendizaje continuo), Vercel, Git, GitHub, Postman, Swagger / OpenAPI / Scalar, Figma.
- **Análisis, Diseño y Redes:** Programación Orientada a Objetos (POO), Metodología RUP, Diagramas UML (Clases, Secuencia), Ingeniería de Requisitos, Fundamentos de Networking (CCNA), enrutamiento básico, subnetting, Cisco Packet Tracer, soporte técnico TI (IT Essentials).
- **Inteligencia Artificial y Agentes:** Claude Code, OpenCode, Antigravity, GitHub Copilot, MCP (Model Context Protocol), Google Gemini API, OpenAI API, Prompt Engineering y desarrollo de sistemas RAG (Retrieval-Augmented Generation).

## Resumen de Últimos Proyectos de GitHub (2026)
Los últimos proyectos más recientes publicados por Luis en GitHub (https://github.com/luisllatas-dev) y destacados en su portafolio son:
1. **Gestión de Citas Médicas API (`GestionCitasAPI`, Dic 2026):** Web API REST en **C# / .NET 10** con arquitectura por capas, 8 reglas de negocio, middleware global RFC 7807 y documentación interactiva OpenAPI + Scalar (https://github.com/luisllatas-dev/GestionCitasAPI).
2. **Megashop — Arquitectura NoSQL Políglota (`megashop-nosql-mongodb-redis`, Dic 2026):** Persistencia híbrida con **MongoDB 7.0** (5 colecciones BSON con `$jsonSchema` y 14 índices) y **Redis Stack 7.2** con TTL (tracking GPS y OTP), 260 registros, Docker y demo interactiva en GitHub Pages (https://luisllatas-dev.github.io/megashop-nosql-mongodb-redis/).
3. **Omnitron — Plataforma E-Commerce en Microservicios (`Proyecto_Omnitron`, Nov 2026):** Microservicios en **Node.js / Express**, **MongoDB**, **Nginx API Gateway**, **React + Tailwind CSS** y Docker Compose con entrega protegida en Google Drive (https://github.com/luisllatas-dev/Proyecto_Omnitron).
4. **Proyectos previos destacados en el portafolio:** Sistema de Soporte Técnico Empresarial (`sistema-soporte`, Java / Spring Boot / RabbitMQ — demo en vivo: http://3.138.113.34/login), MVP Barbería Clásica (`barberia-clasica-reservas`, Next.js / TypeScript / SQLite), Sistema de Punto de Venta POS (`Sistema-de-Punto-de-Venta-para-Bodega`, React / Node.js / SQLite) y Sistema de Reservas de Restaurant.

## Proyecto 01: Gestión de Citas Médicas API (.NET 10 / C#)
- **Repositorio GitHub:** https://github.com/luisllatas-dev/GestionCitasAPI
- **Stack técnico:** C#, .NET 10, ASP.NET Core Web API, OpenAPI, Scalar (`Scalar.AspNetCore`), RFC 7807 (`ProblemDetails`).
- **Descripción:** Web API REST para la gestión integral de citas médicas (especialidades, pacientes, médicos, programaciones de turnos y citas).
- **Arquitectura y decisiones técnicas:**
  - Arquitectura por capas desacopladas (`Controllers`, `Services`, `Models`, `Middlewares`) con inyección de dependencias y DTOs tipados.
  - Almacén en memoria sincronizado (`Singleton` thread-safe mediante `lock`) y carga inicial de datos de prueba.
  - **8 reglas de negocio implementadas:** unicidad de DNI, CMP y especialidad (`409 Conflict`); coherencia médico-especialidad; programación válida (turnos futuros, duración mínima de 20 min, sin cruces); registros activos; bloques exactos de 20 minutos y endpoint de disponibilidad dinámica (`GET /api/programaciones/{id}/disponibilidad`); prevención de citas simultáneas; reprogramación y cancelación lógica con `PATCH /api/citas/{id}/cancelacion`; protección de integridad referencial.
  - Middleware global de excepciones bajo el estándar **RFC 7807 (`ProblemDetails`)** para códigos `400`, `404`, `409` y `500`, además de portal interactivo **OpenAPI + Scalar** en `/scalar/v1`.

## Proyecto 02: Megashop — Arquitectura NoSQL Políglota (MongoDB + Redis)
- **Repositorio GitHub:** https://github.com/luisllatas-dev/megashop-nosql-mongodb-redis
- **Demo web interactiva (GitHub Pages):** https://luisllatas-dev.github.io/megashop-nosql-mongodb-redis/
- **Stack técnico:** MongoDB 7.0 (WiredTiger), Redis Stack 7.2, Docker Compose, JavaScript, PowerShell, HTML/CSS/JS.
- **Descripción:** Arquitectura híbrida de persistencia políglota diseñada para reemplazar hojas de cálculo operativas en la plataforma de e-commerce y delivery Megashop.
- **Detalles técnicos:**
  - **260 registros de prueba distribuidos:** 230 documentos BSON en MongoDB y 30 claves en memoria RAM en Redis.
  - **MongoDB:** 5 colecciones validadas con `$jsonSchema` (`clientes`, `productos`, `repartidores`, `pedidos`, `resenas_incidencias`) y 14 índices B-Tree (regla ESR / `IXSCAN`), combinando referencias y subdocumentos polimórficos/embebidos (snapshots de `items[]` e `historial_estados[]`).
  - **Redis:** claves con expiración automática (`TTL`) y política `allkeys-lru` para tracking GPS en vivo (`pedido:tracking:PED-*`, TTL 24h), caché de clientes críticos (`cliente:critico:CLI-*`, TTL 1h) y códigos PIN/OTP de entrega (`pedido:otp:PED-*`, TTL 30m) con latencias sub-milisegundo (`< 0.5 ms`).
  - Orquestación completa con Docker Compose, scripts de inicio/limpieza en 1 clic y presentación web interactiva con simulador de consola `mongosh` y `redis-cli`.

## Proyecto 03: Omnitron — Plataforma E-Commerce en Microservicios
- **Repositorio GitHub:** https://github.com/luisllatas-dev/Proyecto_Omnitron
- **Stack técnico:** Node.js, Express, MongoDB, Nginx API Gateway, React 18, Vite, Tailwind CSS, JWT, Docker, Docker Compose.
- **Descripción:** Tienda multivertical de productos digitales (Cursos, Videojuegos y Software) con entrega inmediata de contenido mediante enlaces protegidos de Google Drive.
- **Arquitectura:**
  - **API Gateway (Nginx `:8080`):** proxy inverso unificado para la SPA frontend (`/`) y los microservicios (`/api/*`).
  - **Microservicios independientes:** `auth-service` (`:4001`, registro/login JWT y roles `client`/`admin`), `catalog-service` (`:4002`, jerarquía de categorías, temarios y protección `select: false` en URLs de Drive) y `order-payment-service` (`:4003`, carrito, órdenes y desbloqueo de descargas solo en órdenes pagadas `PAID`).
  - **Pasarelas de pago:** adaptadores para PayPal, Mercado Pago e IziPay (Perú con Yape/Plin), más simulador de pagos para desarrollo.
  - **Frontend React:** SPA con temas dinámicos según vertical, carrito flotante persistente en `localStorage` con sincronización al iniciar sesión y panel de administración.

## Proyecto 04: Sistema de Gestión de Solicitudes de Soporte Técnico (Java / Spring Boot)
- **Repositorio principal:** https://github.com/luisllatas-dev/sistema-soporte
- **Demo en vivo:** http://3.138.113.34/login
- **Microservicios relacionados:** `frontend_solicitudes_app` (React 18), `microservicio_auth_service` (Spring Security), `microservicio_notification_service`.
- **Stack técnico:** Java 21, Spring Boot 3.4, Spring Security 6, Spring Data JPA / Hibernate, MySQL, SQL Server, JWT, BCrypt, RabbitMQ, React 18, Docker, Docker Compose, Kubernetes.
- **Descripción:** Proyecto liderado y desarrollado por Luis para gestionar el ciclo completo de tickets de soporte técnico: creación, asignación, seguimiento de estados, observaciones, control de usuarios y notificaciones.
- **Logros e impacto:**
  - Arquitectura backend distribuida con `auth-service` independiente y bases de datos separadas por servicio.
  - Autenticación stateless con **JWT**, encriptación con **BCrypt** y control de acceso basado en roles (**RBAC**: admin, técnico, cliente).
  - Comunicación asíncrona de eventos mediante **RabbitMQ** y contenerización con **Docker** y manifiestos de **Kubernetes**.
  - Aplicación de patrones de diseño (`DAO`, `Singleton`), logrando reducir el tiempo de asignación de tickets en un **40%**.

## Proyecto 05: MVP Barbería Clásica — Sistema de Reservas
- **Repositorio GitHub:** https://github.com/luisllatas-dev/barberia-clasica-reservas
- **Stack técnico:** TypeScript, Next.js 16 (App Router), React, Tailwind CSS, SQLite (`better-sqlite3`), Drizzle ORM, JWT con cookies HTTP-only (`jose`).
- **Descripción:** Sistema full-stack de reservas de citas para barbería con web pública, registro/login de clientes y panel administrativo.
- **Funcionalidades:**
  - Reserva en huecos de 15 minutos validando que un barbero no tenga citas solapadas.
  - Flujos de cliente (`/registro`, `/login`, `/reservar`, `/mis-citas`, `/cancelar` por código).
  - Panel de administración (`/admin`) con dashboard de KPIs, comparativa mensual, gráficos de volumen/estados, CRUD de servicios, barberos y horarios semanales, y exportación a CSV.

## Proyecto 06: Sistema de Punto de Venta (POS) para Bodega / Minimarket
- **Repositorio GitHub:** https://github.com/luisllatas-dev/Sistema-de-Punto-de-Venta-para-Bodega
- **Stack técnico:** TypeScript, React, Vite, Node.js, Express, SQLite (`node:sqlite` nativo).
- **Descripción:** Sistema POS local de caja única diseñado para bodegas y minimarkets en Perú (moneda `S/` y zona horaria `America/Lima`).
- **Módulos:** Caja con búsqueda por nombre o código de barras, carrito, cálculo de vuelto e impresión de tickets; gestión de productos y alertas de stock mínimo; historial de ventas del día; reportes diarios y top de productos.

## Proyectos Frontend, Académicos (EFSRT) y Otros Desarrollos
- **Sistema de Citas Veterinarias (`Sistema_Veterinaria`):** SPA modular construida en **Angular 17**, TypeScript, HTML5, CSS3 y Bootstrap 5 con 18 componentes reutilizables y Lazy Loading, reduciendo el tiempo de carga en un **35%**. (https://github.com/luisllatas-dev/Sistema_Veterinaria)
- **Don Mamino y Reservas de Restaurant (`Don_Mamino_Project`):** Sistema web de 3 capas (React, Vite, Tailwind CSS, Node.js/Express, MySQL) y desarrollo de interfaces reactivas para gestión de reservas de mesas en tiempo real. (https://github.com/luisllatas-dev/Don_Mamino_Project)
- **Sistema de Gestión de Cursos y Usuarios (`Sistema_Gestion_Cursos_usuarios`):** Plataforma educativa con control de acceso por roles, reportes y administración de cursos. (https://github.com/luisllatas-dev/Sistema_Gestion_Cursos_usuarios)
- **Sistema de Gestión Empresarial Corporativo (EFSRT — Equipo de 5 integrantes):** Levantamiento de requisitos y modelado de arquitectura UML bajo metodología **RUP**, optimizando 4 procesos operativos críticos y reduciendo los tiempos de respuesta administrativa en un **25%**.
- **CRM — Gestión de Relaciones con Clientes (EFSRT 1):** Automatización de embudo de ventas y seguimiento comercial con HTML5, CSS3 y Tailwind CSS; centralizó más de 500 prospectos con una mejora estimada del **15%** en conversión de leads.
- **Sistema de Inventario y Ventas de Escritorio (Python + PyQt5):** Aplicación de escritorio estructurada con Grid Layouts que redujo en un **50%** los errores de cálculo y registro manual; obtuvo la calificación máxima del curso (**20/20**).
- **Portafolio Web v2 (`Mi-Portafolio-v2`):** Sitio en React 18, Vite, Tailwind CSS, Framer Motion y Vercel Serverless con el asistente de IA **Nani** basado en RAG propio con Google Gemini. (https://github.com/luisllatas-dev/Mi-Portafolio-v2)

## Certificaciones Verificadas
- **Curso Profesional de Angular** — Código Facilito (Julio 2026)
- **Desarrollo con IA: Programa con Agentes** — Big School (Junio 2026)
- **CCNA: Introduction to Networks** — Cisco Networking Academy (Febrero 2026)
- **CSS desde Cero** — Midudev (Noviembre 2025)
- **Tailwind desde Cero** — Midudev (Septiembre 2025)
- **GitHub Foundations** — GitHub (2025)
- **Intermediate SQL** — DataCamp (2025)
- **IT Essentials (Soporte TI)** — Cisco Networking Academy (Marzo 2025)
- **Introduction to Packet Tracer** — Cisco Networking Academy (Marzo 2025)
- **Prompt Engineering** — Coursera

## Idiomas y Disponibilidad
- **Español:** Nativo.
- **Inglés:** Básico, en aprendizaje activo orientado a documentación técnica y entornos profesionales.
- **Disponibilidad:** Disponible para oportunidades laborales Full Stack (Junior / Trainee / Practicante o Freelance), proyectos de desarrollo web, APIs REST, automatización e integración con IA en modalidad remota (desde Chiclayo, Perú) o presencial/híbrida local.
