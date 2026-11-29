/**
 * Internal service auth header builder for MCP-to-web calls.
 *
 * Kept in the MCP package so tests and builds do not depend on the Next.js
 * app's TypeScript module format.
 */
export function buildInternalServiceAuthHeader(): Record<string, string> {
  const secret = process.env.INTERNAL_SERVICE_SECRET
  if (!secret) {
    throw new Error('INTERNAL_SERVICE_SECRET is not configured')
  }

  return {
    Authorization: `Bearer ${secret}`,
  }
}
