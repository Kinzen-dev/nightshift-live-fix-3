export function parsePort(raw) {
  if (!/^-?\d+$/.test(raw)) {
    throw new RangeError("port must be an integer");
  }
  return Number(raw);
}
