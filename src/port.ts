export function parsePort(raw) {
  const port = parseInt(raw, 10);
  if (!Number.isInteger(port)) {
    throw new RangeError("port must be an integer");
  }
  return port;
}
