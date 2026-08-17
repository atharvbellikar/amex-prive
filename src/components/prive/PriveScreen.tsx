"use client";

import { type FormEvent, useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { dubaiTripScenario, matchesDubaiTrip, priveSuggestions } from "@/data/priveScenarios";
import { PlanCard } from "./PlanCard";
import { RoutingCard } from "./RoutingCard";
import { WorkingTrace } from "./WorkingTrace";

export type PriveState = "idle" | "understanding" | "routing" | "working" | "plan";

export function PriveScreen() {
  const [phase, setPhase] = useState<PriveState>("idle");
  const [input, setInput] = useState("");
  const [unsupportedMessage, setUnsupportedMessage] = useState("");
  const [visibleTraceCount, setVisibleTraceCount] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (phase === "understanding") {
      const timeout = window.setTimeout(() => setPhase("routing"), reduceMotion ? 0 : 600);
      return () => window.clearTimeout(timeout);
    }
    if (phase === "routing") {
      const timeout = window.setTimeout(() => setPhase("working"), reduceMotion ? 0 : 800);
      return () => window.clearTimeout(timeout);
    }
    if (phase === "working") {
      if (visibleTraceCount < dubaiTripScenario.traces.length) {
        const delay = visibleTraceCount === 0 ? 140 : 400;
        const timeout = window.setTimeout(
          () => setVisibleTraceCount((count) => count + 1),
          reduceMotion ? 0 : delay,
        );
        return () => window.clearTimeout(timeout);
      }
      const timeout = window.setTimeout(() => setPhase("plan"), reduceMotion ? 0 : 300);
      return () => window.clearTimeout(timeout);
    }
  }, [phase, reduceMotion, visibleTraceCount]);

  function submitRequest(request: string) {
    const normalizedRequest = request.trim();
    if (!normalizedRequest) return;
    setInput(normalizedRequest);
    if (!matchesDubaiTrip(normalizedRequest)) {
      setUnsupportedMessage("This prototype flow is currently prepared for the Dubai trip scenario.");
      return;
    }
    setUnsupportedMessage("");
    setVisibleTraceCount(0);
    setPhase("understanding");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submitRequest(input);
  }

  function restart() {
    setInput("");
    setUnsupportedMessage("");
    setVisibleTraceCount(0);
    setPhase("idle");
  }

  return (
    <div className="prive-screen">
      <AnimatePresence mode="wait">
        {phase === "idle" ? (
          <motion.div key="idle" className="prive-idle"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -3 }}
            transition={{ duration: reduceMotion ? 0 : 0.26, ease: [0.22, 1, 0.36, 1] }}>
            <p className="prive-eyebrow text-micro">Privé</p>
            <h1>What would you like handled?</h1>
            <form className="prive-prompt" onSubmit={handleSubmit}>
              <label className="sr-only" htmlFor="prive-request">Ask Privé anything</label>
              <input id="prive-request" value={input} onChange={(event) => setInput(event.target.value)}
                placeholder="Ask Privé anything…" autoComplete="off" />
              <button type="submit" aria-label="Send request" disabled={!input.trim()}>
                <ArrowUp size={17} strokeWidth={1.8} />
              </button>
            </form>
            <div className="prive-suggestions" aria-label="Suggested requests">
              {priveSuggestions.map((suggestion) => (
                <button key={suggestion} type="button" onClick={() => submitRequest(suggestion)}>{suggestion}</button>
              ))}
            </div>
            {unsupportedMessage ? (
              <motion.p className="prive-unsupported" role="status"
                initial={reduceMotion ? false : { opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}>
                {unsupportedMessage}
              </motion.p>
            ) : null}
          </motion.div>
        ) : null}

        {phase === "understanding" ? (
          <motion.section key="understanding" className="prive-system-state"
            initial={reduceMotion ? false : { opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}>
            <p className="prive-system-label">Understanding</p>
            <h1>Reading your request…</h1>
            <p>{input}</p>
          </motion.section>
        ) : null}

        {phase === "routing" ? <RoutingCard key="routing" scenario={dubaiTripScenario} /> : null}
        {phase === "working" ? (
          <motion.div key="working" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <WorkingTrace traces={dubaiTripScenario.traces} visibleCount={visibleTraceCount} />
          </motion.div>
        ) : null}
        {phase === "plan" ? <PlanCard key="plan" scenario={dubaiTripScenario} onRestart={restart} /> : null}
      </AnimatePresence>
    </div>
  );
}
