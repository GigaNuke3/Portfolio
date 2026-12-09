// What "Commission this" does to the note at the Desk. No imports, so the test can load it.
const STARTER = /^I'd like to commission: .+\.\n\n$/;

/** The note to show after "Commission this" on `title`: fills an empty note or replaces an earlier
 *  starter; null keeps what the visitor wrote. */
export function startNote(current: string, title: string): string | null {
  if (current.trim() && !STARTER.test(current)) return null;
  return `I'd like to commission: ${title}.\n\n`;
}
