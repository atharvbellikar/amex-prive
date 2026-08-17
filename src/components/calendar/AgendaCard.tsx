import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Experience } from "@/data/experiences";
import { formatINR } from "@/lib/formatCurrency";

export function AgendaCard({ experience, held, onHold, onAskPrive, featured = false }: {
  experience: Experience;
  held: boolean;
  onHold: () => void;
  onAskPrive: () => void;
  featured?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const canHold = experience.id === "masque-tonight";
  return (
    <motion.article className={`agenda-card${featured ? " is-featured" : ""}`}
      initial={reduceMotion ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.26, ease: [0.22, 1, 0.36, 1] }}>
      <div className="agenda-card-topline"><span>{experience.category}</span><span>{experience.scarcityLabel}</span></div>
      <h2>{experience.title}</h2>
      <p className="agenda-meta">{experience.timeLabel.replace(" tonight", "")} · {experience.area}</p>
      <p className="agenda-distance">{experience.distanceKm} km away</p>
      <p className="agenda-value">Your Premier access covers <strong>{formatINR(experience.value)}</strong></p>
      <div className="agenda-reason"><span>Why Privé surfaced this</span><p>{experience.whySurfaced}</p></div>
      {canHold ? (
        <button type="button" className={`primary-action${held ? " is-confirmed" : ""}`}
          onClick={onHold} disabled={held}>{held ? "Held for 20 min" : "Hold it"}</button>
      ) : (
        <button type="button" className="primary-action" onClick={onAskPrive}>Ask Privé</button>
      )}
      {canHold ? <button type="button" className="agenda-ask" onClick={onAskPrive}>Ask Privé</button> : null}
      <AnimatePresence>{held ? (
        <motion.p className="agenda-held" role="status" initial={reduceMotion ? false : { opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}>
          Added to your evening
        </motion.p>
      ) : null}</AnimatePresence>
    </motion.article>
  );
}
