<div align="center">

# 🚀 k6 Load Test Suite

[![k6](https://img.shields.io/badge/k6-7D64FF?style=for-the-badge&logo=k6&logoColor=white)](https://k6.io)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

**A production-ready, modular k6 load testing template for any backend API.**

Supports progressive load phases from smoke testing to 100 VU full load — with auto-login, professional console output, and structured endpoint modules.

---

![k6](https://img.shields.io/badge/Tool-k6-7D64FF?style=flat-square&logo=k6)
![Node.js](https://img.shields.io/badge/Runtime-Node.js-339933?style=flat-square&logo=nodedotjs)
![Grafana](https://img.shields.io/badge/Monitoring-Grafana-F46800?style=flat-square&logo=grafana)
![Kubernetes](https://img.shields.io/badge/Deploy-Kubernetes-326CE5?style=flat-square&logo=kubernetes)

</div>

---

## 📋 Table of Contents

- [Features](#-features)
- [Supported Backends](#-supported-backends)
- [Quick Start](#-quick-start)
- [Project Structure](#-project-structure)
- [Configuration](#%EF%B8%8F-configuration)
- [Scenarios](#-scenarios)
- [Customization Guide](#-customization-guide)
- [Running Tests](#-running-tests)
- [Output & Reports](#-output--reports)
- [Scripts](#-scripts)
- [Monitoring](#-monitoring)
- [Contributing](#-contributing)

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🔄 **Progressive Load Phases** | Smoke → 30 VU → 50 VU → 100 VU → Spike |
| 🔐 **Auto-Login** | JWT token verification with automatic re-login fallback |
| 🎯 **Modular Endpoints** | Separate files for public, auth, CRUD, and consumption endpoints |
| 📊 **Professional Output** | ASCII banner with test phase, target, and endpoint listing |
| 🏷️ **Scenario Tagging** | Per-scenario counters and tags for granular analysis |
| 🔑 **Multi-Auth** | Supports both Bearer token and API key authentication |
| ⚙️ **Env-Driven** | All config via `.env` — zero hardcoded values |
| 📈 **Threshold Gates** | Automatic pass/fail based on latency and error rate SLAs |

---

## 🌐 Supported Backends

This template is **language-agnostic** and works with any REST API backend:

| Language | Framework Examples |
|:--------:|:-------------------|
| 🐍 **Python** | Django, FastAPI, Flask, Django Ninja |
| 🟢 **Node.js** | Express, Fastify, NestJS, Hapi |
| ☕ **Java** | Spring Boot, Quarkus, Micronaut |
| 🦀 **Rust** | Actix Web, Axum, Rocket |
| 🐹 **Go** | Gin, Echo, Fiber, Chi |
| 💎 **Ruby** | Rails, Sinatra, Hanami |
| 🐘 **PHP** | Laravel, Symfony, Slim |
| 🟣 **.NET** | ASP.NET Core, Minimal APIs |

> **Note:** You only need to customize the endpoint paths and login API in the configuration files.

---

## ⚡ Quick Start

### Prerequisites

```bash
# Install k6 (macOS)
brew install k6

# Install k6 (Linux)
sudo gpg -k
sudo gpg --no-default-keyring --keyring /usr/share/keyrings/k6-archive-keyring.gpg --keyserver hkp://keyserver.ubuntu.com:80 --recv-keys C5AD17C747E3415A3642D57D77C6C491D6AC1D68
echo "deb [signed-by=/usr/share/keyrings/k6-archive-keyring.gpg] https://dl.k6.io/deb stable main" | sudo tee /etc/apt/sources.list.d/k6.list
sudo apt-get update && sudo apt-get install k6

# Install k6 (Docker)
docker pull grafana/k6
```

### 1. Clone & Configure

```bash
git clone https://github.com/YOUR_USERNAME/k6-load-test.git
cd k6-load-test

# Copy env template and fill in your values
cp .env.example .env
```

### 2. Edit `.env`

```env
BASE_URL=https://api.yourapp.com
TEST_EMAIL=loadtest@yourapp.com
TEST_PASSWORD=YourSecurePassword123!
```

### 3. Run Smoke Test

```bash
export $(cat .env | xargs) && k6 run k6/scenarios/smoke.js
```

---

## 📁 Project Structure

```
k6-load-test/
├── .env.example               # 🔧 Environment template
├── .gitignore                 # 🚫 Excludes results, .env, reports
├── README.md                  # 📖 This file
│
├── k6/
│   ├── config.js              # ⚙️  Shared config, auth, thresholds, banner
│   │
│   ├── endpoints/             # 🎯 Modular endpoint definitions
│   │   ├── public.js          #    Public (no auth) endpoints
│   │   ├── auth-dashboard.js  #    Authenticated dashboard endpoints
│   │   ├── api-generator.js   #    CRUD / resource-heavy operations
│   │   └── consume-api.js     #    API consumption / external integration
│   │
│   └── scenarios/             # 🏃 Test scenario definitions
│       ├── smoke.js           #    1 VU,  30s   — functional check
│       ├── phase1-30vu.js     #    30 VU, 6 min — normal load
│       ├── phase2-50vu.js     #    50 VU, 6.5 min — peak load
│       ├── phase3-100vu.js    #    100 VU, 8 min — full load
│       └── spike.js           #    20→50→20 VU  — burst recovery
│
├── scripts/                   # 🛠️ Helper scripts (Python/Django example)
│   ├── create-test-user.sh    #    Create load test user in K8s pod
│   ├── create_user.py         #    Python script for user creation
│   ├── grant-full-access.sh   #    Grant RBAC permissions
│   └── grant_full_access.py   #    Python script for RBAC
│
├── monitor/                   # 📊 Pod monitoring scripts
│
└── results/                   # 📈 Test output (gitignored)
```

---

## ⚙️ Configuration

### Environment Variables

| Variable | Required | Default | Description |
|----------|:--------:|---------|-------------|
| `BASE_URL` | ✅ | `https://api.example.com` | Backend API base URL |
| `FE_URL` | ❌ | `https://app.example.com` | Frontend URL (for SSR tests) |
| `TEST_EMAIL` | ✅ | `loadtest@example.com` | Login email for auto-login |
| `TEST_PASSWORD` | ✅ | — | Login password |
| `JWT_TOKEN` | ❌ | — | Pre-fetched JWT (skips login if valid) |
| `API_KEY` | ❌ | — | API key for consumption endpoints |
| `METHOD_ID` | ❌ | — | Method ID for consumption endpoints |

### Threshold Configuration

| Metric | Normal (Phase 1-2) | Stress (Phase 3, Spike) |
|--------|:------------------:|:-----------------------:|
| p50 Latency | <200ms | <500ms |
| p95 Latency | <500ms | <2000ms |
| p99 Latency | <2000ms | <5000ms |
| Error Rate | <5% | <10% |

---

## 🏃 Scenarios

### Load Profile Overview

```
VU
100 ┤                              ┌─ Phase 3 ─┐
 50 ┤              ┌─ Phase 2 ─┐  │            │    ┌ Spike ┐
 30 ┤  ┌ Phase 1 ┐ │           │  │            │   ╱│       │╲
  1 ┤──┤ smoke   │─┤           │──┤            │──╱ │       │ ╲──
    └──┴─────────┴─┴───────────┴──┴────────────┴──┴─┴───────┴──→
```

| Scenario | File | VU | Duration | Purpose |
|----------|------|:--:|:--------:|---------|
| **Smoke** | `smoke.js` | 1 | 30s | Functional verification |
| **Phase 1** | `phase1-30vu.js` | 30 | 6 min | Normal production traffic |
| **Phase 2** | `phase2-50vu.js` | 50 | 6.5 min | Peak production traffic |
| **Phase 3** | `phase3-100vu.js` | 100 | 8 min | Full load + functional test |
| **Spike** | `spike.js` | 20→50→20 | 7 min | Burst recovery |

### VU Distribution (Phase 3 Example)

| Scenario Group | VU | % | What it Tests |
|----------------|:--:|:-:|---------------|
| 🌐 Public Browsing | 40 | 40% | Unauthenticated users browsing |
| 🔐 Auth Dashboard | 25 | 25% | Logged-in users on dashboard |
| 📝 CRUD Operations | 15 | 15% | Create/read/update workflows |
| 🔗 API Consumption | 12 | 12% | External API consumers |
| 🛡️ Admin Operations | 8 | 8% | Admin & access management |

---

## 🔧 Customization Guide

### Step 1: Configure Authentication

Edit `k6/config.js` — update the `autoLogin()` function:

```javascript
// Change the login endpoint and response parsing
const res = http.post(`${BASE_URL}/api/auth/login`, JSON.stringify({
    email: TEST_EMAIL, password: TEST_PASSWORD,
}), { headers: { 'Content-Type': 'application/json' } });

// Adjust response path for your API:
const token = body.payload?.token     // Django Ninja
           || body.access_token       // FastAPI / OAuth2
           || body.token              // Express / generic
           || body.data?.token;       // Wrapped response
```

### Step 2: Add Your Endpoints

Edit files in `k6/endpoints/`. Each file follows this pattern:

```javascript
import http from 'k6/http';
import { check, group, sleep } from 'k6';
import { Rate } from 'k6/metrics';
import { BASE_URL, authHeaders } from '../config.js';

const errorRate = new Rate('errors');

export function myEndpointGroup(token) {
    const h = authHeaders(token);

    group('My Feature — GET /api/my-endpoint', () => {
        const r = http.get(`${BASE_URL}/api/my-endpoint`, h);
        check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
    });

    sleep(Math.random() * 1 + 0.5);
}
```

### Step 3: Wire Into Scenarios

Import your functions into scenario files and add to the executor:

```javascript
import { myEndpointGroup } from '../endpoints/my-endpoints.js';

export function scenarioMyFeature(data) {
    myEndpointGroup(data.token);
}
```

---

## 🚀 Running Tests

### Basic Execution

```bash
# Load env vars
export $(cat .env | xargs)

# Progressive test sequence
k6 run k6/scenarios/smoke.js           # Step 1: Functional check
k6 run k6/scenarios/phase1-30vu.js     # Step 2: Normal load
k6 run k6/scenarios/phase2-50vu.js     # Step 3: Peak load
k6 run k6/scenarios/phase3-100vu.js    # Step 4: Full load (100 VU)
k6 run k6/scenarios/spike.js           # Step 5: Spike test
```

### With Report Export

```bash
mkdir -p results

# Console output + JSON summary
k6 run \
  --summary-export=results/phase3-100vu-summary.json \
  k6/scenarios/phase3-100vu.js

# Detailed metrics to JSON
k6 run \
  --out json=results/phase3-100vu-detail.json \
  k6/scenarios/phase3-100vu.js
```

### With Docker

```bash
docker run --rm -i \
  -e BASE_URL=https://api.yourapp.com \
  -e TEST_EMAIL=loadtest@yourapp.com \
  -e TEST_PASSWORD=YourPassword123! \
  -v $(pwd)/k6:/scripts \
  grafana/k6 run /scripts/scenarios/smoke.js
```

---

## 📊 Output & Reports

k6 automatically prints a comprehensive summary when each test finishes:

```
█ TOTAL RESULTS

  checks_total........: 450    5.2/s
  checks_succeeded....: 98.2%  442 out of 450
  checks_failed.......: 1.7%   8 out of 450

  HTTP
  http_req_duration...: avg=145ms  min=42ms  med=128ms  max=890ms  p(95)=320ms
  http_req_failed.....: 1.8%   18 out of 980
  http_reqs...........: 980    11.3/s

  EXECUTION
  iterations..........: 120    1.4/s
  vus.................: 100    min=0  max=100
```

### Export Options

| Flag | Output | Use Case |
|------|--------|----------|
| `--summary-export=file.json` | Summary JSON | Quick metrics snapshot |
| `--out json=file.json` | Full detail JSON | Per-request analysis |
| `--out csv=file.csv` | CSV | Spreadsheet / Excel |

---

## 🛠️ Scripts

> **Note:** Helper scripts in `scripts/` are examples for **Python (Django)** deployed on **Kubernetes**. Adapt them for your stack.

| Script | Purpose |
|--------|---------|
| `create-test-user.sh` | Creates a load test user inside the K8s pod |
| `create_user.py` | Django ORM script for user creation |
| `grant-full-access.sh` | Grants full RBAC permissions to load test user |
| `grant_full_access.py` | Django ORM script for permission assignment |

### Adapting for Other Frameworks

<details>
<summary><b>🟢 Node.js (Express/Fastify)</b></summary>

```javascript
// scripts/create-test-user.js
const bcrypt = require('bcrypt');
const db = require('./db');

async function createUser() {
  const hash = await bcrypt.hash('LoadTest2025!', 10);
  await db.query('INSERT INTO users (email, password, role) VALUES ($1, $2, $3)', [
    'loadtest@example.com', hash, 'admin'
  ]);
}
createUser();
```
</details>

<details>
<summary><b>☕ Java (Spring Boot)</b></summary>

```sql
-- scripts/create-test-user.sql
INSERT INTO users (email, password, role, active)
VALUES ('loadtest@example.com', '$2a$10$...hashed...', 'ADMIN', true);

INSERT INTO user_roles (user_id, role_id)
SELECT u.id, r.id FROM users u, roles r
WHERE u.email = 'loadtest@example.com' AND r.name = 'ADMIN';
```
</details>

<details>
<summary><b>🐹 Go (Gin/Echo)</b></summary>

```go
// scripts/create-test-user.go
package main

import (
    "golang.org/x/crypto/bcrypt"
    "database/sql"
)

func main() {
    hash, _ := bcrypt.GenerateFromPassword([]byte("LoadTest2025!"), 10)
    db, _ := sql.Open("postgres", os.Getenv("DATABASE_URL"))
    db.Exec("INSERT INTO users (email, password, role) VALUES ($1, $2, 'admin')",
        "loadtest@example.com", string(hash))
}
```
</details>

---

## 📡 Monitoring

### Kubernetes Pod Resources

```bash
# Real-time CPU/Memory monitoring
watch -n 5 'kubectl top pods -n YOUR_NAMESPACE --containers | grep YOUR_APP'

# Event monitoring
kubectl get events -n YOUR_NAMESPACE --watch
```

### Grafana Integration

If you have Grafana with Prometheus, monitor these panels during tests:
- **CPU Usage** — should stay below limits
- **Memory Usage** — watch for leaks during sustained load
- **Network I/O** — correlate with k6 request rate
- **Pod Restarts** — should be zero during tests

---

## 🤝 Contributing

1. Fork this repository
2. Create your feature branch (`git checkout -b feature/add-websocket-test`)
3. Add your endpoints in `k6/endpoints/`
4. Add or update scenarios in `k6/scenarios/`
5. Update this README if needed
6. Commit (`git commit -am 'feat: add websocket load test'`)
7. Push (`git push origin feature/add-websocket-test`)
8. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**Built with ❤️ using [k6](https://k6.io) by [Grafana Labs](https://grafana.com)**

[![k6 Docs](https://img.shields.io/badge/k6_Docs-7D64FF?style=flat-square&logo=k6&logoColor=white)](https://k6.io/docs/)
[![Grafana Cloud](https://img.shields.io/badge/Grafana_Cloud-F46800?style=flat-square&logo=grafana&logoColor=white)](https://grafana.com/products/cloud/)

</div>
