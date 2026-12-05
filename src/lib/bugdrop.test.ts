import { describe, it, expect, afterEach } from "vitest";
import type { Me } from "@/auth/useAuth";
import {
  buildBugDropPrefill,
  bugDropTemplates,
  installBugDropPrefill,
} from "./bugdrop";

const anna: Me = { name: "Anna", email: "anna@example.com" };

describe("buildBugDropPrefill", () => {
  it("fills name, email and templates for a logged-in user", () => {
    expect(buildBugDropPrefill(anna)).toEqual({
      name: "Anna",
      email: "anna@example.com",
      descriptionTemplates: bugDropTemplates,
    });
  });

  it("leaves name and email empty when nobody is logged in", () => {
    const prefill = buildBugDropPrefill(null);
    expect(prefill.name).toBeUndefined();
    expect(prefill.email).toBeUndefined();
    expect(prefill.descriptionTemplates).toBe(bugDropTemplates);
  });

  it("keeps templates within BugDrop's 4000 character limit", () => {
    for (const template of Object.values(bugDropTemplates)) {
      expect(template.length).toBeLessThanOrEqual(4000);
    }
  });
});

describe("installBugDropPrefill", () => {
  afterEach(() => {
    delete window.getBugDropPrefill;
  });

  it("reads the current user on every call", () => {
    let me: Me | null = null;
    installBugDropPrefill(() => me);

    expect(window.getBugDropPrefill?.().name).toBeUndefined();
    me = anna;
    expect(window.getBugDropPrefill?.().name).toBe("Anna");
  });
});
