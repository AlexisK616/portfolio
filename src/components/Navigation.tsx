"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Terminal } from "lucide-react";
import { useLang } from "@/context/LanguageContext";

export default function Navigation() {
  const { lang, setLang, tr } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");

  const links = [
    { label: tr.nav.about, href: "#about" },
    { label: tr.nav.experience, href: "#experience" },
    { label: tr.nav.skills, href: "#skills" },
    { label: tr.nav.architecture, href: "#architecture" },
    { label: tr.nav.projects, href: "#projects" },
    { label: tr.nav.contact, href: "#contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["about", "experience", "skills", "architecture", "projects", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0.3 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#050508]/90 backdrop-blur-xl border-b border-[#1e1e2e]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center group-hover:border-indigo-500/60 transition-colors">
              <Terminal size={16} className="text-indigo-400" />
            </div>
            <span className="font-mono text-sm font-semibold text-[#f0f0f8]">
              kremis<span className="text-indigo-400">.dev</span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {links.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  active === href.slice(1)
                    ? "text-indigo-400 bg-indigo-500/10"
                    : "text-[#8b8ba8] hover:text-[#f0f0f8] hover:bg-white/5"
                }`}
              >
                {label}
              </a>
            ))}

            {/* Language toggle */}
            <button
              onClick={() => setLang(lang === "en" ? "es" : "en")}
              className="ml-2 flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#2a2a3e] hover:border-indigo-500/40 text-[#8b8ba8] hover:text-indigo-300 font-mono text-xs font-semibold transition-all duration-200"
              title="Switch language"
            >
              <span className={lang === "en" ? "text-indigo-400" : "text-[#4a4a6a]"}>EN</span>
              <span className="text-[#2a2a3e]">/</span>
              <span className={lang === "es" ? "text-indigo-400" : "text-[#4a4a6a]"}>ES</span>
            </button>

            <a
              href="#contact"
              className="ml-2 px-4 py-2 rounded-lg text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
            >
              {tr.nav.hire}
            </a>
          </div>

          {/* Mobile controls */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => setLang(lang === "en" ? "es" : "en")}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#2a2a3e] text-[#8b8ba8] font-mono text-xs font-semibold transition-all"
            >
              <span className={lang === "en" ? "text-indigo-400" : "text-[#4a4a6a]"}>EN</span>
              <span className="text-[#2a2a3e]">/</span>
              <span className={lang === "es" ? "text-indigo-400" : "text-[#4a4a6a]"}>ES</span>
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2 rounded-lg text-[#8b8ba8] hover:text-white hover:bg-white/5"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-0 z-40 md:hidden pt-16 bg-[#050508]/95 backdrop-blur-xl"
          >
            <div className="flex flex-col p-6 gap-2">
              {links.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 rounded-lg text-base font-medium text-[#8b8ba8] hover:text-white hover:bg-white/5 transition-all"
                >
                  {label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
