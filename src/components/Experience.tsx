"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Calendar, CheckCircle2 } from "lucide-react";
import { useLang } from "@/context/LanguageContext";

const jobMeta = [
  {
    logo: "BB",
    accentColor: "#4f9cf9",
    badgeColor: "border-blue-500/30 bg-blue-500/10 text-blue-400",
    tech: ["Java 17", "Spring Boot", "PL/SQL", "Oracle DB", "Kibana", "Docker", "RabbitMQ", "REST APIs"],
  },
  {
    logo: "AD",
    accentColor: "#a78bfa",
    badgeColor: "border-violet-500/30 bg-violet-500/10 text-violet-400",
    tech: ["Java", "Spring Boot", "REST APIs", "SQL Server", "Docker", "Git", "Microservices"],
  },
  {
    logo: "SR",
    accentColor: "#34d399",
    badgeColor: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    tech: ["Java", "Spring Boot", "React", "JavaScript", "Neo4j", "REST APIs", "Node.js"],
  },
  {
    logo: "AL",
    accentColor: "#fbbf24",
    badgeColor: "border-amber-500/30 bg-amber-500/10 text-amber-400",
    tech: ["Java", "Spring Boot", "Hibernate", "MySQL", "REST APIs", "Git", "Agile/Scrum"],
  },
];

function ExperienceCard({ job, meta, index }: {
  job: { readonly company: string; readonly role: string; readonly period: string; readonly type: string; readonly description: string; readonly achievements: readonly string[] };
  meta: typeof jobMeta[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative pl-8 md:pl-12"
    >
      <div
        className="absolute left-0 top-0 bottom-0 w-px"
        style={{ background: `linear-gradient(to bottom, ${meta.accentColor}60, transparent)` }}
      />
      <div
        className="absolute left-0 top-8 w-2 h-2 rounded-full -translate-x-1/2 ring-4 ring-[#050508]"
        style={{ backgroundColor: meta.accentColor }}
      />

      <motion.div
        whileHover={{ x: 4 }}
        transition={{ type: "spring", stiffness: 300 }}
        className="glass-card-bright rounded-2xl p-6 md:p-8 transition-all duration-300 mb-8"
        onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 0 30px ${meta.accentColor}15`; }}
        onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "none"; }}
      >
        <div className="flex flex-wrap items-start gap-4 mb-5">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm font-mono shrink-0"
            style={{ backgroundColor: `${meta.accentColor}15`, border: `1px solid ${meta.accentColor}30`, color: meta.accentColor }}
          >
            {meta.logo}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h3 className="text-[#f0f0f8] font-bold text-lg leading-tight">{job.company}</h3>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${meta.badgeColor}`}>
                {job.type}
              </span>
            </div>
            <p style={{ color: meta.accentColor }} className="font-semibold text-sm">{job.role}</p>
          </div>
          <div className="flex items-center gap-1.5 text-[#4a4a6a] text-xs font-mono shrink-0">
            <Calendar size={12} />
            {job.period}
          </div>
        </div>

        <p className="text-[#8b8ba8] text-sm leading-relaxed mb-5">{job.description}</p>

        <div className="space-y-2 mb-6">
          {job.achievements.map((a, i) => (
            <div key={i} className="flex items-start gap-2.5 text-sm">
              <CheckCircle2 size={14} className="mt-0.5 shrink-0" style={{ color: meta.accentColor }} />
              <span className="text-[#8b8ba8]">{a}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {meta.tech.map((t) => (
            <span key={t} className="text-xs font-mono px-2.5 py-1 rounded-lg bg-[#0d0d14] border border-[#1e1e2e] text-[#8b8ba8]">
              {t}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { tr } = useLang();
  const e = tr.experience;

  return (
    <section id="experience" className="py-28 relative">
      <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(ellipse 60% 40% at 30% 50%, rgba(99,102,241,0.06) 0%, transparent 70%)" }} />
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="text-xs font-mono text-indigo-400 tracking-widest uppercase">{e.tag}</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold gradient-text-subtle">{e.heading}</h2>
          <p className="mt-4 text-[#8b8ba8] max-w-xl">{e.sub}</p>
        </motion.div>

        <div>
          {e.jobs.map((job, i) => (
            <ExperienceCard key={i} job={job} meta={jobMeta[i]} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
