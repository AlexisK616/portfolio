export type Lang = "en" | "es";

export const t = {
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      skills: "Skills",
      architecture: "Architecture",
      projects: "Projects",
      contact: "Contact",
      hire: "Hire Me",
    },
    hero: {
      badge: "Available for opportunities · Argentina",
      headline1: "Building scalable",
      headline2: "backend systems",
      headline3: "for enterprise and",
      headline4: "banking platforms.",
      sub: "SSR Backend Engineer specializing in Java & Spring Boot — building production-grade microservices, distributed systems, and high-availability APIs for critical banking infrastructure.",
      cta1: "View Experience",
      cta2: "Contact Me",
      scroll: "scroll",
      metrics: [
        { value: "4+", label: "Years Experience" },
        { value: "Enterprise", label: "Systems" },
        { value: "Microservices", label: "Architecture" },
        { value: "Banking", label: "Applications" },
      ],
    },
    about: {
      tag: "About Me",
      heading: "Backend engineer building systems that can't fail.",
      p1: "I'm Alexis Kremis, a Semi-Senior Backend Java Engineer based in Argentina with hands-on experience in banking and enterprise-grade systems where downtime is measured in millions.",
      p1_name: "Alexis Kremis",
      p1_loc: "Argentina",
      p2: "My work revolves around microservices architecture using Spring Boot — designing APIs, integrating async messaging via RabbitMQ, and ensuring systems remain observable under production load. I've worked directly on critical banking infrastructure at BBVA, where reliability and correctness are non-negotiable.",
      p2_arch: "microservices architecture",
      p2_bank: "critical banking infrastructure",
      p3: "I care about pragmatic engineering: clean, testable code; systems that are easy to operate and reason about at 3am during an incident. Not over-engineered, not fragile — resilient by design.",
      p3_key: "pragmatic engineering",
      pillars: [
        {
          title: "Backend Architecture",
          desc: "Designing scalable microservices using Spring Boot, following DDD and clean architecture principles for maintainability.",
        },
        {
          title: "Performance Optimization",
          desc: "Profiling and tuning JVM applications, query optimization in SQL/PL/SQL, and reducing latency in high-throughput systems.",
        },
        {
          title: "Critical Systems",
          desc: "Banking and enterprise platforms that demand five-nines availability. Production incident management and root-cause resolution.",
        },
        {
          title: "Distributed Systems",
          desc: "Event-driven architectures with RabbitMQ, async messaging patterns, saga orchestration, and inter-service communication.",
        },
        {
          title: "Production Observability",
          desc: "Log aggregation and monitoring with Kibana/ELK stack. Alert configuration, incident response, and post-mortem analysis.",
        },
        {
          title: "Legacy Modernization",
          desc: "Migrating monolithic enterprise systems to microservices without disrupting production — incremental, risk-managed decomposition.",
        },
      ],
    },
    experience: {
      tag: "Career",
      heading: "Professional Experience",
      sub: "Building production systems across banking, enterprise, and product companies — with a focus on backend reliability and scalable architecture.",
      type_banking: "Full-time · Banking",
      type_enterprise: "Full-time · Enterprise",
      type_product: "Full-time · Product",
      type_academy: "Traineeship · Academy",
      jobs: [
        {
          company: "Tecnosoftware / BBVA",
          role: "Semi-Senior Backend Developer",
          period: "2022 — Present",
          type: "Full-time · Banking",
          description:
            "Backend development and production support for BBVA's internal banking platforms. Working within a microservices ecosystem serving millions of banking transactions daily.",
          achievements: [
            "Developed and maintained critical banking microservices handling financial transactions at scale",
            "Resolved production incidents with P1 SLA compliance, minimizing downtime in live banking operations",
            "Optimized PL/SQL stored procedures, reducing batch processing time by ~35%",
            "Implemented async event-driven flows using RabbitMQ for non-blocking transaction processing",
            "Integrated Kibana dashboards for real-time observability and incident alerting",
            "Participated in legacy system modernization, migrating monolithic modules to Spring Boot microservices",
          ],
        },
        {
          company: "Adistec",
          role: "Backend Developer",
          period: "2021 — 2022",
          type: "Full-time · Enterprise",
          description:
            "Enterprise backend development for a technology distributor with regional presence across Latin America, building internal platform integrations and automation services.",
          achievements: [
            "Built REST API integrations between internal enterprise systems and third-party providers",
            "Designed and deployed microservices for inventory and order management workflows",
            "Improved deployment pipelines with Docker containerization, reducing environment inconsistencies",
            "Collaborated cross-functionally with frontend and operations teams on system integrations",
            "Contributed to API documentation and technical specifications for partner integrations",
          ],
        },
        {
          company: "Search Rebel",
          role: "Full Stack Developer",
          period: "2020 — 2021",
          type: "Full-time · Product",
          description:
            "Full-stack development on a product platform leveraging graph database technology (Neo4j) for intelligent content discovery and search engine optimization.",
          achievements: [
            "Built graph-based content recommendation engine using Neo4j, improving discovery metrics",
            "Developed React frontend components and integrated with Spring Boot backend APIs",
            "Designed graph data models for complex relational content structures in Neo4j",
            "Built and maintained REST APIs consumed by web and mobile clients",
            "Contributed to end-to-end feature delivery from backend services to UI implementation",
          ],
        },
        {
          company: "Alkemy",
          role: "Backend Developer (Trainee → Junior)",
          period: "2019 — 2020",
          type: "Traineeship · Academy",
          description:
            "Intensive backend engineering academy program with real-project delivery. Built and shipped production-ready REST APIs and backend services under mentorship.",
          achievements: [
            "Completed Alkemy's backend engineering bootcamp with real-world project delivery",
            "Built production REST APIs with Spring Boot and Hibernate ORM from the ground up",
            "Adopted Agile/Scrum workflow including sprint planning, code reviews, and retrospectives",
            "Developed strong foundations in Java, OOP patterns, and layered backend architecture",
            "Deployed applications using Git workflows and CI/CD basics",
          ],
        },
      ],
    },
    skills: {
      tag: "Expertise",
      heading: "Technical Skills",
      sub: "Proficiency across the backend stack — from JVM internals to distributed messaging and production observability.",
      categories: [
        { label: "Backend" },
        { label: "Cloud & DevOps" },
        { label: "Frontend" },
        { label: "Databases" },
        { label: "Observability" },
      ],
    },
    architecture: {
      tag: "System Design",
      heading: "Microservices Architecture",
      sub: "A typical banking microservices topology — the kind of system I design, build, and operate in production.",
      layers: [
        { label: "Client Layer" },
        { label: "API Gateway" },
        { label: "Microservices (Spring Boot)" },
        { label: "Async Messaging" },
        { label: "Data Layer" },
      ],
      annotations: [
        { label: "Sync communication", value: "REST / HTTP" },
        { label: "Async messaging", value: "AMQP / RabbitMQ" },
        { label: "Service discovery", value: "Eureka / Consul" },
      ],
    },
    projects: {
      tag: "Work",
      heading: "Featured Projects",
      sub: "Enterprise-scale systems built for production — banking, distributed messaging, infrastructure, and observability.",
      items: [
        {
          title: "Banking Transaction Orchestrator",
          description:
            "Distributed transaction processing service handling debit/credit operations with idempotency guarantees, SAGA pattern for distributed transactions, and PL/SQL stored procedures for atomic banking operations.",
          type: "Banking · Production",
          metrics: ["10K+ txn/min", "99.99% uptime", "< 50ms p99"],
        },
        {
          title: "Async Event Processing Platform",
          description:
            "Event-driven microservice platform using RabbitMQ for decoupled inter-service communication. Implements dead-letter queues, retry policies, and consumer groups for reliable message delivery.",
          type: "Distributed Systems",
          metrics: ["50+ consumers", "Zero message loss", "DLQ + retry"],
        },
        {
          title: "Microservices API Gateway",
          description:
            "Spring Cloud Gateway configuration with JWT authentication, rate limiting, circuit breakers via Resilience4j, and centralized logging. Routes traffic across 8+ downstream microservices.",
          type: "Infrastructure",
          metrics: ["8 microservices", "Rate limiting", "Circuit breaker"],
        },
        {
          title: "Enterprise Integration Platform",
          description:
            "Backend integration layer connecting enterprise CRM, inventory, and billing systems via REST APIs and async queues. Handles data normalization, transformation, and error recovery across heterogeneous systems.",
          type: "Enterprise",
          metrics: ["12+ integrations", "ETL pipelines", "Retry policies"],
        },
        {
          title: "Observability & Incident Dashboard",
          description:
            "ELK stack integration with structured logging across all microservices. Custom Kibana dashboards for real-time transaction monitoring, error rate tracking, and P1 incident alerting.",
          type: "Observability",
          metrics: ["MTTR < 10min", "Real-time alerts", "P1 SLA"],
        },
        {
          title: "Graph-Based Recommendation Engine",
          description:
            "Content discovery service using Neo4j graph database for relationship-based recommendations. Built with Spring Boot, exposes a REST API for real-time graph traversal queries.",
          type: "Product",
          metrics: ["Graph traversal", "Real-time", "Cypher queries"],
        },
      ],
    },
    contact: {
      tag: "Get In Touch",
      heading: "Let's work together",
      sub: "I'm open to SSR backend roles on Java/Spring Boot ecosystems, especially in banking, fintech, and enterprise platforms. Reach out directly or connect on LinkedIn.",
      location: "Buenos Aires, Argentina · Open to remote",
      download: "Download CV",
    },
    footer: {
      status: "Open to opportunities",
    },
    code: {
      tag: "Code Sample",
      heading: "Production-grade Java service",
      sub: "Typical pattern: transactional service layer with domain validation, async event publishing, and structured logging.",
    },
    contribution: {
      title: "Contribution Activity",
      subtitle: "Last 12 months · commits, PRs, reviews",
      less: "Less",
      more: "More",
    },
  },

  es: {
    nav: {
      about: "Sobre mí",
      experience: "Experiencia",
      skills: "Skills",
      architecture: "Arquitectura",
      projects: "Proyectos",
      contact: "Contacto",
      hire: "Contratame",
    },
    hero: {
      badge: "Disponible para oportunidades · Argentina",
      headline1: "Construyendo sistemas",
      headline2: "backend escalables",
      headline3: "para plataformas enterprise",
      headline4: "y bancarias.",
      sub: "Ingeniero Backend SSR especializado en Java & Spring Boot — construyendo microservicios de nivel productivo, sistemas distribuidos y APIs de alta disponibilidad para infraestructura bancaria crítica.",
      cta1: "Ver Experiencia",
      cta2: "Contactame",
      scroll: "scroll",
      metrics: [
        { value: "4+", label: "Años de experiencia" },
        { value: "Enterprise", label: "Sistemas" },
        { value: "Microservicios", label: "Arquitectura" },
        { value: "Bancario", label: "Aplicaciones" },
      ],
    },
    about: {
      tag: "Sobre mí",
      heading: "Ingeniero backend construyendo sistemas que no pueden fallar.",
      p1: "Soy Alexis Kremis, un Ingeniero Backend Java Semi-Senior radicado en Argentina con experiencia práctica en sistemas bancarios y enterprise donde el downtime se mide en millones.",
      p1_name: "Alexis Kremis",
      p1_loc: "Argentina",
      p2: "Mi trabajo gira en torno a la arquitectura de microservicios usando Spring Boot — diseñando APIs, integrando mensajería async con RabbitMQ, y asegurando que los sistemas sean observables bajo carga productiva. Trabajé directamente en infraestructura bancaria crítica en BBVA, donde la confiabilidad y exactitud son innegociables.",
      p2_arch: "arquitectura de microservicios",
      p2_bank: "infraestructura bancaria crítica",
      p3: "Me importa la ingeniería pragmática: código limpio y testeable; sistemas fáciles de operar y entender a las 3am durante un incidente. No sobre-diseñado, no frágil — resiliente por diseño.",
      p3_key: "ingeniería pragmática",
      pillars: [
        {
          title: "Arquitectura Backend",
          desc: "Diseño de microservicios escalables con Spring Boot, siguiendo principios de DDD y arquitectura limpia para mayor mantenibilidad.",
        },
        {
          title: "Optimización de Performance",
          desc: "Profiling y tuning de aplicaciones JVM, optimización de queries SQL/PL/SQL y reducción de latencia en sistemas de alto throughput.",
        },
        {
          title: "Sistemas Críticos",
          desc: "Plataformas bancarias y enterprise que exigen alta disponibilidad. Gestión de incidentes en producción y análisis de causa raíz.",
        },
        {
          title: "Sistemas Distribuidos",
          desc: "Arquitecturas event-driven con RabbitMQ, patrones de mensajería async, orquestación de sagas y comunicación entre servicios.",
        },
        {
          title: "Observabilidad en Producción",
          desc: "Agregación de logs y monitoreo con Kibana/ELK stack. Configuración de alertas, respuesta ante incidentes y análisis post-mortem.",
        },
        {
          title: "Modernización de Legado",
          desc: "Migración de sistemas monolíticos enterprise a microservicios sin interrumpir producción — descomposición incremental y controlada.",
        },
      ],
    },
    experience: {
      tag: "Carrera",
      heading: "Experiencia Profesional",
      sub: "Construyendo sistemas productivos en empresas bancarias, enterprise y de producto — con foco en confiabilidad backend y arquitectura escalable.",
      type_banking: "Full-time · Bancario",
      type_enterprise: "Full-time · Enterprise",
      type_product: "Full-time · Producto",
      type_academy: "Trainee · Academia",
      jobs: [
        {
          company: "Tecnosoftware / BBVA",
          role: "Desarrollador Backend Semi-Senior",
          period: "2022 — Presente",
          type: "Full-time · Bancario",
          description:
            "Desarrollo backend y soporte productivo para plataformas bancarias internas de BBVA. Trabajo dentro de un ecosistema de microservicios que procesa millones de transacciones bancarias por día.",
          achievements: [
            "Desarrollé y mantuve microservicios bancarios críticos que procesan transacciones financieras a escala",
            "Resolví incidentes de producción con cumplimiento de SLA P1, minimizando el downtime en operaciones bancarias en vivo",
            "Optimicé procedimientos almacenados PL/SQL, reduciendo el tiempo de procesamiento batch en ~35%",
            "Implementé flujos async event-driven con RabbitMQ para procesamiento de transacciones no bloqueante",
            "Integré dashboards en Kibana para observabilidad en tiempo real y alertas ante incidentes",
            "Participé en la modernización de sistemas legacy, migrando módulos monolíticos a microservicios con Spring Boot",
          ],
        },
        {
          company: "Adistec",
          role: "Desarrollador Backend",
          period: "2021 — 2022",
          type: "Full-time · Enterprise",
          description:
            "Desarrollo backend enterprise para un distribuidor de tecnología con presencia regional en Latinoamérica, construyendo integraciones de plataformas internas y servicios de automatización.",
          achievements: [
            "Construí integraciones REST API entre sistemas enterprise internos y proveedores externos",
            "Diseñé y desplegué microservicios para flujos de gestión de inventario y pedidos",
            "Mejoré los pipelines de despliegue con contenedores Docker, reduciendo inconsistencias entre entornos",
            "Colaboré transversalmente con equipos de frontend y operaciones en integraciones de sistemas",
            "Contribuí a documentación de APIs y especificaciones técnicas para integraciones con partners",
          ],
        },
        {
          company: "Search Rebel",
          role: "Desarrollador Full Stack",
          period: "2020 — 2021",
          type: "Full-time · Producto",
          description:
            "Desarrollo full-stack en una plataforma de producto que utiliza base de datos de grafos (Neo4j) para descubrimiento inteligente de contenido y optimización de motores de búsqueda.",
          achievements: [
            "Construí un motor de recomendación de contenido basado en grafos con Neo4j, mejorando métricas de descubrimiento",
            "Desarrollé componentes React en frontend e integré con APIs backend en Spring Boot",
            "Diseñé modelos de datos en grafos para estructuras de contenido relacionales complejas en Neo4j",
            "Construí y mantuve REST APIs consumidas por clientes web y mobile",
            "Contribuí a la entrega end-to-end de features desde servicios backend hasta implementación de UI",
          ],
        },
        {
          company: "Alkemy",
          role: "Desarrollador Backend (Trainee → Junior)",
          period: "2019 — 2020",
          type: "Trainee · Academia",
          description:
            "Programa de academia de ingeniería backend intensivo con entrega de proyectos reales. Construí y publiqué REST APIs y servicios backend listos para producción bajo mentoría.",
          achievements: [
            "Completé el bootcamp de ingeniería backend de Alkemy con entrega de proyectos del mundo real",
            "Construí REST APIs de producción con Spring Boot y Hibernate ORM desde cero",
            "Adopté flujo de trabajo Agile/Scrum incluyendo sprint planning, code reviews y retrospectivas",
            "Desarrollé bases sólidas en Java, patrones OOP y arquitectura backend en capas",
            "Desplegué aplicaciones usando flujos Git y CI/CD básico",
          ],
        },
      ],
    },
    skills: {
      tag: "Expertise",
      heading: "Skills Técnicas",
      sub: "Dominio del stack backend — desde las JVM internals hasta mensajería distribuida y observabilidad en producción.",
      categories: [
        { label: "Backend" },
        { label: "Cloud & DevOps" },
        { label: "Frontend" },
        { label: "Bases de datos" },
        { label: "Observabilidad" },
      ],
    },
    architecture: {
      tag: "Diseño de Sistemas",
      heading: "Arquitectura de Microservicios",
      sub: "Una topología típica de microservicios bancarios — el tipo de sistema que diseño, construyo y opero en producción.",
      layers: [
        { label: "Capa Cliente" },
        { label: "API Gateway" },
        { label: "Microservicios (Spring Boot)" },
        { label: "Mensajería Async" },
        { label: "Capa de Datos" },
      ],
      annotations: [
        { label: "Comunicación sincrónica", value: "REST / HTTP" },
        { label: "Mensajería async", value: "AMQP / RabbitMQ" },
        { label: "Descubrimiento de servicios", value: "Eureka / Consul" },
      ],
    },
    projects: {
      tag: "Trabajo",
      heading: "Proyectos Destacados",
      sub: "Sistemas de escala enterprise construidos para producción — bancario, mensajería distribuida, infraestructura y observabilidad.",
      items: [
        {
          title: "Orquestador de Transacciones Bancarias",
          description:
            "Servicio distribuido de procesamiento de transacciones que maneja operaciones de débito/crédito con garantías de idempotencia, patrón SAGA para transacciones distribuidas y procedimientos PL/SQL para operaciones bancarias atómicas.",
          type: "Bancario · Producción",
          metrics: ["10K+ txn/min", "99.99% uptime", "< 50ms p99"],
        },
        {
          title: "Plataforma de Procesamiento de Eventos Async",
          description:
            "Plataforma de microservicios event-driven usando RabbitMQ para comunicación desacoplada entre servicios. Implementa dead-letter queues, políticas de retry y consumer groups para entrega confiable de mensajes.",
          type: "Sistemas Distribuidos",
          metrics: ["50+ consumers", "Zero message loss", "DLQ + retry"],
        },
        {
          title: "API Gateway de Microservicios",
          description:
            "Configuración de Spring Cloud Gateway con autenticación JWT, rate limiting, circuit breakers via Resilience4j y logging centralizado. Enruta tráfico hacia 8+ microservicios downstream.",
          type: "Infraestructura",
          metrics: ["8 microservicios", "Rate limiting", "Circuit breaker"],
        },
        {
          title: "Plataforma de Integración Enterprise",
          description:
            "Capa de integración backend que conecta sistemas CRM, inventario y facturación enterprise a través de REST APIs y colas async. Maneja normalización, transformación y recuperación ante errores en sistemas heterogéneos.",
          type: "Enterprise",
          metrics: ["12+ integraciones", "ETL pipelines", "Retry policies"],
        },
        {
          title: "Dashboard de Observabilidad e Incidentes",
          description:
            "Integración del stack ELK con logging estructurado en todos los microservicios. Dashboards personalizados en Kibana para monitoreo de transacciones en tiempo real, seguimiento de tasa de errores y alertas ante incidentes P1.",
          type: "Observabilidad",
          metrics: ["MTTR < 10min", "Alertas en tiempo real", "SLA P1"],
        },
        {
          title: "Motor de Recomendación Basado en Grafos",
          description:
            "Servicio de descubrimiento de contenido usando base de datos de grafos Neo4j para recomendaciones basadas en relaciones. Construido con Spring Boot, expone una REST API para consultas de traversal de grafos en tiempo real.",
          type: "Producto",
          metrics: ["Graph traversal", "Tiempo real", "Queries Cypher"],
        },
      ],
    },
    contact: {
      tag: "Contacto",
      heading: "Trabajemos juntos",
      sub: "Estoy abierto a roles backend SSR en ecosistemas Java/Spring Boot, especialmente en banca, fintech y plataformas enterprise. Escribime directamente o conectemos en LinkedIn.",
      location: "Buenos Aires, Argentina · Abierto a trabajo remoto",
      download: "Descargar CV",
    },
    footer: {
      status: "Abierto a oportunidades",
    },
    code: {
      tag: "Código de ejemplo",
      heading: "Servicio Java para producción",
      sub: "Patrón típico: capa de servicio transaccional con validación de dominio, publicación async de eventos y logging estructurado.",
    },
    contribution: {
      title: "Actividad de Contribuciones",
      subtitle: "Últimos 12 meses · commits, PRs, reviews",
      less: "Menos",
      more: "Más",
    },
  },
} as const;

export type Translations = typeof t.en;
