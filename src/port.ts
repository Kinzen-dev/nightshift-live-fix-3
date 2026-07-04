export function parsePort(raw) {
  const port = parseInt(raw, 10);
  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new RangeError('port must be an integer');
  }
  return port;
}
