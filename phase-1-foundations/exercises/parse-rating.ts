export function parseRating(input: unknown): number | null {
  // Number.isFinite rejects NaN and Infinity; typeof narrows the type for TypeScript.
  if (typeof input !== "number" || !Number.isFinite(input)) {
    return null;
  }

  // Multiples of 0.5 become whole numbers when doubled (3.5 → 7; 3.25 → 6.5).
  const isValidStep = Number.isInteger(input * 2);

  if (!isValidStep) {
    return null;
  }

  // Inclusive range: 1 and 5 are valid ratings.
  if (input < 1 || input > 5) {
    return null;
  }

  return input;
}
