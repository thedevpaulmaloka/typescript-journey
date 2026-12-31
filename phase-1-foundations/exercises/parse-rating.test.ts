import { describe, expect, it } from "vitest";
import { parseRating } from "./parse-rating.ts";

describe("parseRating", () => {
  it("returns null if input is not a finite number", () => {
    expect(parseRating(NaN)).toBeNull();
    expect(parseRating("4")).toBeNull();
  });

  it("returns null if input is outside the boundary 1 -5 (inclusive)", () => {
    expect(parseRating(0)).toBeNull();
    expect(parseRating(0.5)).toBeNull();
    expect(parseRating(5.5)).toBeNull();
  });

  it("returns null if the rating is not in steps of 0.5", () => {
    expect(parseRating(1.2)).toBeNull();
    expect(parseRating(3.8)).toBeNull();
    expect(parseRating(3.25)).toBeNull();
  });

  it("accepts the rating and parses the value", () => {
    expect(parseRating(1)).toBe(1);
    expect(parseRating(3.5)).toBe(3.5);
    expect(parseRating(5)).toBe(5);
  });
});
