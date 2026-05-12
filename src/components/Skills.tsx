"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Server, Cloud, Globe, Database, Activity } from "lucide-react";
import { useLang } from "@/context/LanguageContext";

const skillData = [
  {
    icon: Server,
    color: "indigo",
    skills: [
      { name: "Java 17", level: 90 },
      { name: "Spring Boot", level: 88 },
      { name: "Hibernate / JPA", level: 82 },
      { name: "REST APIs", level: 92 },
      { name: "RabbitMQ", level: 78 },
      { name: "Microservices", level: 85 },
    ],
  },
  {
    icon: Cloud,
    color: "cyan",
    skills: [
      { name: "Docker", level: 82 },
      { name: "Git / GitHub", level: 90 },
      { name: "CI/CD Pipelines", level: 72 },
      { name: "Kubernetes (basics)", level: 55 },
      { name: "Linux / CLI", level: 78 },
    ],
  },
  {
    icon: Globe,
    color: "violet",
    skills: [
      { name: "React", level: 72 },
      { name: "JavaScript / TS", level: 70 },
      { name: "HTML / CSS", level: 75 },
    ],
  },
  {
    icon: Database,
    color: "emerald",
    skills: [
      { name: "SQL / Oracle DB", level: 88 },
      { name: "PL/SQL", level: 83 },
      { name: "Neo4j", level: 65 },
      { name: "MySQL / PostgreSQL", level: 78 },
    ],
  },
  {
    icon: Activity,
    color: "orange",
    skills: [
      { name: "Kibana / ELK", level: 78 },
      { name: "Incident Resolution", level: 88 },
      { name: "Log Analysis", level: 82 },
      { name: "Performance Profiling", level: 74 },
    ],
  },
];

const colorMap: Record<string, { bar: string; icon: string }> = {
  indigo: { bar: "from-indigo-600 to-indigo-400", icon: "border-indigo-500/20 bg-indigo-500/10 text-indigo-400" },
  cyan: { bar: "from-cyan-600 to-cyan-400", icon: "border-cyan-500/20 bg-cyan-500/10 text-cyan-400" },
  violet: { bar: "from-violet-600 to-violet-400", icon: "border-violet-500/20 bg-violet-500/10 text-violet-400" },
  emerald: { bar: "from-emerald-600 to-emerald-400", icon: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400" },
  orange: { bar: "from-orange-600 to-orange-400", icon: "border-orange-500/20 bg-orange-500/10 text-orange-400" },
};

function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });
  const c = colorMap[color];
  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-sm text-[#c8c8e0] font-medium">{name}</span>
        <span className="text-xs font-mono text-[#4a4a6a]">{level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-[#1e1e2e] overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 0.9, delay, ease: "easeOut" }}
          className={`h-full rounded-full bg-gradient-to-r ${c.bar}`}
        />
      </div>
    </div>
  );
}

function CategoryCard({ data, label, idx }: { data: typeof skillData[0]; label: string; idx: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const Icon = data.icon;
  const c = colorMap[data.color];
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: idx * 0.08 }}
      className="glass-card-bright rounded-2xl p-6"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${c.icon}`}>
          <Icon size={18} />
        </div>
        <h3 className="font-semibold text-[#f0f0f8]">{label}</h3>
      </div>
      <div className="space-y-4">
        {data.skills.map((s, i) => (
          <SkillBar key={s.name} name={s.name} level={s.level} color={data.color} delay={idx * 0.08 + i * 0.06} />
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { tr } = useLang();
  const s = tr.skills;

  return (
    <section id="skills" className="py-28 relative">
      <div className="absolute inset-0 opacity-20" style={{ background: "radial-gradient(ellipse 50% 50% at 70% 50%, rgba(6,182,212,0.08) 0%, transparent 70%)" }} />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="text-xs font-mono text-indigo-400 tracking-widest uppercase">{s.tag}</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold gradient-text-subtle">{s.heading}</h2>
          <p className="mt-4 text-[#8b8ba8] max-w-xl">{s.sub}</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {skillData.map((data, i) => (
            <CategoryCard key={i} data={data} label={s.categories[i]?.label ?? data.color} idx={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
