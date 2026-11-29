# Review — AgentVault simulated walkthrough

Delivery: `agentvault-90s-demo.mp4` (90.000 s, 1920×1080, 30 fps, H.264 + AAC).

## Creative calls

- Built "The receipt chain" from `STORYLINES.md`: one tool invocation travels through MCP → proxy → scoped contract → settlement → HCS.
- Did not build "The locked door" or "Console proof". No mascot, avatar, or narrated walkthrough.
- No music bed because the HeyGen CLI is unavailable here. Sparse bundled SFX on ten visible actions; no voiceover and no synthesised tones.

## Measured

- `hyperframes check --json`: 0 errors. Lint 0 errors / 11 warnings. Runtime, layout, and contrast passed; 15 layout samples and 38/38 contrast checks passed.
- `ffprobe`: duration `90.000000`; video 1920×1080 at `30/1`; audio AAC, 90 s.
- `blackdetect`: one deliberate 0.833 s black lead-in at 0–0.833 s; no other black segment ≥ 0.5 s.
- `hyperframes audio`: ten onsets at 0.345, 3.045, 8.445, 18.445, 19.445, 20.445, 36.345, 57.345, 68.345, and 74.345 s. Integrated loudness -34.7 LUFS, no clipping.
- OCR on the 18 beat frames confirmed every scene label, the `SIMULATED WALKTHROUGH` badge on all content beats, "No private key shared" in the hook, and the prototype/testnet/unaudited disclaimer at the end.
- `hyperframes snapshot --review` generated 18 beats, 8 seams, and phone-width sheets locally under ignored `.hyperframes/artifacts/`.

## Not checked by this agent

- I could not visually watch the contact sheets or listen to the audio: this agent has no image or audio input. Frames were verified by OCR and automated checks only. Human sign-off should use the MP4 or the Studio preview.

## Weakest shot

- `t=44.5s` · scoped execution · shows a Solidity snippet rather than an executed result. With more time I would replace it with a compact illustrative relay result (`sessionId`, `target`, `status`) tied to the same correlation ID as the HCS row.

## Warnings kept on purpose

- The 11 lint warnings are one file-too-large, one dense-timeline, and nine nested-structure findings. The single-root 90-second timeline is intentional: it keeps the receipt chain seekable as one sequence and avoids cross-subcomposition timing drift. Check errors are zero and layout/contrast samples pass.
