import { describe, expect, it } from "vitest";
import { shippingCost } from "./shipping-cost.ts";

describe("shippingCost", () => {
  // Invalid-input class: wrong type, and a number that isn't finite.
  it("returns null if weight is not a finite number", () => {
    expect(shippingCost("5")).toBeNull();
    expect(shippingCost(NaN)).toBeNull();
  });

  // Out-of-range class, including both boundaries of the range (0 and just over 30).
  it("returns null for weights outside the shippable range", () => {
    expect(shippingCost(-1)).toBeNull();
    expect(shippingCost(0)).toBeNull();
    expect(shippingCost(30.5)).toBeNull();
    expect(shippingCost(31)).toBeNull();
  });

  // Base tier, up to and including its boundary of 5 kg.
  it("charges 50 for kilograms up to and including 5kg", () => {
    expect(shippingCost(0.1)).toBe(50);
    expect(shippingCost(2)).toBe(50);
    expect(shippingCost(4.5)).toBe(50);
    expect(shippingCost(5)).toBe(50);
  });

  // Fractional weights (5.1, 12.5) are what distinguish "started kilogram" (Math.ceil)
  // from whole kilograms (Math.floor); whole weights like 7 give the same result either way.
  it("charges 10 for each started kilogram above 5kg", () => {
    expect(shippingCost(5.1)).toBe(60);
    expect(shippingCost(7)).toBe(70);
    expect(shippingCost(12.5)).toBe(130);
  });

  // Upper boundary of the valid range is included.
  it("accepts weights up to and including 30kg", () => {
    expect(shippingCost(30)).toBe(300);
  });
});
