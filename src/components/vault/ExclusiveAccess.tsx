import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { VaultPrivilege } from "@/data/vault";
import { formatINR } from "@/lib/formatCurrency";

export function ExclusiveAccess({ privileges, heldIds, expandedColdplay, reminderSet, onHold, onToggleColdplay, onReminder, onAskPrive }: {
  privileges: VaultPrivilege[];
  heldIds: Set<string>;
  expandedColdplay: boolean;
  reminderSet: boolean;
  onHold: (id: string) => void;
  onToggleColdplay: () => void;
  onReminder: () => void;
  onAskPrive: () => void;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <section className="exclusive-access" aria-labelledby="exclusive-title">
      <p id="exclusive-title" className="prive-system-label">Exclusive access</p>
      <div className="vault-access-list">
        {privileges.map((item, index) => {
          const held = heldIds.has(item.id);
          const isColdplay = item.id === "coldplay";
          const holdable = item.id === "nmacc" || item.id === "masque";
          const heldCopy = item.id === "nmacc" ? "Seats held · 20 min" : "Table held · 20 min";
          return (
            <motion.article key={item.id} className={`vault-access-card${held ? " is-held" : ""}`}
              initial={reduceMotion ? false : { opacity: 0, y: 7 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: reduceMotion ? 0 : 0.26, delay: reduceMotion ? 0 : index * 0.03 }}>
              <div className="vault-card-state"><span>{held ? "Held" : "Unlocked"}</span><small>{item.accessType}</small></div>
              <h2>{item.title}</h2><p className="vault-card-location">{item.location}</p>
              <div className="vault-card-detail"><span>{item.timing}</span><span>{item.availability}</span></div>
              <div className="vault-card-value"><span>{item.valueLabel}</span><strong>{formatINR(item.value)}</strong></div>
              <div className="vault-reason"><span>Why this is in your Vault</span><p>{item.reason}</p></div>
              <button className={`primary-action${held ? " is-confirmed" : ""}`} type="button" disabled={held}
                onClick={() => isColdplay ? onToggleColdplay() : holdable ? onHold(item.id) : onAskPrive()}>
                {held ? heldCopy : isColdplay && expandedColdplay ? "Hide access" : item.action}
              </button>
              <AnimatePresence>{isColdplay && expandedColdplay ? (
                <motion.div className="presale-window" initial={reduceMotion ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <p className="prive-system-label">Your Premier window</p>
                  <dl><div><dt>Priority access</dt><dd>21 AUG · 10:00</dd></div><div><dt>Allocation</dt><dd>2 tickets</dd></div><div><dt>Booking window</dt><dd>30 min before general release</dd></div><div><dt>Member verification</dt><dd>Premier card required</dd></div></dl>
                  <button type="button" className={`vault-secondary-action${reminderSet ? " is-confirmed" : ""}`} onClick={onReminder} disabled={reminderSet}>{reminderSet ? "Reminder set" : "Set reminder"}</button>
                </motion.div>
              ) : null}</AnimatePresence>
              {item.id === "masque" && held ? <p className="vault-held-note">Added to your evening</p> : null}
              {!holdable && !isColdplay ? <button type="button" className="vault-prive-link" onClick={onAskPrive}>Ask Privé to handle it</button> : null}
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
