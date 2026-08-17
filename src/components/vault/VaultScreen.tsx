"use client";

import { useState } from "react";
import { vaultPrivileges, vaultValueSummary } from "@/data/vault";
import { formatINR } from "@/lib/formatCurrency";
import { AccessPass } from "./AccessPass";
import { ExclusiveAccess } from "./ExclusiveAccess";
import { MilestoneVault } from "./MilestoneVault";

export function VaultScreen({ onAskPrive }: { onAskPrive: () => void }) {
  const [heldIds, setHeldIds] = useState<Set<string>>(() => new Set());
  const [expandedColdplay, setExpandedColdplay] = useState(false);
  const [reminderSet, setReminderSet] = useState(false);
  const totalValue = vaultValueSummary.reduce((sum, item) => sum + item.value, 0);

  function hold(id: string) { setHeldIds((current) => new Set(current).add(id)); }

  return (
    <div className="vault-screen">
      <header className="vault-hero"><p className="text-micro">Vault</p><h1>Your card is a key.</h1><span>Access reserved for Premier members,<br />curated around how you live.</span></header>
      <div className="vault-status"><p className="prive-system-label">Premier access</p><div><span><strong>06</strong> privileges available</span><span><strong>02</strong> expiring soon</span><span><strong>01</strong> newly unlocked</span></div></div>
      <AccessPass />
      <ExclusiveAccess privileges={vaultPrivileges} heldIds={heldIds} expandedColdplay={expandedColdplay} reminderSet={reminderSet}
        onHold={hold} onToggleColdplay={() => setExpandedColdplay((open) => !open)} onReminder={() => setReminderSet(true)} onAskPrive={onAskPrive} />
      <section className="vault-value-summary" aria-labelledby="available-title"><p id="available-title" className="prive-system-label">Available to you</p><dl>{vaultValueSummary.map((item) => <div key={item.label}><dt>{item.label}</dt><dd>{formatINR(item.value)}</dd></div>)}</dl><div><span>Potential Premier value</span><strong>{formatINR(totalValue)}</strong></div></section>
      <MilestoneVault />
    </div>
  );
}
