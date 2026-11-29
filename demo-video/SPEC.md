# SPEC — AgentVault 90-second proof demo

GOAL: A viewer understands that an AI agent can call a paid API with a scoped session key, and that the payment and audit trail are verifiable end to end.

OUTPUT: HyperFrames, 1920×1080, 30 fps, H.264 delivery.

TIME: 90 s × 30 fps = 2700 frames. Cuts land on the shot boundaries below; no music clock.

LOOK:
- Ground: `#0B0F14` engineering desk with 2% deterministic grain and 5% vignette; no blobs, gradients or particles.
- Ink: `#E6EDF3`; muted `#7D8B99`; hairlines `#24303C` at 1 px.
- Accent: `#4ADE80` mint, allowed only on the active scope, the verified receipt and the final claim word.
- Display face: Inter 900, 96 px, -2% tracking, max two lines; body face: IBM Plex Mono 400/700, 30 px, 0 tracking.
- Medium: real product strings in terminal panels and API cards; 8 px corner radius, 1 px hairline borders, 24 px internal padding. No glass, no blur cards.
- Light and depth: flat UI, one 0.18 opacity contact shadow at 24 px blur under each primary panel; no rim light or glow.
- Safe area: 96 px outer margin; all key text inside 154 px title-safe band.
- Sound: no music bed (HeyGen CLI unavailable); bundled key-tick and stamp SFX only at visible actions; no voiceover and no synthesised tones.

OBJECTS:
- Tool card: `token_price_api` with a small `MCP tool` label; recognizable as a discoverable capability, not an abstract icon.
- Session key badge: mint-bordered card listing `target`, `selector`, `value`, `expiry`.
- Proxy request panel: one line showing `POST /api/proxy/token_price_api` and `X-PAYMENT: session-scoped`.
- Contract panel: code slice showing `executeWithSession(...)`, not a logo or generic Solidity icon.
- Settlement receipt: ERC-20 `Transfer` row with `to`, `amount >= price`, `txHash`.
- HCS audit row: timestamp, tool name, wallet, txHash, correlation ID.
- Cursor: small mint-tipped arrow with the label `agent`; used only on actual UI actions.

MOTION:
- Enter: `power4.out`, 12 frames, max 24 px travel; never fade-only.
- Checkpoint click: 6-frame scale pulse 1.00 → 1.04 → 1.00 on the target border only.
- Pipeline travel: one mint line draws left-to-right over 18 frames, `power2.inOut`; the receipt moves along it, never floats.
- Camera: 30-frame `power2.inOut` push on the active panel, max 1.12×; cuts are hard on the beat, not crossfades.
- Exit: 9-frame `power3.in` out to the next object; no bounce and no drifting holds.
- No title keeps moving after it lands. No element breathes or idles.

SHOTS:
1. Frames 0–210 (0–7 s) — Hook. Terminal types `get hbar price via token_price_api`; red `owner private key` badge is struck through and a mint `session key` badge takes its place. Reads: "No private key shared." Sound: key ticks + rejection thud + acceptance click. Hands off on the mint badge.
2. Frames 210–510 (7–17 s) — MCP discovery. Agent cursor selects the tool card; its schema expands one line at a time. Reads: "Agent discovers `token_price_api` through MCP." Sound: cursor click + two ticks. Hands off on the tool name becoming the request path.
3. Frames 510–840 (17–28 s) — Scoped payment. The session key badge expands to four limits; a payment header forms under it. Reads: "target · selector · value · expiry." Sound: four checkpoint clicks. Hands off on `X-PAYMENT`.
4. Frames 840–1170 (28–39 s) — Proxy gate. Request enters `/api/proxy/token_price_api`; a 402 gate turns green after intent, recipient, amount and txHash checks. Reads: "Proxy verifies before forwarding." Sound: four ticks + gate click. Hands off on the verified receipt.
5. Frames 1170–1500 (39–50 s) — Contract execution. Code slice highlights `executeWithSession(...)`; a transaction hash prints below it. Reads: "Scoped execution on AgentDelegator." Sound: scan tick + stamp. Hands off on the hash.
6. Frames 1500–1830 (50–61 s) — Settlement. ERC-20 `Transfer` row resolves; `amount >= price` is underlined; receipt stamped `settlement verified`. Reads: "On-chain transfer matched." Sound: stamp + low confirmation tone. Hands off on the receipt moving into the audit row.
7. Frames 1830–2190 (61–73 s) — HCS audit. One HCS row writes: timestamp, tool, wallet, txHash, correlation ID. Reads: "Every action is auditable." Sound: write tick + confirmation tone. Hands off on the correlation id becoming the claim underline.
8. Frames 2190–2370 (73–79 s) — Claim. One line: "Bounded autonomy. Visible proof." mint on `Visible`. Holds 4 s still after landing.
9. Frames 2370–2700 (79–90 s) — End card. `AgentVault` appears once, with `github.com/Jeremicarose/Agent-Vault` and `Prototype · testnet · unaudited`. Holds 7 s.

BANNED: black void with small floating elements; glow, bloom, neon, lens flares, particles; purple/blue gradients; cream paper with serif and mono labels; three cards in a row; KPI grids; everything fading and sliding up; docked logo; text that moves while read; fake wallet screenshots presented as real captures; claims of production readiness.

QA:
- Frame 0: terminal line plus red `owner private key` strike; no logo.
- Frame 180: `session key` badge visible and mint is the only accent.
- Frame 420: tool schema readable at 30 px.
- Frame 720: four scope limits readable.
- Frame 1020: proxy gate green after checks, not before.
- Frame 1380: `executeWithSession(...)` highlighted with txHash below.
- Frame 1740: `amount >= price` and `settlement verified` readable.
- Frame 2100: HCS row with correlation ID readable.
- Frame 2280: claim landed and still.
- Frame 2580: end card with honest prototype status.
