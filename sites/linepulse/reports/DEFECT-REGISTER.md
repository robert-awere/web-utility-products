# Open findings

| ID | Priority | Evidence | Closure check |
|---|---|---|---|
| LP01 | Release blocker | Serial HTTP timings miss four of seven rated profiles. | Rerun the full matrix on an independent shaper and meet both direction thresholds. |
| LP02 | Release blocker for default Functions | 20 trials exceed the standard upload request size. | Confirm the endpoint accepts the intended sizes under actual hosting limits. |
| LP03 | Major | Per-request caps do not enforce a total server session budget. | Verify byte accounting, saturation response and a spending cutoff in staging. |
| LP04 | Major | A valid JSON object instead of an array in history can break map or unshift. Source review. | Validate shape on read and recover with empty history. |
| LP05 | Major | No visibility interruption flag. A background pause may distort elapsed times. | Interrupt a test on iOS and Android and ensure misleading results are excluded. |
| LP06 | Moderate | Cancellation enters console.error even when requested. Error handling resets displayed metrics. | Cancel during both directions without a console error or saved result. |
| LP07 | Moderate | Original build assumes dist/server exists. | Make a future clean build create that folder automatically. Current README gives the workaround. |
| LP08 | Moderate | Download percentage can appear conclusive despite short or unstable transfers. | Hide unreliable comparisons and explain uncertainty. |

The original application is deliberately unchanged. Passing error-handling tests do not close these findings.
