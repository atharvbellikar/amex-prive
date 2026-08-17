import { motion, useReducedMotion } from "motion/react";
import { member } from "@/data/member";

export function AccessPass() {
  const reduceMotion = useReducedMotion();
  return (
    <motion.section className="access-pass" aria-label="Premier Access Pass"
      initial={reduceMotion ? false : { opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }}
      whileHover={reduceMotion ? undefined : { y: -2 }} transition={{ duration: reduceMotion ? 0 : 0.28 }}>
      <div className="access-pass-brand"><span>AMEX</span> PRIVÉ</div>
      <div className="access-pass-member"><p>{member.name}</p><span>Premier Access</span></div>
      <div className="access-pass-status"><span><i aria-hidden="true" /> Active</span><small>Member since · 2026</small></div>
      <p className="access-pass-note">Recognised across Privé experiences</p>
    </motion.section>
  );
}
