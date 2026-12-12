# How the measurement works

1. Start warms the route and times six small HTTP requests. Ping is the middle pair averaged. Jitter averages absolute changes in consecutive timings before sorting. This does not measure game-server latency or packet loss.
2. Each direction starts at 256 KiB. The client chooses the next request to take roughly half a second, capped at 8 MiB. It waits for each response. It checks elapsed time between requests, so 3.5 seconds is a soft limit. The budget is 24 MiB per direction.
3. Speed in decimal Mbps equals transferred bytes × 0.008 divided by summed request milliseconds. The timer includes response reads and excludes upload data preparation. The worker streams 64 KiB blocks on download and counts uploaded bytes. The preview buffers responses.
4. The browser displays advice, stores successful results locally and exports CSV. The server needs no account database.

## Candidate deployment

Keep a dedicated Vercel frontend rooted at sites/linepulse. Serve measurement traffic directly from a separate approved HTTPS origin. The current relative URLs require an adapter. Handle cross-origin preflight outside timed samples, verify cache and compression behaviour, count both directions, and stop sessions at a server-enforced budget. Do not proxy payloads back through the frontend.

A single location measures one route. Expose the endpoint region and mark results inconclusive under saturation. Pause third-party network activity during measurements. Keep this workload off the Hermes host. No such changes were deployed.
