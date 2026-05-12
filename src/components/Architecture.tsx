"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Monitor, Shield, Cpu, MessageSquare, Database, ArrowDown } from "lucide-react";
import { useLang } from "@/context/LanguageContext";

const layersMeta = [
  {
    id: "frontend",
    items: [{ name: "React SPA", icon: Monitor, color: "#61dafb" }],
    bg: "rgba(97,218,251,0.06)",
    border: "rgba(97,218,251,0.2)",
  },
  {
    id: "gateway",
    items: [{ name: "Spring Cloud Gateway", icon: Shield, color: "#6db33f" }],
    bg: "rgba(109,179,63,0.06)",
    border: "rgba(109,179,63,0.2)",
  },
  {
    id: "services",
    items: [
      { name: "Auth Service", icon: Cpu, color: "#818cf8" },
      { name: "Transaction Service", icon: Cpu, color: "#818cf8" },
      { name: "Account Service", icon: Cpu, color: "#818cf8" },
      { name: "Notification Service", icon: Cpu, color: "#818cf8" },
    ],
    bg: "rgba(129,140,248,0.06)",
    border: "rgba(129,140,248,0.2)",
  },
  {
    id: "messaging",
    items: [{ name: "RabbitMQ (Events & Queues)", icon: MessageSquare, color: "#ff6600" }],
    bg: "rgba(255,102,0,0.06)",
    border: "rgba(255,102,0,0.2)",
  },
  {
    id: "data",
    items: [
      { name: "Oracle / PostgreSQL", icon: Database, color: "#336791" },
      { name: "Neo4j Graph DB", icon: Database, color: "#008cc1" },
    ],
    bg: "rgba(51,103,145,0.06)",
    border: "rgba(51,103,145,0.2)",
  },
];

const annotationColors = ["#6db33f", "#ff6600", "#818cf8"];

export default function Architecture() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { tr } = useLang();
  const a = tr.architecture;

  return (
    <section id="architecture" className="py-28 relative">
      <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(99,102,241,0.07) 0%, transparent 70%)" }} />
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="text-xs font-mono text-indigo-400 tracking-widest uppercase">{a.tag}</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold gradient-text-subtle">{a.heading}</h2>
          <p className="mt-4 text-[#8b8ba8] max-w-xl">{a.sub}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass-card rounded-2xl p-6 md:p-10"
        >
          <div className="space-y-1">
            {layersMeta.map((layer, i) => (
              <div key={layer.id}>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="rounded-xl p-4 border"
                  style={{ background: layer.bg, borderColor: layer.border }}
                >
                  <p className="text-xs font-mono text-[#4a4a6a] mb-3 uppercase tracking-wider">
                    {a.layers[i]?.label}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {layer.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.name}
                          className="flex items-center gap-2 px-3 py-2 rounded-lg border"
                          style={{ borderColor: `${item.color}30`, backgroundColor: `${item.color}08` }}
                        >
                          <Icon size={14} style={{ color: item.color }} />
                          <span className="text-sm font-medium" style={{ color: item.color }}>
                            {item.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>

                {i < layersMeta.length - 1 && (
                  <div className="flex justify-center my-2">
                    <motion.div
                      animate={{ y: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                      className="text-[#2a2a3e]"
                    >
                      <ArrowDown size={16} />
                    </motion.div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-[#1e1e2e] grid sm:grid-cols-3 gap-4">
            {a.annotations.map((item, i) => (
              <div key={i} className="text-center">
                <div className="text-sm font-semibold font-mono mb-1" style={{ color: annotationColors[i] }}>
                  {item.value}
                </div>
                <div className="text-xs text-[#4a4a6a]">{item.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
