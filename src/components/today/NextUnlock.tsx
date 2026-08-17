"use client";

import { motion, useReducedMotion } from "motion/react";
import { member } from "@/data/member";
import { nextSpendMilestone } from "@/data/milestones";
import { formatINR } from "@/lib/formatCurrency";

const entranceTransition = {
  duration: 0.28,
  ease: [0.22, 1, 0.36, 1] as const,
};

function formatLakhs(value: number): string {
  return `₹${(value / 100_000).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}L`;
}

export function NextUnlock() {
  const reduceMotion = useReducedMotion();
  const spendGap = Math.max(
    nextSpendMilestone.targetSpend - member.annualSpend,
    0,
  );
  const progress =
    nextSpendMilestone.targetSpend > 0
      ? (member.annualSpend / nextSpendMilestone.targetSpend) * 100
      : 0;
  const visualProgress = Math.min(Math.max(progress, 0), 100);

  return (
    <motion.section
      className="next-unlock"
      aria-labelledby="next-unlock-title"
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={reduceMotion ? { duration: 0 } : entranceTransition}
    >
      <p id="next-unlock-title" className="section-kicker">
        YOUR NEXT UNLOCK
      </p>

      <div className="next-unlock-panel">
        <p className="next-unlock-gap">{formatINR(spendGap)} to go</p>
        <p className="next-unlock-reward">{nextSpendMilestone.reward}</p>

        <div
          className="milestone-track"
          role="meter"
          aria-label="Annual spend milestone progress"
          aria-valuemin={0}
          aria-valuemax={nextSpendMilestone.targetSpend}
          aria-valuenow={member.annualSpend}
        >
          <motion.span
            className="milestone-fill"
            initial={reduceMotion ? { scaleX: visualProgress / 100 } : { scaleX: 0 }}
            whileInView={{ scaleX: visualProgress / 100 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { duration: 0.82, ease: [0.22, 1, 0.36, 1] }
            }
          />
        </div>

        <p className="milestone-values">
          <span>{formatLakhs(member.annualSpend)}</span>
          <span>{formatLakhs(nextSpendMilestone.targetSpend)}</span>
        </p>
      </div>
    </motion.section>
  );
}
