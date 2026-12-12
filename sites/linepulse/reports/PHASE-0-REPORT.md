# LinePulse • Phase 0 decision

**HOLD public release. Continue a limited measurement experiment.** 12 December 2026.

A simulated 500 Mbps connection returned a median 376.55 Mbps. A customer could reasonably blame their provider for a gap our own method can create. An ideal timing control still returned just 400.5 Mbps. Fix this before adding features or spending money.

| Decision area | Evidence | Status |
|---|---|---|
| Baseline and build | [Original source verified](BASELINE-AUDIT.md), isolated branch and matching build | Complete |
| Core behaviour | [26 of 26 checks](tests.txt) passed using Node | Local checks pass |
| Accuracy | [80 runs](ACCURACY-REPORT.md), four of seven rated profiles missed target, gigabit exploratory | Hold |
| Browser and device readiness | Source inspected, no rendered or real phone verification | Open |
| Hosting | [20 uploads above the default function limit](INFRASTRUCTURE.md), provider permission and capacity pending | Hold |
| Economics | [Example costs](ECONOMICS.md) of $44 for 100,000 tests if one server suffices. At $2 RPM and 1.5 tests per view, break-even is 22,000 views. | Conditional |
| Competitive value | [Five published approaches](COMPETITORS.md) reviewed. Test guided repeat comparisons. | Hypothesis |
| Production isolation | No purchases, production deployment, changes to other utilities or DNS | Preserved |

The audit is complete within the available environment. Release acceptance is incomplete. No field-verified speed range or proven ad margin exists.

## What would change the decision?

First compare bounded parallel and sustained transfers with the same data budget. Proceed to a pilot only after independent rate validation, real browser checks, approved hosting and measured capacity costs. The complete [test plan](../docs/TEST-PLAN.md), [open findings](DEFECT-REGISTER.md) and [roadmap](../docs/ROADMAP.md) describe the next checks.
