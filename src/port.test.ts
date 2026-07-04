import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parsePort } from './port.ts';

// Reproduces Sentry error: "RangeError: port must be an integer".
// Root cause: an unset/invalid PORT (e.g. process.env.PORT undefined) parses
// to NaN instead of failing fast, so the bad value silently propagates until
// something downstream (e.g. server.listen) blows up with this RangeError.
test('parsePort throws RangeError("port must be an integer") for a missing port instead of returning NaN', () => {
  assert.throws(
    () => parsePort(undefined),
    { name: 'RangeError', message: 'port must be an integer' },
  );
});
