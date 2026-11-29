/**
 * Runtime environment guards shared by MCP execution paths.
 *
 * Demo and simulation paths are only available outside production. No
 * environment variable can re-enable a demo bypass once NODE_ENV=production.
 */
export function isDemoModeAllowed(): boolean {
  return process.env.NODE_ENV !== 'production'
}
