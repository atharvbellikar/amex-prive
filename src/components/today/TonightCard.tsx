"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import type { Experience } from "@/data/experiences";
import { formatINR } from "@/lib/formatCurrency";

type TonightCardProps = {
  experience: Experience;
};

export function TonightCard({ experience }: TonightCardProps) {
  const [isHeld, setIsHeld] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      className="tonight-section"
      aria-labelledby="tonight-title"
      initial={reduceMotion ? false : { opacity: 0, y: 7 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduceMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <p id="tonight-title" className="section-kicker text-micro">
        Tonight near you
      </p>

      <article className="tonight-card">
        <div className="tonight-card-context">
          <span>{experience.category}</span>
          <span>{experience.availability} seats</span>
        </div>

        <h2>{experience.title}</h2>
        <p className="tonight-meta">
          {experience.timeLabel.replace(" tonight", "")} · {experience.area}
        </p>
        <p className="tonight-distance">{experience.distanceKm} km away</p>

        <p className="tonight-scarcity">{experience.scarcityLabel}</p>

        <p className="tonight-value-copy">
          Your dining unlock covers
          <strong>{formatINR(experience.value)} tonight.</strong>
        </p>

        <motion.button
          className={`primary-action${isHeld ? " is-confirmed" : ""}`}
          type="button"
          onClick={() => setIsHeld(true)}
          disabled={isHeld}
          whileTap={reduceMotion || isHeld ? undefined : { scale: 0.985 }}
          transition={{ duration: 0.12 }}
        >
          {isHeld ? "Held for 20 min" : "Hold it"}
        </motion.button>

        <AnimatePresence>
          {isHeld ? (
            <motion.p
              className="hold-confirmation"
              initial={reduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.22 }}
              role="status"
            >
              Held · simulated inventory
            </motion.p>
          ) : null}
        </AnimatePresence>
      </article>
    </motion.section>
  );
}
