"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { experiences } from "@/data/experiences";
import { formatINR } from "@/lib/formatCurrency";
import { AgendaCard } from "./AgendaCard";
import { type CalendarDay, MonthStrip } from "./MonthStrip";

const baseDays: Omit<CalendarDay, "marker">[] = [
  { weekday: "Mon", date: 17 }, { weekday: "Tue", date: 18 }, { weekday: "Wed", date: 19 },
  { weekday: "Thu", date: 20 }, { weekday: "Fri", date: 21 }, { weekday: "Sat", date: 22 }, { weekday: "Sun", date: 23 },
];

export function CalendarScreen({ onAskPrive }: { onAskPrive: () => void }) {
  const [selectedDay, setSelectedDay] = useState(17);
  const [masqueHeld, setMasqueHeld] = useState(false);
  const [nearbyOpen, setNearbyOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const selectedExperiences = experiences.filter((experience) => experience.calendarDay === selectedDay).slice(0, 3);
  const days: CalendarDay[] = baseDays.map((day) => ({
    ...day,
    marker: day.date === 17 ? (masqueHeld ? "booked" : "suggested") : day.date === 20 ? "booked" : day.date === 22 ? "suggested" : "none",
  }));

  return (
    <div className="calendar-screen">
      <header className="calendar-heading"><p className="text-micro">Calendar</p><h1>August · curated for Aarav</h1><span>Mumbai · Lower Parel</span></header>
      <section className="location-intelligence" aria-labelledby="location-title">
        <p id="location-title" className="prive-system-label">Location intelligence</p>
        <h2>You&apos;re in Lower Parel.</h2>
        <p><strong>{formatINR(6400)}</strong> of relevant Premier value<br />is nearby tonight.</p>
        <small>Prototype location · while using Privé</small>
      </section>
      <MonthStrip days={days} selectedDay={selectedDay} onSelect={setSelectedDay} />
      <button className="nearby-toggle" type="button" aria-expanded={nearbyOpen} onClick={() => setNearbyOpen((open) => !open)}>What&apos;s around me?</button>
      <AnimatePresence>{nearbyOpen ? (
        <motion.div className="nearby-panel" initial={reduceMotion ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
          <p>Within 5 km</p><span>Masque · 1.8 km</span><span>NMACC · 4.6 km</span><strong>{formatINR(7200)} potential Premier value</strong>
        </motion.div>
      ) : null}</AnimatePresence>
      <section className="calendar-agenda" aria-labelledby="agenda-title">
        <p id="agenda-title" className="prive-system-label">{selectedDay === 17 ? "Today for you" : `August ${selectedDay}`}</p>
        <AnimatePresence mode="wait">
          <motion.div key={selectedDay} className="agenda-list" initial={reduceMotion ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {selectedExperiences.length ? selectedExperiences.map((experience, index) => (
              <AgendaCard key={experience.id} experience={experience} featured={index === 0}
                held={experience.id === "masque-tonight" && masqueHeld} onHold={() => setMasqueHeld(true)} onAskPrive={onAskPrive} />
            )) : <p className="agenda-empty">Nothing relevant enough to interrupt your day.</p>}
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
}
