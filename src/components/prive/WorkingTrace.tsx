import { Check } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { WorkingTrace as TraceItem } from "@/data/priveScenarios";

export function WorkingTrace({ traces, visibleCount }: { traces: TraceItem[]; visibleCount: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <section className="working-trace" aria-label="Trip Agent working trace" aria-live="polite">
      <div className="working-trace-heading">
        <p className="prive-system-label">Working</p>
        <span>{Math.min(visibleCount, traces.length)} / {traces.length}</span>
      </div>
      <div className="trace-list">
        {traces.slice(0, visibleCount).map((trace) => (
          <motion.div className="trace-row" key={trace.task}
            initial={reduceMotion ? false : { opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.26, ease: [0.22, 1, 0.36, 1] }}>
            <span className="trace-check" aria-hidden="true"><Check size={12} strokeWidth={2} /></span>
            <div><p>{trace.task}</p><strong>{trace.result}</strong></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
