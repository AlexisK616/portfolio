"use client";

import { Terminal } from "lucide-react";
import { useLang } from "@/context/LanguageContext";

export default function Footer() {
  const { tr } = useLang();
  return (
    <footer className="border-t border-[#1e1e2e] py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-[#4a4a6a] text-sm font-mono">
          <Terminal size={14} className="text-indigo-500" />
          <span>kremis.dev</span>
        </div>
        <p className="text-[#4a4a6a] text-xs font-mono">
          © {new Date().getFullYear()} Alexis Kremis · Buenos Aires, Argentina
        </p>
        <div className="flex items-center gap-1 text-xs font-mono text-[#4a4a6a]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>{tr.footer.status}</span>
        </div>
      </div>
    </footer>
  );
}
