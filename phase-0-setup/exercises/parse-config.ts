// src/challenge.ts
type Config = {
  host: string;
  port: number;
  debug?: boolean;
};

// Validates untrusted input at a boundary. Each guard clause rejects one
// broken rule and returns early, so the happy path stays flat at the bottom.
export function parseConfig(input: unknown): Config | null {
  if (typeof input !== "object" || input === null) {
    return null;
  }

  // After this guard, TypeScript knows `input.host` is a string. No cast needed.
  if (
    !("host" in input) ||
    typeof input.host !== "string" ||
    input.host.trim() === ""
  ) {
    return null;
  }

  if (
    !("port" in input) ||
    typeof input.port !== "number" ||
    !Number.isInteger(input.port) ||
    input.port < 1 ||
    input.port > 65535
  ) {
    return null;
  }

  // `debug` is optional: only reject it when it's present AND not a boolean.
  if ("debug" in input && typeof input.debug !== "boolean") {
    return null;
  }

  const config: Config = { host: input.host, port: input.port };

  // Add `debug` only when it was supplied, so an absent value stays absent
  // (exactOptionalPropertyTypes: `debug?:` means "may be missing").
  // The check is repeated because TypeScript can't carry the narrowing
  // from the guard above into this line.
  if ("debug" in input && typeof input.debug === "boolean") {
    config.debug = input.debug;
  }

  return config;
}
