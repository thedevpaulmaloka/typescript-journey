export function shippingCost(weightKg: unknown): number | null {
  // `typeof` narrows to number for TypeScript; `Number.isFinite` also rejects NaN and Infinity.
  if (typeof weightKg !== "number" || !Number.isFinite(weightKg)) {
    return null;
  }

  // Shippable range: more than 0, up to and including 30 kg.
  if (weightKg <= 0 || weightKg > 30) {
    return null;
  }

  // Base tier: up to and including 5 kg.
  if (weightKg <= 5) {
    return 50;
  }

  // Every started kilogram above 5 costs 10 (5.1 kg starts 1 extra kilogram).
  const extraKg = Math.ceil(weightKg - 5);
  return 50 + extraKg * 10;
}
