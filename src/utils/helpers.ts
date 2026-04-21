/* ═══════════════════════════════════════════════
   Nexus — Utility Helpers
   ═══════════════════════════════════════════════ */

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function classNames(...args: (string | false | null | undefined)[]): string {
  return args.filter(Boolean).join(' ');
}

export function calculatePriorityScore(
  userValue: number,
  businessImpact: number,
  effort: number,
  risk: number
): number {
  // Weighted score: higher value/impact → better; higher effort/risk → worse
  const score = ((userValue * 0.35 + businessImpact * 0.35) / Math.max((effort * 0.2 + risk * 0.1), 0.1)) * 10;
  return Math.round(Math.min(score, 100) * 10) / 10;
}

export function categorizeMvp(
  features: { priorityScore: number }[]
): { mustHave: number; shouldHave: number; couldHave: number; wontHave: number } {
  const sorted = [...features].sort((a, b) => b.priorityScore - a.priorityScore);
  const total = sorted.length;
  return {
    mustHave: Math.ceil(total * 0.25),
    shouldHave: Math.ceil(total * 0.25),
    couldHave: Math.ceil(total * 0.3),
    wontHave: total - Math.ceil(total * 0.25) - Math.ceil(total * 0.25) - Math.ceil(total * 0.3),
  };
}

export function truncate(str: string, len: number): string {
  return str.length > len ? str.slice(0, len) + '…' : str;
}
