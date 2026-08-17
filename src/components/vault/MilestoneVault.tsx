import { motion, useReducedMotion } from "motion/react";
import { member } from "@/data/member";
import { futureMilestones } from "@/data/vault";
import { formatINR } from "@/lib/formatCurrency";

const nextSpend = 800_000;

function lakhs(value: number) { return `₹${(value / 100_000).toLocaleString("en-IN", { maximumFractionDigits: 2 })}L`; }

export function MilestoneVault() {
  const reduceMotion = useReducedMotion();
  const gap = Math.max(nextSpend - member.annualSpend, 0);
  const progress = Math.min(member.annualSpend / nextSpend, 1);
  return (
    <section className="milestone-vault" aria-labelledby="milestone-vault-title">
      <p id="milestone-vault-title" className="prive-system-label">Milestone Vault</p>
      <div className="vault-current-milestone">
        <div><span>Current</span><strong>{lakhs(member.annualSpend)}</strong></div><div><span>Next unlock</span><strong>₹8L</strong></div>
        <div className="vault-progress"><motion.i initial={reduceMotion ? { scaleX: progress } : { scaleX: 0 }} whileInView={{ scaleX: progress }} viewport={{ once: true }} transition={{ duration: reduceMotion ? 0 : 0.8, ease: [0.22, 1, 0.36, 1] }} /></div>
        <p>{formatINR(gap)} to go</p><h2>Complimentary premium stay</h2>
      </div>
      <div className="milestone-ladder">
        {futureMilestones.map((milestone) => <div key={milestone.spend}><span>{lakhs(milestone.spend)}</span><p>{milestone.label}</p><small>Locked · future access</small></div>)}
      </div>
    </section>
  );
}
