/** Move an existing DNS entry, rejecting stale forms and boundary moves. */
export function moveDnsEntry(
  entries: readonly string[],
  entry: unknown,
  direction: unknown,
): string[] | null {
  if (typeof entry !== "string" || (direction !== "up" && direction !== "down")) return null;
  const index = entries.indexOf(entry),
    next = index + (direction === "up" ? -1 : 1);
  if (index < 0 || next < 0 || next >= entries.length) return null;
  const ordered = [...entries];
  [ordered[index], ordered[next]] = [ordered[next], ordered[index]];
  return ordered;
}
