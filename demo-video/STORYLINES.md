# AgentVault demo — storylines

Picked: **The receipt chain** — it follows the exact path you asked to show and one object (a tool invocation) travels through every step.

Assumptions: 90 s, 1920×1080, 30 fps, no voiceover, no music bed, sparse bundled SFX on visible actions, built from real product strings and statuses with illustrative identifiers; no HeyGen or paid assets.

## 1. The receipt chain (picked)

**Device and form:** a tool-invocation receipt travels along one pipeline: MCP → proxy → scoped contract → settlement → HCS. Object-to-object chain; each shot ends on the thing that opens the next.

**What the viewer sees and feels:** an agent asks for HBAR price without touching a private key; the request becomes a bounded session-scoped call, a verified transfer, then a permanent audit entry. It feels like watching a receipt being stamped through five checkpoints.

**First two seconds:** a terminal line types `get hbar price via token_price_api`, while a red `private key` badge is crossed out and a green `session key` badge slides into its place.

**Beats:** hook → MCP tool discovery → scoped payment header → proxy verification → contract execution → on-chain transfer → HCS audit → one-line claim.

**Look:** near-black engineering desk ground `#0B0F14`, ink `#E6EDF3`, one accent mint `#4ADE80`, IBM Plex Mono for all system text, Inter for the two headline lines; hairline rules, no glow.

**Sound:** no music bed — the HeyGen CLI is unavailable here — so sparse bundled SFX only: key ticks on typed/printed lines and a stamp on gate, settlement, audit and claim. No voiceover or synthesised tones.

## 2. The locked door (bold)

**Device and form:** a scoped permission gate. Match cuts turn a keycard into a transaction signature, then into an HCS stamp.

**What the viewer sees and feels:** the agent tries to enter a paid API with a raw key; the door refuses. A scoped session key opens only the named route, and the ledger records the passage. It feels physical and security-first.

**First two seconds:** a door labelled `paid API` rejects a red `owner private key` card with a hard stop; a green `session key` card appears with four scope limits.

**Beats:** refusal → scope card → gate opens → contract check → settlement → audit stamp → claim.

**Look:** same ground and ink, but a single concrete door object and card material; accent mint appears only on the accepted card and stamp.

**Sound:** mechanical door click, rejection thud, acceptance click, stamp.

## 3. Console proof

**Device and form:** split terminal and audit-log panes. One dry run becomes a verified live receipt.

**What the viewer sees and feels:** a developer watches deterministic logs advance in two panes; the proof is the matching correlation ID in both. It feels like a code review, not a promo.

**First two seconds:** terminal prints `mcp → proxy → executeWithSession → HCS` and the audit pane scrolls to an empty topic.

**Beats:** command → dry run → payment header → on-chain match → HCS entry → claim.

**Look:** terminal-first, two ruled panes, IBM Plex Mono throughout, accent mint on verified lines only.

**Sound:** keyboard ticks, sparse metronome, one confirmation chime.

## Not used

- A character/mascot or avatar: off-message for an engineering proof video.
- A narrated walkthrough: not requested, and the source has no script.
