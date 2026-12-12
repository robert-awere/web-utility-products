# Verification plan

## Executed locally

- [26 automated checks](../reports/tests.txt) cover the worker, payload limits, five planner examples, plan comparison, calculation order, history cap, failure paths, storage denial and cancellation. The test harness uses DOM substitutes and synthetic errors.
- [80 loopback runs](../reports/ACCURACY-REPORT.md) compare measured rates to a delayed-response model. Ten per profile plus one virtual-clock control per profile. Three of seven rated profiles met both direction limits.
- The preview HTML matched the source. No browser rendering was verified.

## Required independent retest

1. Use two separate machines on a wired path with capacity above the highest target. Shape both directions and RTT at an intermediate device. Independently verify the achieved rates using a sustained transfer and interface counters before and after each batch. Record if the reference itself saturates.
2. Repeat the eight rows in the accuracy report. Run ten samples each, changing only one factor in a second series at fixed RTT. Report failures, range, median absolute percentage error and coefficient of variation. Target at most 10% variation and HTTP median within 10 ms of an equivalent reference. Keep gigabit exploratory.
3. Alternate the original and candidate algorithms. Keep the 48 MiB payload limit. Compare payload per result and avoid simply subtracting a guessed ping. Withhold ratings on ambiguous runs.
4. Run desktop Chrome, Edge, Firefox and Safari plus actual Android Chrome and iPhone Safari. Check 360 px layout, keyboard access, cancel in both directions, retries, denied storage, corrupted history, tab interruption, export and clear. Record browser versions, console errors, transfer totals and screenshots. Check Lighthouse separately while idle.
5. On the same connection, rotate LinePulse, FAST, Cloudflare and Ookla sequentially across three rounds. Record time, server region, device, connection, payload and result. Obtain agreement on data use first. Different paths can disagree. Never average competing tools into a reference.
6. Before hosting, exercise approved staging capacity in steps, stopping on saturation or budget limits. Confirm actual metered cost, privacy disclosure and no ads during tests.

No physical device, live competitor, independent shaper, multi-user capacity, or production tests have passed by implication.
