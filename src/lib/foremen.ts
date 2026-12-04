/**
 * Shop foremen. They are left out of time-gap review, utilization, and shop status counts.
 * Match Fullbay employee names case-insensitively, with surrounding and repeated whitespace ignored.
 * Jimmy Shinkle is the Dayton shop foreman. Fullbay sometimes appends " (Full User)" to his name.
 */
export const FOREMEN = ["Thomas Flora", "James Benedict", "Isaac Stockslager", "Kevin Neal", "Jimmy Shinkle", "Jimmy Shinkle (Full User)"] as const;

/** Fullbay role tag that should not keep a foreman in the tech list. */
const FULL_USER_SUFFIX = /\s*\(\s*full\s+user\s*\)\s*$/i;

function personKey(name: string): string {
  return name.trim().replace(/\s+/g, " ").toLowerCase().replace(FULL_USER_SUFFIX, "").trim();
}

export function isForeman(name: string): boolean {
  const key = personKey(name);
  return FOREMEN.some((foreman) => personKey(foreman) === key);
}

/** Finding ids are `{day}-{shop}-{tech slug}-{sequence}`. A foreman slug in that position is the same exclusion. */
export function isForemanFindingId(findingId: string): boolean {
  return FOREMEN.some((foreman) => {
    const slug = personKey(foreman).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return slug.length > 0 && findingId.includes(`-${slug}-`);
  });
}
