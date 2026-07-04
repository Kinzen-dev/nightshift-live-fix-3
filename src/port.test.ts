import { describe, expect, test } from "bun:test";
import { parsePort } from "./port";

describe("parsePort", () => {
  test("parses a valid numeric string into an integer port", () => {
    expect(parsePort("3000")).toBe(3000);
  });

  test("throws a RangeError when the input is not an integer port", () => {
    expect(() => parsePort("not-a-port")).toThrow(RangeError);
    expect(() => parsePort("not-a-port")).toThrow("port must be an integer");
  });
});
