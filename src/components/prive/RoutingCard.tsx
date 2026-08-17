import { motion, useReducedMotion } from "motion/react";
import type { PriveScenario } from "@/data/priveScenarios";

export function RoutingCard({ scenario }: { scenario: PriveScenario }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section className="routing-card" aria-labelledby="routing-agent"
      initial={reduceMotion ? false : { opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}>
      <p className="prive-system-label">Routing</p>
      <div className="routing-agent-line">
        <h2 id="routing-agent">{scenario.agentLabel}</h2>
        <span className="routing-active"><i aria-hidden="true" /> Active</span>
      </div>
      <p className="routing-rationale">{scenario.reasoning}</p>
    </motion.section>
  );
}
