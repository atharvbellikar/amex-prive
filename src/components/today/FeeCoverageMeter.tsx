"use client";

import { useEffect, useState } from "react";
import { animate, motion, useReducedMotion } from "motion/react";
import { formatINR } from "@/lib/formatCurrency";

type FeeCoverageMeterProps = {
  coverage: number;
  realizedValue: number;
  annualFee: number;
  remainingValue: number;
};

const premiumEase = [0.22, 1, 0.36, 1] as const;

export function FeeCoverageMeter({
  coverage,
  realizedValue,
  annualFee,
  remainingValue,
}: FeeCoverageMeterProps) {
  const reduceMotion = useReducedMotion();
  const [displayedCoverage, setDisplayedCoverage] = useState(0);
  const [displayedValue, setDisplayedValue] = useState(0);
  const roundedCoverage = Math.round(coverage);
  const fillScale = Math.min(Math.max(coverage / 100, 0), 1);
  const isCovered = coverage >= 100;
  const renderedCoverage = reduceMotion ? roundedCoverage : displayedCoverage;
  const renderedValue = reduceMotion ? realizedValue : displayedValue;

  useEffect(() => {
    if (reduceMotion) {
      return;
    }

    const coverageAnimation = animate(0, roundedCoverage, {
      duration: 1.25,
      ease: premiumEase,
      onUpdate: (latest) => setDisplayedCoverage(Math.round(latest)),
    });
    const valueAnimation = animate(0, realizedValue, {
      duration: 1.35,
      ease: premiumEase,
      onUpdate: (latest) => setDisplayedValue(Math.round(latest)),
    });

    return () => {
      coverageAnimation.stop();
      valueAnimation.stop();
    };
  }, [realizedValue, reduceMotion, roundedCoverage]);

  return (
    <motion.section
      className="fee-coverage"
      aria-labelledby="fee-coverage-title"
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.42, ease: premiumEase }}
      data-coverage-state={isCovered ? "covered" : "building"}
    >
      <div className="fee-coverage-topline">
        <p id="fee-coverage-title" className="text-micro">
          Fee coverage
        </p>
        <span className="fee-coverage-year text-micro">Premier year</span>
      </div>

      <p className="fee-coverage-number" aria-label={`${roundedCoverage}% fee coverage`}>
        <span aria-hidden="true">{renderedCoverage}%</span>
      </p>

      <p className="fee-coverage-summary">
        <span>{formatINR(renderedValue)} realised</span>
        <small>of {formatINR(annualFee)} annual fee</small>
      </p>

      <div
        className="coverage-bar"
        role="meter"
        aria-label="Annual fee coverage"
        aria-valuemin={0}
        aria-valuemax={Math.max(100, Math.ceil(coverage))}
        aria-valuenow={coverage}
      >
        <div className="coverage-bar-track">
          <motion.div
            className="coverage-bar-fill"
            initial={reduceMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: fillScale }}
            transition={{ duration: reduceMotion ? 0 : 1.25, ease: premiumEase }}
          />
          <span className="coverage-bar-threshold" aria-hidden="true" />
        </div>
        <span className="coverage-bar-threshold-label text-micro">100%</span>
      </div>

      <dl className="coverage-stats">
        <div>
          <dt>Realised</dt>
          <dd>{formatINR(realizedValue)}</dd>
        </div>
        <div>
          <dt>Annual fee</dt>
          <dd>{formatINR(annualFee)}</dd>
        </div>
        <div>
          <dt>Still yours</dt>
          <dd>{formatINR(remainingValue)}</dd>
        </div>
      </dl>

      <p className="fee-coverage-status">
        Your Premier year is {roundedCoverage}% funded.
      </p>
    </motion.section>
  );
}
