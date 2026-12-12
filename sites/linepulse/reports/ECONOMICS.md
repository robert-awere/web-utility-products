# Can advertising cover the infrastructure?

**Possible, unproven.** US dollars per month. Prices inspected 12 December 2026. Reproduce with [analysis.mjs](../benchmarks/analysis.mjs).

The equally weighted 80-run sample averaged 16.49 MiB down, 10.64 MiB up and 20.06 requests per completed test. It is not a forecast of customer traffic. The model budgets the full 24 MiB outbound per test. At 1,000 tests that is 23.4375 GiB. To spend under $2 on variable outbound traffic, the effective rate must stay below $0.08533 per GiB.

The scripted cancellation after one block consumed 0.25 MiB of download payload. A simulated failure on the first upload attempted 24 MiB down and 0.25 MiB up. Real failed and cancelled sessions can cost more or less. They are excluded from the table. Repeated completed tests count as tests, never as extra pageviews.

## Example with a separate measurement server

[DigitalOcean Basic](https://www.digitalocean.com/pricing/droplets) lists a $24 monthly instance with 4,000 GiB. [Transfer rules](https://docs.digitalocean.com/products/droplets/details/pricing/) include free ingress and $0.01/GiB additional egress. Assume a full month, the whole allowance available and a separate $20 frontend budget. This is a pricing scenario, not a purchase or a capacity guarantee.

- Hosting = $44 + $0.01 × max(0, tests × 24 / 1024 − 4000).
- Revenue = tests / 1.5 × page RPM / 1000. The 1.5 tests per pageview and $2, $5 and $8 publisher page RPMs are hypothetical.
- Contribution below subtracts only the hosting model. Excludes labour, taxes, monitoring, backups, protocol overhead, extra nodes, frontend overages and advertising compliance costs.

| Tests | Outbound GiB | Hosting | Cost per 1k tests | At $2 RPM | At $5 RPM | At $8 RPM |
|---:|---:|---:|---:|---:|---:|---:|
| 10,000 | 234.38 | $44 | $4.40 | −$30.67 | −$10.67 | $9.33 |
| 100,000 | 2,343.75 | $44 | $0.44 | $89.33 | $289.33 | $489.33 |
| 1,000,000 | 23,437.50 | $238.38 | $0.238 | $1,094.96 | $3,094.96 | $5,094.96 |

At $2 RPM the first break-even point is 22,000 monthly pageviews or 33,000 tests. At $5 it is 8,800 views or 13,200 tests. At $8 it is 5,500 views or 8,250 tests. All fit the assumed allowance. At 100,000 tests break-even RPM is $0.66. Three tests per page doubles that to $1.32.

The low-volume case fails the $2 all-in cost target. Variable overage alone is about $0.234 per 1,000 full downloads. No measured publisher revenue, attainable traffic or single-server capacity supports a profit claim. Count abandoned tests and total billed bytes before revisiting these estimates.
