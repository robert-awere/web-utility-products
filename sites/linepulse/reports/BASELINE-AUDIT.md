# Baseline audit • 12 December 2026

Original Sites version 1, commit 0294a1fff6b490b2a3b65c3bb1d6b56aa5589a2b. GitHub base 887552c90692f40d8a41cb9b6ab5a0bcbe578c43. Scope is sites/linepulse only. No new product build or production release. The approved Phase 0 scope serves as the audit brief. No LinePulse spec exists in the base repository. Resolve that before feature development.

## Verified

- The original HTML, worker, preview, build script and package manifest were copied unchanged. Generated output matched the saved bundle byte for byte. See [hashes](baseline.sha256). The platform manifest and generated bundle are excluded.
- The local HTTP preview returned the expected HTML hash on port 5273. HTML is 13,299 bytes. No external application scripts, analytics or advertisements were found. The app generates test bytes and stores the last 30 successful results locally when possible. Network providers still see connection metadata.
- Source already compares measured download against an advertised plan. It rounds 342 of 500 Mbps to 68%. It does not compare contracted upload. The planner adds 25% headroom and rounds up.
- The stylesheet switches at 650 px to a smaller dial, two metric columns and stacked activity counters. This is a source review only.

## Limits

A clean build needs dist/server created first. Local Chromium lacked its executable and the remote browser could not access the local preview. No rendered desktop, mobile, physical device, production route, accessibility or Lighthouse pass is claimed. No live cross-provider speed test ran. Read [the test plan](../docs/TEST-PLAN.md) for the independent validation procedure.
