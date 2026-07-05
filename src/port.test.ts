import { describe, expect, test } from "bun:test";
import { parsePort } from "./port";

describe("parsePort", () => {
  test("returns the numeric port for a valid integer string", () => {
    expect(parsePort("8080")).toBe(8080);
  });

  test("rejects non-numeric input with a RangeError instead of silently returning NaN", () => {
    expect(() => parsePort("not-a-port")).toThrow(RangeError);
  });

  test("rejects decimal strings instead of silently truncating to an integer", () => {
    expect(() => parsePort("3000.5")).toThrow(RangeError);
  });

  test("rejects an empty string instead of silently returning NaN", () => {
    expect(() => parsePort("")).toThrow(RangeError);
  });

  test("rejects undefined input instead of silently returning NaN", () => {
    expect(() => parsePort(undefined)).toThrow(RangeError);
  });

  test("throws with a message identifying the validation failure", () => {
    expect(() => parsePort("abc")).toThrow("port must be an integer");
  });
});
