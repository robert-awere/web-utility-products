# Hosting options • 12 December 2026

| Option | Decision | Reason |
|---|---|---|
| Default Vercel Functions for all transfers | Reject unchanged | 20 of 80 local runs used an upload above 4.5 MB, including every 500/100 and 1000/500 run. The worker accepts 8 MiB. This is a size comparison, not an observed Vercel failure. |
| Vercel frontend and separate measurement node | First candidate | Direct browser traffic isolates transfer billing and allows a controlled reference endpoint. Start with a single region and a labelled test route. |
| Multiple regional nodes | Defer | Better geographical coverage requires separate capacity tests and spending controls. |

[Vercel payload guidance](https://vercel.com/docs/errors/function_payload_too_large) lists a 4.5 MB default and a 20 MiB opt-in beta for qualifying configurations. Do not assume eligibility. Smaller requests can worsen timing bias. Validate download streaming separately. [Washington DC rates](https://vercel.com/docs/pricing/regional-pricing/iad1) list $0.15 per additional GB after the included tier. Even outbound alone at that marginal rate would be $3.77 per 1,000 full downloads using decimal GB. [Origin traffic](https://vercel.com/docs/manage-cdn-usage) and compute may add charges.

[Hobby](https://vercel.com/docs/plans/hobby) is for personal noncommercial use. Review [fair use](https://vercel.com/docs/limits/fair-use-guidelines) and compare current plan terms before launch. For an independent node see [DigitalOcean limits](https://docs.digitalocean.com/products/droplets/details/limits/) and [pricing](ECONOMICS.md). No provider permission for sustained public testing has been established. No Hostinger plan terms, spare port capacity or dedicated isolation were verified.

## Before spending

Confirm permitted measurement traffic, burst and sustained port limits, pooled allowances, billing region, and usage caps. Benchmark concurrent clients against independent throughput and monitor endpoint saturation. Ten simultaneous 500 Mbps downloads would require at least 5 Gbps of usable egress. A monthly traffic allowance alone cannot guarantee this. Reject excess sessions rather than report congestion as a customer's slow line. Set request, byte and monthly cost ceilings plus a stop switch. No paid services were activated.
