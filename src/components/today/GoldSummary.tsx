"use client";

import { motion, useReducedMotion } from "motion/react";
import { member } from "@/data/member";
import { formatINR } from "@/lib/formatCurrency";
import { calculateGoldPerformance } from "@/lib/goldPerformance";

const entranceTransition = {
  duration: 0.28,
  ease: [0.22, 1, 0.36, 1] as const,
};

export function GoldSummary() {
  const reduceMotion = useReducedMotion();
  const performance = calculateGoldPerformance(
    member.gold.marketValue,
    member.gold.acquisitionValue,
  );
  const direction = performance.isPositive ? "▲" : "▼";
  const percentage = `${performance.isPositive ? "+" : ""}${performance.changePercentage.toFixed(1)}%`;

  return (
    <motion.section
      className="gold-summary"
      aria-labelledby="gold-summary-title"
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={reduceMotion ? { duration: 0 } : entranceTransition}
    >
      <p id="gold-summary-title" className="section-kicker">
        GOLD
      </p>

      <div className="gold-vault">
        <p className="gold-held">
          <span>{member.gold.grams.toFixed(3)} g</span> held
        </p>

        <div className="gold-market">
          <p className="gold-market-value">{formatINR(member.gold.marketValue)}</p>
          <p className="gold-market-label">Market value</p>
        </div>

        <div
          className="gold-performance"
          data-performance={performance.isPositive ? "positive" : "negative"}
        >
          <p className="gold-performance-value">
            {direction} {formatINR(Math.abs(performance.change))} · {percentage}
          </p>
          <p className="gold-performance-label">Since acquisition</p>
        </div>
      </div>
    </motion.section>
  );
}
