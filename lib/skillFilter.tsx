'use client';
import { createContext, useContext, useState, ReactNode } from 'react';

type SkillFilterContextType = {
  activeSkill: string | null;
  setActiveSkill: (skill: string | null) => void;
};

const SkillFilterContext = createContext<SkillFilterContextType | undefined>(undefined);

export function SkillFilterProvider({ children }: { children: ReactNode }) {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  return (
    <SkillFilterContext.Provider value={{ activeSkill, setActiveSkill }}>
      {children}
    </SkillFilterContext.Provider>
  );
}

export function useSkillFilter() {
  const ctx = useContext(SkillFilterContext);
  if (!ctx) throw new Error('useSkillFilter must be used within SkillFilterProvider');
  return ctx;
}

/**
 * Normalize skill names for matching across Skills section labels and Project stack pills.
 * e.g. "scikit-learn" matches "scikit-learn", "Python" matches "Python".
 * We lowercase and strip non-alphanumeric.
 */
export function normalizeSkill(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]/g, '');
}

/**
 * Aliases — when a user clicks a skill on the left, also match these alternate names in project stacks.
 */
const SKILL_ALIASES: Record<string, string[]> = {
  'google cloud platform': ['gcp', 'dataproc'],
  'aws (lambda, ecs fargate)': ['aws lambda', 'ecs fargate', 'aws'],
  'sql': ['postgresql', 'sqlite'],
  'javascript / typescript': ['javascript', 'typescript', 'express.js', 'react', 'chrome extension'],
  'tensorflow / keras': ['tensorflow', 'keras'],
  'hadoop / hdfs': ['hadoop', 'hdfs'],
  'git / github': ['git', 'github'],
  'hubspot cms / hubl': ['hubspot', 'hubspot cms', 'hubl'],
  'arimax / time series': ['arimax'],
  'matplotlib': ['matplotlib'],
  'rest apis': ['rest', 'rest api', 'rest apis', 'flask', 'fastapi', 'express.js'],
};

/**
 * Check whether a project's stack contains the given skill.
 * Uses word-boundary matching so "Java" doesn't match "JavaScript".
 * Splits skills on slashes and spaces so "JavaScript / TypeScript" matches either.
 * Also checks aliases (e.g., "Google Cloud Platform" matches "GCP").
 */
export function projectMatchesSkill(stack: string[], skill: string | null): boolean {
  if (!skill) return false;
  // Build the list of strings to try matching against each stack item.
  const variants = new Set<string>();
  // Split on slash: "JavaScript / TypeScript" → "JavaScript", "TypeScript"
  skill.split(/\s*\/\s*/).map((s) => s.trim()).filter(Boolean).forEach((v) => variants.add(v));
  // Add the full skill name itself
  variants.add(skill);
  // Add any aliases
  const aliases = SKILL_ALIASES[skill.toLowerCase()];
  if (aliases) aliases.forEach((a) => variants.add(a));

  return stack.some((tech) => {
    return Array.from(variants).some((variant) => techMatches(tech, variant));
  });
}

/**
 * Word-boundary match: "Java" matches "Java" but not "JavaScript".
 * Also handles compound words like "Apache Spark" matching "Spark".
 */
function techMatches(tech: string, skill: string): boolean {
  const techLower = tech.toLowerCase();
  const skillLower = skill.toLowerCase();

  // Exact match (after lowercasing)
  if (techLower === skillLower) return true;

  // Word-boundary match — skill must appear as a whole word in tech.
  // Escape regex special chars in skill first.
  const escaped = skillLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`(^|[\\s/-])${escaped}($|[\\s/-])`, 'i');
  return pattern.test(techLower);
}
