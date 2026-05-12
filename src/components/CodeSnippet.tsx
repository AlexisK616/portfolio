"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useLang } from "@/context/LanguageContext";

const snippet = `@Service
@Slf4j
public class TransactionService {

    private final AccountRepository accountRepo;
    private final RabbitTemplate rabbitTemplate;

    @Transactional
    public TransactionResult process(TransactionRequest req) {
        Account account = accountRepo
            .findByIdWithLock(req.accountId())
            .orElseThrow(AccountNotFoundException::new);

        account.debit(req.amount()); // domain validation
        accountRepo.save(account);

        // publish async event — decoupled notification
        rabbitTemplate.convertAndSend(
            EXCHANGE_TRANSACTIONS,
            ROUTING_KEY_PROCESSED,
            new TransactionEvent(req.transactionId(), account.getId())
        );

        log.info("txn={} processed amount={} balance={}",
            req.transactionId(), req.amount(), account.getBalance());

        return TransactionResult.success(req.transactionId());
    }
}`;

const tokens: Array<[string, string]> = [
  ["@Service", "text-amber-400"],
  ["@Slf4j", "text-amber-400"],
  ["public class", "text-indigo-400"],
  ["TransactionService", "text-cyan-300"],
  ["private final", "text-indigo-400"],
  ["@Transactional", "text-amber-400"],
  ["public", "text-indigo-400"],
  ["TransactionResult", "text-cyan-300"],
  ["TransactionRequest", "text-cyan-300"],
  [".orElseThrow", "text-emerald-400"],
  ["AccountNotFoundException", "text-red-400"],
  ["EXCHANGE_TRANSACTIONS", "text-violet-400"],
  ["ROUTING_KEY_PROCESSED", "text-violet-400"],
  ["TransactionEvent", "text-cyan-300"],
  [".success", "text-emerald-400"],
];

function tokenize(line: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  let remaining = line;
  let key = 0;
  while (remaining.length > 0) {
    let matched = false;
    for (const [token, cls] of tokens) {
      if (remaining.startsWith(token)) {
        parts.push(<span key={key++} className={cls}>{token}</span>);
        remaining = remaining.slice(token.length);
        matched = true;
        break;
      }
    }
    if (!matched) {
      const nextSpecial = tokens.reduce((min, [t]) => {
        const idx = remaining.indexOf(t);
        return idx > 0 && idx < min ? idx : min;
      }, remaining.length);
      parts.push(<span key={key++} className="text-[#8b8ba8]">{remaining.slice(0, nextSpecial)}</span>);
      remaining = remaining.slice(nextSpecial);
    }
  }
  return parts;
}

export default function CodeSnippet() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { tr } = useLang();
  const c = tr.code;
  const lines = snippet.split("\n");

  return (
    <section className="py-20 relative">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="text-center mb-10">
            <span className="text-xs font-mono text-indigo-400 tracking-widest uppercase">{c.tag}</span>
            <h2 className="mt-3 text-2xl md:text-3xl font-bold gradient-text-subtle">{c.heading}</h2>
            <p className="mt-3 text-[#8b8ba8] text-sm max-w-xl mx-auto">{c.sub}</p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="rounded-2xl border border-[#1e1e2e] overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-3 bg-[#0d0d14] border-b border-[#1e1e2e]">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <span className="w-3 h-3 rounded-full bg-[#28c840]" />
              </div>
              <span className="text-xs font-mono text-[#4a4a6a]">TransactionService.java</span>
              <span className="text-xs font-mono text-[#4a4a6a]">Java 17</span>
            </div>

            <div className="bg-[#080810] p-6 overflow-x-auto">
              <table className="w-full border-collapse">
                <tbody>
                  {lines.map((line, i) => (
                    <tr key={i} className="group">
                      <td className="pr-4 text-right select-none text-xs font-mono text-[#2a2a3e] group-hover:text-[#4a4a6a] w-8">
                        {i + 1}
                      </td>
                      <td className="font-mono text-sm whitespace-pre">{tokenize(line)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
