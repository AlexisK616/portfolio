"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const lines = [
  { delay: 0, type: "cmd", text: "$ whoami" },
  { delay: 600, type: "out", text: "alexis-kremis" },
  { delay: 1000, type: "cmd", text: "$ cat role.txt" },
  {
    delay: 1400,
    type: "out",
    text: "SSR Backend Engineer | Java · Spring Boot · Microservices",
  },
  { delay: 2000, type: "cmd", text: "$ cat stack.json | jq '.backend[]'" },
  { delay: 2500, type: "str", text: '"Java 17"' },
  { delay: 2700, type: "str", text: '"Spring Boot 3"' },
  { delay: 2900, type: "str", text: '"RabbitMQ"' },
  { delay: 3100, type: "str", text: '"Hibernate / JPA"' },
  { delay: 3300, type: "str", text: '"REST APIs"' },
  { delay: 3700, type: "cmd", text: "$ git log --oneline -3" },
  {
    delay: 4100,
    type: "out",
    text: "a1f3c9e fix(txn): resolve race condition in concurrent debit processing",
  },
  {
    delay: 4200,
    type: "out",
    text: "b84d21a feat(auth): implement JWT rotation with refresh token flow",
  },
  {
    delay: 4300,
    type: "out",
    text: "cd91a7f perf(sql): optimize batch query, reduce p99 from 340ms to 48ms",
  },
  { delay: 4800, type: "cmd", text: "$ uptime --systems" },
  { delay: 5200, type: "ok", text: "banking-core     ✓ UP  99.97%" },
  { delay: 5400, type: "ok", text: "transaction-svc  ✓ UP  99.99%" },
  { delay: 5600, type: "ok", text: "notification-svc ✓ UP  100.0%" },
  { delay: 6000, type: "cmd", text: "$ _" },
];

const typeColor: Record<string, string> = {
  cmd: "text-emerald-400",
  out: "text-[#c8c8e0]",
  str: "text-amber-400",
  ok: "text-emerald-400",
};

export default function Terminal() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    if (!inView) return;
    lines.forEach((line, i) => {
      setTimeout(() => setVisible(i + 1), line.delay);
    });
  }, [inView]);

  return (
    <section className="py-20 relative">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="rounded-2xl border border-[#1e1e2e] overflow-hidden"
        >
          {/* Window chrome */}
          <div className="flex items-center gap-2 px-4 py-3 bg-[#0d0d14] border-b border-[#1e1e2e]">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
            <span className="ml-4 text-xs font-mono text-[#4a4a6a]">
              kremis@dev ~ bash
            </span>
          </div>

          {/* Terminal body */}
          <div className="bg-[#080810] p-6 font-mono text-sm min-h-[380px] overflow-hidden">
            {lines.slice(0, visible).map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.15 }}
                className={`leading-relaxed ${typeColor[line.type]}`}
              >
                {line.text}
                {i === visible - 1 && line.type === "cmd" && (
                  <span className="animate-blink text-emerald-400">|</span>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
