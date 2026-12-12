# Accuracy screen • 80 local HTTP trials

Each row contains ten complete tests. Target speeds are simulated line rates. Errors are the median of individual absolute percentage errors against the configured rate. Both directions must meet the row threshold. Do not infer real ISP performance.

| Down / up Mbps | RTT ms | Median down | Median up | Down error | Up error | Limit | Result |
|---|---:|---:|---:|---:|---:|---:|---|
| 5 / 1 | 150 | 3.70 | 0.90 | 26% | 10% | 15% | Miss |
| 10 / 2 | 100 | 7.70 | 1.70 | 23% | 15% | 10% | Miss |
| 25 / 5 | 60 | 21.50 | 4.40 | 14% | 12% | 10% | Miss |
| 50 / 10 | 40 | 45.00 | 9.10 | 10% | 9% | 10% | Meets at boundary |
| 100 / 20 | 30 | 90.35 | 18.60 | 9.65% | 7% | 10% | Meets |
| 250 / 50 | 20 | 215.65 | 47.35 | 13.74% | 5.30% | 15% | Meets |
| 500 / 100 | 20 | 376.55 | 92.95 | 24.69% | 7.05% | 15% | Miss |
| 1000 / 500 | 5 | 795.70 | 443.10 | 20.43% | 11.38% | Exploratory | Unrated |

All eight median HTTP ping values were within 0.31 ms of the programmed delay. This checks timing consistency under a known schedule. It does not validate jitter on real networks.

## Why the 500 result matters

At 500 Mbps, 24 MiB takes about 403 ms to transfer. The original algorithm uses five serial downloads on this ideal profile. Adding 20 ms each gives about 503 ms, or 400.5 Mbps even without local overhead. The observed median was another 23.95 Mbps lower. The ideal test alone misses the 15% goal. Latency and rate change together across rows, so avoid assigning every difference to line speed.

## Evidence and limitations

[Raw runs](loopback.json) · [Timing model](analysis.txt) · [Harness](../benchmarks/run.mjs)

The Node harness executes the original inline handlers with minimal UI stubs. Eight loopback servers run concurrently, one per profile. For each request the worker reads or generates real bytes. The server delays its response to approximate RTT plus payload serialization time, then sends the buffered response locally. Upload duration is emulated through acknowledgement timing. CPU contention, timers and local copying affect readings. There is no independent kernel shaper, TLS, cellular radio, WAN congestion or real TCP path in these profiles. A virtual clock repeats each schedule without local overhead. Neither experiment certifies a supported broadband range.
