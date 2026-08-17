"use client";

import {
  CalendarDays,
  CreditCard,
  Gem,
  Home,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export type AppTab = "today" | "prive" | "card" | "calendar" | "vault";

type BottomNavProps = {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
};

type NavItem = {
  id: AppTab;
  label: string;
  icon: LucideIcon;
};

const navItems: NavItem[] = [
  { id: "today", label: "Today", icon: Home },
  { id: "calendar", label: "Calendar", icon: CalendarDays },
  { id: "prive", label: "Privé", icon: Sparkles },
  { id: "card", label: "Card", icon: CreditCard },
  { id: "vault", label: "Vault", icon: Gem },
];

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav className="bottom-nav" aria-label="Primary navigation">
      <div className="bottom-nav-list" role="tablist">
        {navItems.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;
          const isPrive = id === "prive";

          return (
            <button
              key={id}
              id={`nav-tab-${id}`}
              className={`bottom-nav-item${isActive ? " is-active" : ""}${
                isPrive ? " bottom-nav-item--prive" : ""
              }`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls="app-tab-panel"
              onClick={() => onTabChange(id)}
            >
              <span className="bottom-nav-icon" aria-hidden="true">
                <Icon size={isPrive ? 20 : 19} strokeWidth={isActive ? 1.9 : 1.55} />
              </span>
              <span className="bottom-nav-label">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
