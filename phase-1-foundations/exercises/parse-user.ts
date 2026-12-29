export type User = { name: string; age: number };

// Validates untrusted data at a boundary. Each guard rejects one broken rule,
// grouped by field; the result is built only once everything has passed.
export function parseUser(input: unknown): User | null {
  // Arrays are objects too (typeof [] === "object"), so reject them explicitly.
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return null;
  }

  // name: present, a string, and not blank once trimmed
  if (!("name" in input) || typeof input.name !== "string") {
    return null;
  }
  const trimmed = input.name.trim();
  if (trimmed === "") {
    return null;
  }

  // age: present, a whole number, within 0–150 inclusive
  if (
    !("age" in input) ||
    typeof input.age !== "number" ||
    !Number.isInteger(input.age)
  ) {
    return null;
  }
  if (input.age < 0 || input.age > 150) {
    return null;
  }

  return { name: trimmed, age: input.age };
}
