"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Lock, MessageSquare, Layers, GitBranch, BarChart3, Zap } from "lucide-react";
import { useLang } from "@/context/LanguageContext";

const projectsMeta = [
  { icon: Lock, tags: ["Java 17", "Spring Boot", "Oracle DB", "PL/SQL", "RabbitMQ", "Docker"], accentColor: "#4f9cf9" },
  { icon: MessageSquare, tags: ["Spring Boot", "RabbitMQ", "AMQP", "Docker", "Kibana", "Java"], accentColor: "#ff6600" },
  { icon: Layers, tags: ["Spring Cloud", "Gateway", "JWT", "Resilience4j", "Redis", "Docker"], accentColor: "#6db33f" },
  { icon: GitBranch, tags: ["Java", "Spring Integration", "REST APIs", "SQL Server", "Git", "Docker"], accentColor: "#a78bfa" },
  { icon: BarChart3, tags: ["Kibana", "Elasticsearch", "Logback", "Spring Boot", "Alerting"], accentColor: "#34d399" },
  { icon: Zap, tags: ["Neo4j", "Spring Boot", "Graph DB", "Cypher", "REST API", "React"], accentColor: "#008cc1" },
];

function ProjectCard({ item, meta, index }: {
  item: { readonly title: string; readonly description: string; readonly type: string; readonly metrics: readonly string[] };
  meta: typeof projectsMeta[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const Icon = meta.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className="glass-card-bright rounded-2xl p-6 group cursor-default transition-all duration-300 flex flex-col"
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = `0 0 40px ${meta.accentColor}15`;
        e.currentTarget.style.borderColor = `${meta.accentColor}30`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.borderColor = "";
      }}
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center"
          style={{ background: `${meta.accentColor}12`, border: `1px solid ${meta.accentColor}30` }}
        >
          <Icon size={20} style={{ color: meta.accentColor }} />
        </div>
        <span
          className="text-xs font-mono px-2.5 py-1 rounded-full border"
          style={{ color: meta.accentColor, borderColor: `${meta.accentColor}30`, background: `${meta.accentColor}10` }}
        >
          {item.type}
        </span>
      </div>

      <h3 className="text-[#f0f0f8] font-bold text-base mb-2 leading-snug">{item.title}</h3>
      <p className="text-[#8b8ba8] text-sm leading-relaxed mb-5 flex-1">{item.description}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {item.metrics.map((m) => (
          <span
            key={m}
            className="text-xs font-mono font-medium px-2 py-0.5 rounded-md"
            style={{ color: meta.accentColor, background: `${meta.accentColor}10` }}
          >
            {m}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {meta.tags.map((t) => (
          <span key={t} className="text-xs font-mono px-2 py-0.5 rounded bg-[#0d0d14] border border-[#1e1e2e] text-[#4a4a6a]">
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { tr } = useLang();
  const p = tr.projects;

  return (
    <section id="projects" className="py-28 relative">
      <div className="absolute inset-0 opacity-20" style={{ background: "radial-gradient(ellipse 60% 40% at 20% 60%, rgba(16,185,129,0.07) 0%, transparent 70%)" }} />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="text-xs font-mono text-indigo-400 tracking-widest uppercase">{p.tag}</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold gradient-text-subtle">{p.heading}</h2>
          <p className="mt-4 text-[#8b8ba8] max-w-xl">{p.sub}</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {p.items.map((item, i) => (
            <ProjectCard key={i} item={item} meta={projectsMeta[i]} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
