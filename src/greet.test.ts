import { describe, expect, it } from "vitest";
import { greet } from "./greet.ts";

describe("greet", () => {
  it("greets the given name", () => {
    expect(greet("Paul")).toBe("Hello, Paul!");
  });

  it("falls back to a generic greeting when the name is empty", () => {
    expect(greet("")).toBe("Hello, there!");
  });

  it("trims whitespace around the name", () => {
    expect(greet("  Paul  ")).toBe("Hello, Paul!");
  });

  it("falls back to a generic greeting when the name has only whitespace", () => {
    expect(greet("   ")).toBe("Hello, there!");
  });
});
