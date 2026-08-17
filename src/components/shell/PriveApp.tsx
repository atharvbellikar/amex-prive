"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CalendarScreen } from "@/components/calendar/CalendarScreen";
import { PriveScreen } from "@/components/prive/PriveScreen";
import { TodayScreen } from "@/components/today/TodayScreen";
import { VaultScreen } from "@/components/vault/VaultScreen";
import { BottomNav, type AppTab } from "./BottomNav";
import { PrototypeRibbon } from "./PrototypeRibbon";

type TabContent = {
  eyebrow: string;
  heading: string;
  statement?: string;
};

const tabContent: Record<Exclude<AppTab, "today" | "prive" | "calendar">, TabContent> = {
  card: {
    eyebrow: "Card",
    heading: "Your Premier card,\nready when you are.",
  },
  vault: {
    eyebrow: "Vault",
    heading: "Everything you’ve unlocked.",
  },
};

export function PriveApp() {
  const [activeTab, setActiveTab] = useState<AppTab>("today");
  const reduceMotion = useReducedMotion();
  const content =
    activeTab === "card" || activeTab === "vault"
      ? tabContent[activeTab]
      : null;

  return (
    <div className="prive-app">
      <PrototypeRibbon />

      <header className="app-masthead" aria-label="AMEX Privé">
        <span className="app-masthead-amex">AMEX</span>{" "}
        <span>PRIVÉ</span>
      </header>

      <main className="app-view">
        <AnimatePresence>
          <motion.section
            key={activeTab}
            id="app-tab-panel"
            className="app-tab-panel"
            role="tabpanel"
            aria-labelledby={`nav-tab-${activeTab}`}
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -2 }}
            transition={{
              duration: reduceMotion ? 0 : 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {activeTab === "today" ? (
              <TodayScreen />
            ) : activeTab === "prive" ? (
              <PriveScreen />
            ) : activeTab === "calendar" ? (
              <CalendarScreen onAskPrive={() => setActiveTab("prive")} />
            ) : activeTab === "vault" ? (
              <VaultScreen onAskPrive={() => setActiveTab("prive")} />
            ) : content ? (
              <>
                <p className="app-tab-eyebrow text-micro">{content.eyebrow}</p>
                <h1 className="app-tab-heading">{content.heading}</h1>
                {content.statement ? (
                  <p className="app-tab-statement">{content.statement}</p>
                ) : null}
              </>
            ) : null}
          </motion.section>
        </AnimatePresence>
      </main>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
