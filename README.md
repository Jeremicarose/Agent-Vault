# AgentVault

**Agents with limits.**

> **Hedera Hello Future Apex Hackathon 2026** — AI & Agents Track

## Hackathon Submission

| | |
|---|---|
| **Live Demo** | [agent-vault-web.vercel.app](https://agent-vault-web-jeremicaroses-projects.vercel.app) |
| **Demo Video** | [YouTube](https://youtu.be/NyGqEoTo7u4) |
| **Simulated Walkthrough** | [90-second MP4](demo-video/agentvault-90s-demo.mp4) — labeled simulation; identifiers are illustrative. |
| **Smart Contract** | [`0x624f7c953dac044f3a38e7230c16f410cf7301d2`](https://hashscan.io/testnet/contract/0x624f7c953dac044f3a38e7230c16f410cf7301d2) |
| **Track** | AI & Agents |
| **Bounty** | Hashgraph Online |
| **Developer** | Jeremi Carose |

---

## Status

This is a prototype with working core paths and documented hardening work still open. Demo/simulation paths are disabled in production.

### Implemented now

| Area | What works today |
|---|---|
| Contracts | `AgentDelegator.sol`: ERC-7702 delegation, scoped session keys, grant/revoke, EIP-712, EIP-1271, batch execution. 36 Hardhat tests pass. |
| Web app | SIWX wallet auth, marketplace browsing/creation, encrypted proxy credentials, workflow builder, MCP server configuration. |
| MCP | Tool registry, OAuth bearer validation, stdio bridge, workflow tools, HCS tool-invocation logging helpers. |
| Payments | The proxy endpoint verifies on-chain ERC-20 `Transfer` events for supported Hedera chains and rejects reused intents/tx hashes. |
| Fail-closed production | `X-DEMO`, off-chain sessions, payment-failure fallbacks, and unauthenticated MCP dev access are blocked when `NODE_ENV=production`. |
| Quality gates | Typecheck, unit tests, contract tests, lint, build, and CI workflow are in place. |

### Planned / not production-ready

| Area | Still open |
|---|---|
| Web "Try it" panel | Simulation only. It uses `X-DEMO` outside production; production paid execution goes through the MCP path with a signed `X-PAYMENT` header. |
| Settlement | Reconciliation and partial-failure handling are tracked in milestone M2. |
| Security | External audit, certified egress policy, scope-aware auth rotation, and OAuth negative coverage are tracked in M3/M4. |
| Observability | Correlation IDs, staging dashboards, audit search/export, and alerting are tracked in M5. |
| Readiness | Key management, policy templates, trust dashboard, repo hygiene, and pilot readiness are tracked in M6. |
| Deployment | Testnet-focused and unaudited. Do not use with production funds. |

Open work is triaged in [GitHub milestones](https://github.com/Jeremicarose/Agent-Vault/milestones).

### Simulated 90-second walkthrough

The [MP4](demo-video/agentvault-90s-demo.mp4) walks the MCP paid path: discovery → scoped limits → signed `X-PAYMENT` → proxy gate → on-chain settlement → HCS audit. It is explicitly labeled **SIMULATED WALKTHROUGH**; wallet addresses, tx hashes, and session IDs are illustrative, and no private key or live wallet is used. The editable HyperFrames source is in [`demo-video/`](demo-video/), with the story, spec, and review notes alongside it.

### Project Description (100 words)

AgentVault is an agent-native execution fabric on Hedera that enables AI agents to safely interact with paid APIs and on-chain workflows using scoped, programmable permissions. Instead of sharing private keys, agents operate via session keys with explicit limits on protocols, assets, methods, and values. The platform includes a services marketplace, composable workflow engine, MCP server integration, and HCS-based audit trails. Smart contracts deployed on Hedera Testnet enforce session permissions on-chain, while HCS-10 provides agent identity registration. AgentVault delivers autonomous execution without autonomous risk — making Hedera a safe execution environment for AI agents.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Blockchain** | Hedera Testnet (EVM-compatible), Solidity smart contracts |
| **Smart Contracts** | AgentDelegator (ERC-7702 smart accounts, session keys), deployed via Hardhat |
| **Consensus** | Hedera Consensus Service (HCS) for immutable audit trails, HCS-10 agent identity |
| **Frontend** | Next.js 16, React 19, TailwindCSS, shadcn/ui |
| **Backend** | Next.js API routes, Drizzle ORM, PostgreSQL (Neon) |
| **Wallet** | Reown AppKit + SIWX (Sign-In With eXtendable), MetaMask |
| **AI Integration** | Model Context Protocol (MCP) server, stdio transport |
| **Cryptography** | RSA+AES hybrid encryption for API credentials, EIP-712 typed signatures |
| **Deployment** | Vercel (web app), pnpm monorepo |
| **Languages** | TypeScript, Solidity |

---

## Repository Structure

```
agent_vault/
├── apps/
│   ├── web/                    # Next.js web application
│   │   ├── app/                # App router pages & API routes
│   │   ├── features/           # Feature modules (proxy, workflows, authorization)
│   │   ├── lib/                # Shared utilities (db, auth, crypto, session keys)
│   │   └── scripts/            # Database seed scripts
│   └── mcp-server/             # MCP server (stdio + HTTP transports)
│       └── src/
│           ├── stdio-bridge.ts # Stdio MCP bridge for Claude Code
│           ├── server.ts       # HTTP MCP server with OAuth
│           ├── tools/          # Tool registry & proxy tools
│           ├── hcs/            # HCS audit trail & agent identity
│           ├── payment/        # Payment signing via session keys
│           └── auth/           # OAuth 2.1 provider
├── hardhat/                    # Smart contract development
│   └── contracts/
│       └── AgentDelegator.sol  # Session key + smart account contract
└── packages/                   # Shared packages
```

---

## What AgentVault Enables

- **Services Marketplace** — Browse and create API proxies. The web "Try it" panel is a simulation; real paid execution goes through MCP with on-chain verification.
- **Composable Workflows** — Chain API calls + on-chain actions into reusable automations
- **MCP Server Integration** — Expose tools to AI agents (Claude, ChatGPT) via Model Context Protocol
- **Bounded Autonomy** — Scoped session keys limit what agents can do (contracts, methods, values, time)
- **Immutable Audit Trail** — Tool invocations can be logged to HCS for verifiable transparency
- **Smart Account Upgrade** — EOAs upgraded to smart accounts via ERC-7702 delegation

---

## Core Architecture

```mermaid
flowchart LR
  AG["AI Agent\n(Claude / ChatGPT)"] --> MCP["MCP Server\nTool Discovery"]
  MCP --> AF["AgentVault\nAPI Proxies + Workflows\nPermission Enforcement"]:::good
  AF --> API["External APIs\nUsage-based payment"]
  AF --> HC["Hedera\nSmart Contracts"]:::good

  SK["Session Key\nScoped permissions"]:::good
  AG -. uses .-> SK
  SK -. authorizes .-> AF

  classDef good fill:#152a20,stroke:#4ade80,stroke-width:2px,color:#ffffff;
```

### How It Works

1. **User creates API services** — Wrap any API with payment, variables, and encrypted credentials
2. **User builds workflows** — Combine HTTP calls + on-chain transactions with data flow
3. **User configures MCP server** — Select which tools to expose to AI agents
4. **AI agent discovers tools** — Claude/ChatGPT connects via MCP and sees available capabilities
5. **Agent executes within bounds** — Session key enforces what the agent can access
6. **Actions are audited** — HCS logs every tool invocation with timestamps

---

## Setup & Testing Instructions

### Prerequisites

- Node.js 22+
- pnpm 9.15+
- MetaMask browser extension
- Claude Code CLI (for MCP testing)

### Quality gates

```bash
pnpm type-check        # all workspaces
pnpm test:unit         # package + app unit tests
pnpm test:contracts    # Hardhat contract tests
pnpm lint              # web lint
pnpm build             # full monorepo build
```

The same checks run in `.github/workflows/ci.yml`.

### 1. Clone & Install

```bash
git clone https://github.com/Jeremicarose/Agent-Vault.git
cd Agent-Vault
pnpm install
```

### 2. Environment Setup

```bash
cp apps/web/.env.example apps/web/.env.local
cp apps/mcp-server/.env.example apps/mcp-server/.env.local
```

Edit `apps/web/.env.local`:
```env
DATABASE_URL=<your-postgresql-url>
NEXT_PUBLIC_REOWN_PROJECT_ID=<from-cloud.reown.com>
SESSION_SECRET=<openssl-rand-base64-32>
```

Edit `apps/mcp-server/.env.local`:
```env
DATABASE_URL=<same-postgresql-url>
NEXT_APP_URL=http://localhost:3000
```

### 3. Database Setup

```bash
cd apps/web
pnpm db:push      # Create tables
pnpm db:seed      # Seed demo data (Token Price API + workflow)
```

### 4. Start the Application

```bash
# Terminal 1: Start the web app
pnpm dev:web

# Terminal 2: Start the MCP server (stdio mode for Claude Code)
pnpm dev:mcp
```

### 5. Test the Web Application

1. Open http://localhost:3000 — redirects to the Services Marketplace
2. **Connect Wallet** — Click "Connect Wallet", select MetaMask, sign the SIWX message
3. **Browse Services** — See Token Price API and Hedera Account Balance services
4. **Try a Service (simulation)** — Click on Token Price API → "Make Request" → see live CoinGecko data. This panel sends `X-DEMO` outside production and is not a paid execution path.
5. **Create a Service** — Go to Dashboard → Create a new API proxy
6. **Build a Workflow** — Go to Workflows → Create an automation chaining API + on-chain steps
7. **Configure AI Agent** — Go to Dashboard → AI Agent Hub → Create MCP server, assign tools

### 6. Test MCP Integration with Claude

```bash
# Add the AgentVault MCP server to Claude Code
claude mcp add agentvault -- \
  npx tsx apps/mcp-server/src/stdio-bridge.ts my-agent

# Start Claude Code
claude

# Ask Claude to use AgentVault tools:
> "Use the token_price_api tool to get the current price of HBAR"
> "Use hedera_account_balance to look up account 0.0.98"
> "Get the price of bitcoin and ethereum, then check account 0.0.1234"
```

Claude will discover the tools via MCP, call the AgentVault proxy, which fetches real data from CoinGecko and Hedera Mirror Node.

### 7. Test on Production

Visit the live deployment: https://agent-vault-web-jeremicaroses-projects.vercel.app

1. Connect MetaMask (Hedera Testnet)
2. Get testnet HBAR from https://portal.hedera.com/faucet
3. Browse services in the marketplace. The web "Try it" panel is a simulation; production paid calls require a signed `X-PAYMENT` header from the MCP path.

---

## Smart Contract

**AgentDelegator** — deployed on Hedera Testnet at [`0x624f7c953dac044f3a38e7230c16f410cf7301d2`](https://hashscan.io/testnet/contract/0x624f7c953dac044f3a38e7230c16f410cf7301d2)

Features:
- ERC-7702 smart account upgrade (EOA → smart account)
- Session key management (grant, revoke, validate)
- Scoped permissions (allowed targets, selectors, time bounds)
- EIP-712 typed data for session signatures
- EIP-1271 signature validation for off-chain operations

---

## Demo Scenario

In the demo, an AI agent (Claude) interacts with Hedera through AgentVault:

1. **Discovers tools** — Claude connects via MCP and sees `token_price_api` and `hedera_account_balance`
2. **Fetches live data** — Calls CoinGecko for HBAR price and Mirror Node for account balances
3. **Reasons over results** — Analyzes price data, calculates portfolio values
4. **Executes workflows** — Chains API calls with on-chain actions (price check → transfer)

This scenario is a simulation in the web UI. The MCP paid path is the real execution path: it signs a scoped payment header, the proxy verifies the on-chain transfer, and tool invocations are logged to HCS. No private keys are shared.

---

## Key Differentiators

| Feature | Description |
|---|---|
| **Zero Key Sharing** | Agents use scoped session keys, never the owner's private key |
| **Composable Execution** | Mix HTTP APIs + smart contract calls in single workflows |
| **MCP Native** | First-class Model Context Protocol support for Claude & ChatGPT |
| **HCS Audit Trail** | Immutable, verifiable log of every agent action on Hedera |
| **Usage-Based Payments** | APIs priced per-request; proxy verifies ERC-20 `Transfer` events on supported Hedera chains. Web UI is simulation-only. |
| **Visual Builder** | No-code workflow editor with drag-and-drop step configuration |

---

## License

MIT

---

## Links

- Live Demo: https://agent-vault-web-jeremicaroses-projects.vercel.app
- Source Code: https://github.com/Jeremicarose/Agent-Vault
- Smart Contract: https://hashscan.io/testnet/contract/0x624f7c953dac044f3a38e7230c16f410cf7301d2
