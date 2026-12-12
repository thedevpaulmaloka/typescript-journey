export function greet(name: string): string {
  // Normalise once, so the empty check and the greeting agree on what "the name" is.
  const trimmed = name.trim();

  // Guard clause: blank names (empty or whitespace-only) get a generic greeting.
  if (trimmed === "") {
    return "Hello, there!";
  }

  return `Hello, ${trimmed}!`;
}
