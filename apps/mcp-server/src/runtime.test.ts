import { afterEach, describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { isDemoModeAllowed } from './runtime'

describe('isDemoModeAllowed', () => {
  const originalNodeEnv = process.env.NODE_ENV
  const originalMcpDevMode = process.env.MCP_DEV_MODE

  afterEach(() => {
    if (originalNodeEnv === undefined) delete process.env.NODE_ENV
    else process.env.NODE_ENV = originalNodeEnv

    if (originalMcpDevMode === undefined) delete process.env.MCP_DEV_MODE
    else process.env.MCP_DEV_MODE = originalMcpDevMode
  })

  it('allows demo mode in non-production environments', () => {
    process.env.NODE_ENV = 'development'
    assert.equal(isDemoModeAllowed(), true)
  })

  it('rejects demo mode in production', () => {
    process.env.NODE_ENV = 'production'
    assert.equal(isDemoModeAllowed(), false)
  })

  it('does not let MCP_DEV_MODE override production', () => {
    process.env.NODE_ENV = 'production'
    process.env.MCP_DEV_MODE = 'true'
    assert.equal(isDemoModeAllowed(), false)
  })
})
