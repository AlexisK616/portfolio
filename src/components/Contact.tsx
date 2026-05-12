"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Download, MapPin, ArrowRight } from "lucide-react";
import { useLang } from "@/context/LanguageContext";

function LinkedInIcon({ size = 22, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} xmlns="http://www.w3.org/2000/svg">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GitHubIcon({ size = 22, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} xmlns="http://www.w3.org/2000/svg">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

const linksMeta = [
  {
    Icon: LinkedInIcon,
    label: "LinkedIn",
    sublabel: "linkedin.com/in/alexiskremis",
    href: "https://www.linkedin.com/in/alexiskremis",
    color: "#0a66c2",
    bg: "rgba(10,102,194,0.1)",
    border: "rgba(10,102,194,0.25)",
  },
  {
    Icon: GitHubIcon,
    label: "GitHub",
    sublabel: "github.com/AlexisK616",
    href: "https://github.com/AlexisK616",
    color: "#f0f0f8",
    bg: "rgba(240,240,248,0.06)",
    border: "rgba(240,240,248,0.12)",
  },
  {
    Icon: ({ size = 22, color = "currentColor" }: { size?: number; color?: string }) => (
      <Mail size={size} color={color} />
    ),
    label: "Email",
    sublabel: "alexiskremis@gmail.com",
    href: "mailto:alexiskremis@gmail.com",
    color: "#818cf8",
    bg: "rgba(129,140,248,0.1)",
    border: "rgba(129,140,248,0.25)",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { tr } = useLang();
  const c = tr.contact;

  return (
    <section id="contact" className="py-28 relative">
      <div
        className="absolute inset-0 opacity-30"
        style={{ background: "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(99,102,241,0.12) 0%, transparent 70%)" }}
      />
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-indigo-400 tracking-widest uppercase">{c.tag}</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold gradient-text-subtle">{c.heading}</h2>
          <p className="mt-4 text-[#8b8ba8] max-w-xl mx-auto">{c.sub}</p>
          <div className="flex items-center justify-center gap-1.5 mt-4 text-[#4a4a6a] text-sm">
            <MapPin size={14} />
            <span className="font-mono">{c.location}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="glass-card rounded-2xl p-8 md:p-10 mb-6"
        >
          <div className="grid sm:grid-cols-3 gap-4">
            {linksMeta.map((link, i) => {
              const Icon = link.Icon;
              return (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.25 + i * 0.1 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="group flex flex-col items-center gap-3 p-5 rounded-xl border transition-all duration-300 text-center"
                  style={{ background: link.bg, borderColor: link.border }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: `${link.color}18`, border: `1px solid ${link.color}30` }}
                  >
                    <Icon size={22} color={link.color} />
                  </div>
                  <div>
                    <p className="font-semibold text-[#f0f0f8] text-sm">{link.label}</p>
                    <p className="text-xs text-[#4a4a6a] font-mono mt-0.5">{link.sublabel}</p>
                  </div>
                  <ArrowRight
                    size={14}
                    className="text-[#4a4a6a] group-hover:text-[#8b8ba8] group-hover:translate-x-1 transition-all duration-200"
                  />
                </motion.a>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex justify-center"
        >
          <a
            href="/cv-alexis-kremis.pdf"
            download
            className="group flex items-center gap-3 px-7 py-3.5 rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 hover:bg-indigo-500/20 hover:border-indigo-500/50 hover:text-indigo-200 font-semibold text-sm transition-all duration-200"
          >
            <Download size={16} />
            {c.download}
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
