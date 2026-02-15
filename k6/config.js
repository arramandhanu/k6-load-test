/**
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  k6 Load Test Suite — Shared Configuration                  ║
 * ╚══════════════════════════════════════════════════════════════╝
 *
 * All values are read from environment variables.
 * Set them via .env file or --env flags:
 *
 *   export $(cat .env | xargs) && k6 run k6/scenarios/smoke.js
 *   k6 run --env BASE_URL=https://api.example.com k6/scenarios/smoke.js
 */
import http from 'k6/http';

// ─────────────────────────────────────────────
// Environment
// ─────────────────────────────────────────────
export const BASE_URL = __ENV.BASE_URL || 'https://api.example.com';
export const FE_URL = __ENV.FE_URL || 'https://app.example.com';
export const API_KEY = __ENV.API_KEY || '';
export const METHOD_ID = __ENV.METHOD_ID || '';

// Pre-fetched JWT token (optional — leave empty to auto-login)
export const JWT_TOKEN = __ENV.JWT_TOKEN || '';

// Test user credentials for auto-login fallback
export const TEST_EMAIL = __ENV.TEST_EMAIL || 'loadtest@example.com';
export const TEST_PASSWORD = __ENV.TEST_PASSWORD || 'YourSecurePassword123!';

// ─────────────────────────────────────────────
// Thresholds
// ─────────────────────────────────────────────
export const THRESHOLDS = {
  http_req_duration: ['p(50)<200', 'p(95)<500', 'p(99)<2000'],
  http_req_failed: ['rate<0.05'],
  errors: ['rate<0.05'],
};

export const STRESS_THRESHOLDS = {
  http_req_duration: ['p(50)<500', 'p(95)<2000', 'p(99)<5000'],
  http_req_failed: ['rate<0.10'],
  errors: ['rate<0.10'],
};

// ─────────────────────────────────────────────
// Header Helpers
// ─────────────────────────────────────────────
export function authHeaders(token) {
  return { headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' } };
}
export function apiKeyHeaders(apiKey) {
  return { headers: { 'x-api-key': apiKey || API_KEY, 'Content-Type': 'application/json' } };
}
export function publicHeaders() {
  return { headers: { 'Content-Type': 'application/json' } };
}

// ─────────────────────────────────────────────
// setup() — verify token or re-login
// ─────────────────────────────────────────────
export function autoLogin() {
  // 1. Try existing token
  if (JWT_TOKEN) {
    const verify = http.get(`${BASE_URL}/api/user/profile/`, {
      headers: { Authorization: `Bearer ${JWT_TOKEN}`, 'Content-Type': 'application/json' },
    });
    if (verify.status === 200) {
      console.log('✅ Token valid');
      return { token: JWT_TOKEN };
    }
    console.log('⚠️  Token expired — re-logging in ...');
  }

  // 2. Auto-login
  // ╔══════════════════════════════════════════════════════╗
  // ║  CUSTOMIZE: Change this to match your login API     ║
  // ╚══════════════════════════════════════════════════════╝
  const res = http.post(`${BASE_URL}/api/auth/login`, JSON.stringify({
    email: TEST_EMAIL, password: TEST_PASSWORD,
  }), { headers: { 'Content-Type': 'application/json' } });

  if (res.status !== 200) {
    console.error(`❌ Login failed: ${res.status} ${res.body}`);
    return { token: '' };
  }

  // CUSTOMIZE: Adjust the response path to match your API
  const body = JSON.parse(res.body);
  const token = body.payload?.token || body.token || body.access_token || '';
  console.log(`✅ Logged in as ${TEST_EMAIL}`);
  return { token };
}

// ─────────────────────────────────────────────
// Banner — printed once per test run
// ─────────────────────────────────────────────
export function printBanner(phase, maxVU) {
  console.log('');
  console.log('╔═══════════════════════════════════════════════════════════╗');
  console.log('║   k6 Load & Functional Test Suite                        ║');
  console.log('╠═══════════════════════════════════════════════════════════╣');
  console.log(`║   Phase:     ${phase.padEnd(43)}║`);
  console.log(`║   Max VU:    ${String(maxVU).padEnd(43)}║`);
  console.log(`║   Target:    ${BASE_URL.padEnd(43)}║`);
  console.log(`║   User:      ${TEST_EMAIL.padEnd(43)}║`);
  console.log('╠═══════════════════════════════════════════════════════════╣');
  console.log('║   Customize endpoints in k6/endpoints/                   ║');
  console.log('╚═══════════════════════════════════════════════════════════╝');
  console.log('');
}
