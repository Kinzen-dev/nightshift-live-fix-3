import { test, expect } from "bun:test";
import { parsePort } from "./port";

// Sentry error: "RangeError: port must be an integer".
// Root cause: an invalid/missing port (e.g. an unset PORT env var) parses to
// NaN via parseInt instead of failing fast, so the bad value silently
// propagates until something downstream (e.g. server.listen) blows up with
// this RangeError. parsePort must validate its own output and reject
// non-port values immediately, with a clear error.

test("parsePort returns the numeric port for a valid port string", () => {
  expect(parsePort("3000")).toBe(3000);
});

test("parsePort throws RangeError('port must be an integer') for a missing port", () => {
  expect(() => parsePort(undefined)).toThrow(RangeError);
  expect(() => parsePort(undefined)).toThrow("port must be an integer");
});

test("parsePort throws RangeError('port must be an integer') for a non-numeric port", () => {
  expect(() => parsePort("not-a-port")).toThrow("port must be an integer");
});

test("parsePort throws RangeError('port must be an integer') for an out-of-range port", () => {
  expect(() => parsePort("99999")).toThrow("port must be an integer");
});
