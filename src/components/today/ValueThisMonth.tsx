"use client";

import { motion, useReducedMotion } from "motion/react";
import { recentLedgerEntries } from "@/data/ledger";
import { formatINR } from "@/lib/formatCurrency";

const monthlyRealizedValue = recentLedgerEntries.reduce(
  (total, entry) => total + entry.value,
  0,
);

export function ValueThisMonth() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      className="monthly-value"
      aria-labelledby="monthly-value-title"
      initial={reduceMotion ? false : { opacity: 0, y: 7 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: reduceMotion ? 0 : 0.28,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <p id="monthly-value-title" className="section-kicker text-micro">
        Value this month
      </p>
      <p className="monthly-value-total">
        {formatINR(monthlyRealizedValue)} <span>realised</span>
      </p>

      <div className="ledger" role="list" aria-label="Recent realised value">
        {recentLedgerEntries.map((entry) => (
          <div className="ledger-row" role="listitem" key={entry.id}>
            <div className="ledger-copy">
              <p>{entry.title}</p>
              <span>
                {entry.dateLabel} · {entry.category}
              </span>
            </div>
            <p className="ledger-value">+{formatINR(entry.value)}</p>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
