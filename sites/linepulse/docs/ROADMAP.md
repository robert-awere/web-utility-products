# Next decisions

1. Document the product specification before new development. Keep this branch as the control.
2. Prototype a bounded transfer window. Compare at most two concurrent transfers with a single sustained transfer. Measure received bytes over shared wall time. Log warm-up separately and keep total data within the current cap.
3. Repeat the same eight profiles and a fixed-latency sweep. Abandon variants that improve fast downloads but harm slow links, uploads or cancellation.
4. Complete independent network and browser checks in [the plan](TEST-PLAN.md). Only advertise ranges supported by evidence.
5. Obtain hosting use and cost confirmation before a limited pilot. Measure user decisions, billed bytes and return visits before adding ads or buying a domain.
6. Require a separate production decision after all blockers close. No DNS, domain, hosting or production change is included here.
