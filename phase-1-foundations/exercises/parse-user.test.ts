import { describe, expect, it } from "vitest";
import { parseUser } from "./parse-user.ts";

describe("parseUser", () => {
  it("returns null if input is not an object", () => {
    expect(parseUser("abcd")).toBeNull();
    expect(parseUser(1234)).toBeNull();
    expect(parseUser(true)).toBeNull();
    expect(parseUser(undefined)).toBeNull();
    expect(parseUser(null)).toBeNull();
    expect(parseUser([])).toBeNull();
  });

  it("returns null if input is an array", () => {
    const input = Object.assign([], { name: "Paul", age: 28 });
    expect(parseUser(input)).toBeNull();
  });

  it("returns null if name property is missing", () => {
    expect(parseUser({ age: 28 })).toBeNull();
  });

  it("returns null if the value of name is not a string", () => {
    expect(parseUser({ name: 1234, age: 28 })).toBeNull();
  });

  it("returns null if the value of name is an empty string", () => {
    expect(parseUser({ name: "", age: 28 })).toBeNull();
  });

  it("returns null if the value of name is only whitespace", () => {
    expect(parseUser({ name: "   ", age: 28 })).toBeNull();
  });

  it("returns null if age property is missing", () => {
    expect(parseUser({ name: "Paul" })).toBeNull();
  });

  it("returns null if the value of age is not a number", () => {
    expect(parseUser({ name: "Paul", age: "28" })).toBeNull();
  });

  it("returns null if the value of age is not a whole number", () => {
    expect(parseUser({ name: "Paul", age: 28.5 })).toBeNull();
  });

  it("returns null if the age is outside of boundary (0 - 150)", () => {
    expect(parseUser({ name: "Paul", age: -1 })).toBeNull();
    expect(parseUser({ name: "Paul", age: 151 })).toBeNull();
  });

  it("returns the user with a trimmed name when the input is valid", () => {
    expect(parseUser({ name: " Paul  ", age: 28 })).toEqual({
      name: "Paul",
      age: 28,
    });
  });

  it("accepts the boundary ages 0 and 150", () => {
    expect(parseUser({ name: "Paul", age: 0 })).toEqual({
      name: "Paul",
      age: 0,
    });
    expect(parseUser({ name: "Paul", age: 150 })).toEqual({
      name: "Paul",
      age: 150,
    });
  });
});
