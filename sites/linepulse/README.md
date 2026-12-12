# LinePulse • Phase 0

[Read the release decision](reports/PHASE-0-REPORT.md) · [Accuracy](reports/ACCURACY-REPORT.md) · [Operating costs](reports/ECONOMICS.md)

LinePulse measures file transfers between a browser and a server. A slow result can reflect the route, device or test itself. It cannot prove a provider broke a contract.

This branch preserves the original five source files. The audit adds tests and evidence only. No production setup is included. Opening index.html as a file will not provide the three server endpoints.

## Run locally

Use Node 24 (tested on 24.24.0) and a trusted local network. No package installation, keys or account required. From the repository root on macOS or Linux run

```sh
cd sites/linepulse
mkdir -p dist/server
npm run build
npm run dev -- --port 5173
```

Open http://127.0.0.1:5173 and press Start. The original preview listens on all interfaces. Keep it private and stop it with Ctrl+C. A local test measures this computer, not your broadband.

## Reproduce the audit

From this directory after building, run

```sh
node --test tests/audit.test.mjs
node benchmarks/analysis.mjs
```

The second command reads the saved 80 runs and performs an ideal timing simulation. For fresh measurements run the following in a disposable checkout. It replaces the checked-in JSON and uses several GiB of local traffic. Timing will vary.

```sh
node benchmarks/run.mjs
node benchmarks/analysis.mjs
```

For checksum verification use `sha256sum -c reports/baseline.sha256` or `shasum -a 256 -c reports/baseline.sha256` after building.

[Architecture](docs/ARCHITECTURE.md) · [Test plan](docs/TEST-PLAN.md) · [Defects](reports/DEFECT-REGISTER.md) · [Roadmap](docs/ROADMAP.md)
