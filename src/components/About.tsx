"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Server, GitBranch, Zap, Shield, Activity, Code2 } from "lucide-react";
import { useLang } from "@/context/LanguageContext";

const icons = [Server, Zap, Shield, GitBranch, Activity, Code2];
const colors = ["indigo", "cyan", "emerald", "violet", "orange", "pink"];

const colorMap: Record<string, string> = {
  indigo: "border-indigo-500/20 bg-indigo-500/10 text-indigo-400",
  cyan: "border-cyan-500/20 bg-cyan-500/10 text-cyan-400",
  emerald: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
  violet: "border-violet-500/20 bg-violet-500/10 text-violet-400",
  orange: "border-orange-500/20 bg-orange-500/10 text-orange-400",
  pink: "border-pink-500/20 bg-pink-500/10 text-pink-400",
};

function PillarCard({
  title,
  desc,
  icon: Icon,
  color,
  index,
}: {
  title: string;
  desc: string;
  icon: React.ElementType;
  color: string;
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -4, scale: 1.01 }}
      className="glass-card-bright rounded-2xl p-6 group cursor-default transition-all duration-300 hover:border-indigo-500/30"
    >
      <div className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-4 ${colorMap[color]}`}>
        <Icon size={20} />
      </div>
      <h3 className="text-[#f0f0f8] font-semibold text-base mb-2">{title}</h3>
      <p className="text-[#8b8ba8] text-sm leading-relaxed">{desc}</p>
    </motion.div>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { tr } = useLang();
  const a = tr.about;

  return (
    <section id="about" className="py-28 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="grid lg:grid-cols-2 gap-16 items-start mb-20"
        >
          <div>
            <span className="text-xs font-mono text-indigo-400 tracking-widest uppercase">
              {a.tag}
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold gradient-text-subtle leading-tight">
              {a.heading}
            </h2>
          </div>

          <div className="space-y-4 text-[#8b8ba8] leading-relaxed">
            <p>
              {a.p1.split(a.p1_name)[0]}
              <span className="text-[#c8c8e0] font-medium">{a.p1_name}</span>
              {a.p1.split(a.p1_name)[1]?.split(a.p1_loc)[0]}
              <span className="text-[#c8c8e0] font-medium">{a.p1_loc}</span>
              {a.p1.split(a.p1_loc)[1]}
            </p>
            <p>
              {a.p2.split(a.p2_arch)[0]}
              <span className="text-[#c8c8e0] font-medium">{a.p2_arch}</span>
              {a.p2.split(a.p2_arch)[1]?.split(a.p2_bank)[0]}
              <span className="text-[#c8c8e0] font-medium">{a.p2_bank}</span>
              {a.p2.split(a.p2_bank)[1]}
            </p>
            <p>
              {a.p3.split(a.p3_key)[0]}
              <span className="text-[#c8c8e0] font-medium">{a.p3_key}</span>
              {a.p3.split(a.p3_key)[1]}
            </p>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {a.pillars.map((p, i) => (
            <PillarCard
              key={i}
              title={p.title}
              desc={p.desc}
              icon={icons[i]}
              color={colors[i]}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
