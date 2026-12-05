// src/lib/bugdrop.ts
// Prefill for the BugDrop feedback widget (script tag in index.html).
// BugDrop looks up window.getBugDropPrefill by name each time its form opens
// and needs a plain object back synchronously (no Promise).
import type { Me } from "@/auth/useAuth";

export type BugDropPrefill = {
  name?: string;
  email?: string;
  descriptionTemplates?: {
    bug?: string;
    feature?: string;
    question?: string;
  };
};

declare global {
  interface Window {
    getBugDropPrefill?: () => BugDropPrefill;
    /** Set by the BugDrop script once it has loaded (it then fires "bugdrop:ready"). */
    BugDrop?: { open: () => void; close: () => void };
  }
}

export const bugDropTemplates = {
  bug: [
    "Was hast du gemacht? (Schritte)",
    "1. ",
    "",
    "Was hast du erwartet?",
    "",
    "Was ist passiert?",
    "",
    "Wie oft? (immer / manchmal / einmal)",
  ].join("\n"),
  feature: [
    "Was wünschst du dir?",
    "",
    "Wobei würde es dir helfen?",
  ].join("\n"),
  question: [
    "Was möchtest du wissen?",
    "",
    "Was hast du schon versucht?",
  ].join("\n"),
};

export function buildBugDropPrefill(me: Me | null | undefined): BugDropPrefill {
  return {
    name: me?.name || undefined,
    email: me?.email || undefined,
    descriptionTemplates: bugDropTemplates,
  };
}

/** Registers window.getBugDropPrefill; getMe is read on every call so it reflects the current login. */
export function installBugDropPrefill(getMe: () => Me | null | undefined) {
  window.getBugDropPrefill = () => buildBugDropPrefill(getMe());
}
