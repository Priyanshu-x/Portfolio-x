import { describe, it, expect } from "vitest";
import {
  profile,
  projects,
  skills,
  experience,
  achievements,
  education,
  certifications,
  terminalCommands,
} from "@/data/portfolio";
import { NAV_ITEMS } from "@/components/layout/navigation";

describe("portfolio data & architecture integrity", () => {
  it("contains valid profile and contact details", () => {
    expect(profile.name).toBe("Priyanshu Kushwaha");
    expect(profile.email).toContain("@");
    expect(profile.github).toMatch(/^https:\/\/github\.com\//);
    expect(profile.linkedin).toMatch(/^https:\/\/linkedin\.com\//);
  });

  it("defines featured and additional projects with required metadata", () => {
    expect(projects.length).toBeGreaterThanOrEqual(4);
    const featured = projects.filter((p) => p.featured);
    expect(featured.length).toBeGreaterThanOrEqual(2);
    for (const project of projects) {
      expect(project.number).toBeTruthy();
      expect(project.title).toBeTruthy();
      expect(project.problem).toBeTruthy();
      expect(project.tech.length).toBeGreaterThan(0);
    }
  });

  it("includes structured skills, experience, achievements, education, and certs", () => {
    expect(Object.keys(skills).length).toBe(8);
    expect(experience.length).toBeGreaterThanOrEqual(1);
    expect(achievements.length).toBeGreaterThanOrEqual(4);
    expect(education.length).toBeGreaterThanOrEqual(1);
    expect(certifications.length).toBeGreaterThanOrEqual(1);
  });

  it("preserves expected terminal commands and nav items", () => {
    for (const cmd of [
      "help",
      "about",
      "skills",
      "projects",
      "experience",
      "achievements",
      "education",
      "certs",
      "contact",
      "resume",
    ]) {
      expect(terminalCommands[cmd]).toBeTruthy();
    }
    expect(NAV_ITEMS.map((n) => n.id)).toEqual([
      "about",
      "projects",
      "skills",
      "experience",
      "achievements",
      "contact",
    ]);
  });

  it("provides multi-screenshot click feeds for Kaizen, File-Board, Chattr, and FocusLock", () => {
    for (const name of ["Kaizen", "File-Board", "Chattr", "FocusLock"]) {
      const project = projects.find((p) => p.title === name);
      expect(project?.images?.length ?? 0).toBeGreaterThan(1);
    }
  });
});
