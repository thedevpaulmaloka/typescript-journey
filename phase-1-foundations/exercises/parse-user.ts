export type User = { name: string; age: number };

// Validates untrusted data at a boundary. Each guard rejects one broken rule,
// grouped by field; the result is built only once everything has passed.
export function parseUser(input: unknown): User | null {
  // Arrays are objects too (typeof [] === "object"), so reject them explicitly.
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return null;
  }

  // name: read once, so every check and the result use the same value
  const rawName = "name" in input ? input.name : undefined;
  if (typeof rawName !== "string") {
    return null;
  }
  const trimmed = rawName.trim();
  if (trimmed === "") {
    return null;
  }

  // age: read once, then check the local copy
  const rawAge = "age" in input ? input.age : undefined;
  if (typeof rawAge !== "number" || !Number.isInteger(rawAge)) {
    return null;
  }
  if (rawAge < 0 || rawAge > 150) {
    return null;
  }

  return { name: trimmed, age: rawAge };
}
