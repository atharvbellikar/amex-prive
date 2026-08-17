import { motion, useReducedMotion } from "motion/react";
import type { PlanLine, PriveScenario } from "@/data/priveScenarios";
import { formatINR } from "@/lib/formatCurrency";

function PlanRows({ rows }: { rows: PlanLine[] }) {
  return <dl className="plan-rows">{rows.map((row) => (
    <div key={row.label}><dt>{row.label}</dt><dd>{typeof row.value === "number" ? formatINR(row.value) : row.value}</dd></div>
  ))}</dl>;
}

export function PlanCard({ scenario, onRestart }: { scenario: PriveScenario; onRestart: () => void }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.section className="prive-plan" aria-labelledby="plan-ready-title"
      initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}>
      <p id="plan-ready-title" className="prive-system-label">Plan ready</p>
      <article className="plan-card">
        <p className="plan-context">{scenario.planLabel}</p>
        <PlanRows rows={scenario.plan} />
        <div className="plan-benefits"><p className="prive-system-label">Premier value</p><PlanRows rows={scenario.benefits} /></div>
        <div className="plan-value"><strong>{formatINR(scenario.potentialValue)}</strong><span>Potential value</span></div>
        <button className="primary-action" type="button" disabled aria-describedby="consent-note">Continue</button>
        <p id="consent-note" className="plan-next-note">Consent flow comes next</p>
      </article>
      <button className="prive-restart" type="button" onClick={onRestart}>Start over</button>
    </motion.section>
  );
}
