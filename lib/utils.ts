type ClassValue = string | number | null | undefined | false;

/** Minimal, dependency-free class combiner — avoids pulling in clsx+tailwind-merge
 * for a project this size; add tailwind-merge only if class conflicts actually surface. */
export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(" ");
}
