/**
 * API Consumption / External Integration Endpoints
 *
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  CUSTOMIZE: Replace with your app's API consumption or      ║
 * ║  external-facing endpoints — webhooks, 3rd party, etc.      ║
 * ╚══════════════════════════════════════════════════════════════╝
 *
 * If API_KEY + METHOD_ID are set → hits API key-protected endpoints
 * Otherwise → falls back to authenticated browsing (same backend load)
 */
import http from 'k6/http';
import { check, group, sleep } from 'k6';
import { Rate } from 'k6/metrics';
import { BASE_URL, apiKeyHeaders, authHeaders, publicHeaders, API_KEY, METHOD_ID } from '../config.js';

const errorRate = new Rate('errors');

export function consumeGet(token) {
    if (API_KEY && METHOD_ID) {
        const h = apiKeyHeaders();
        group('Consume — GET /api/consume/{method_id}', () => {
            const r = http.get(`${BASE_URL}/api/consume/${METHOD_ID}`, h);
            check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
        });
    } else {
        // CUSTOMIZE: Fallback endpoints when no API key is configured
        const h = authHeaders(token);
        group('Consume fallback — GET /api/items/', () => {
            const r = http.get(`${BASE_URL}/api/items/`, h);
            check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
        });
        sleep(Math.random() * 0.3 + 0.2);
        group('Consume fallback — GET /api/applications/', () => {
            const r = http.get(`${BASE_URL}/api/applications/`, h);
            check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
        });
    }
    sleep(Math.random() * 1 + 0.5);
}

export function consumeMixed(token) {
    if (API_KEY && METHOD_ID) {
        const h = apiKeyHeaders();
        group('Consume — GET /api/consume/{method_id}', () => {
            const r = http.get(`${BASE_URL}/api/consume/${METHOD_ID}`, h);
            check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
        });
    } else {
        // CUSTOMIZE: Fallback endpoints for mixed load
        const h = authHeaders(token);
        group('Consume fallback — GET /api/docs/', () => {
            const r = http.get(`${BASE_URL}/api/docs/`, publicHeaders());
            check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
        });
        sleep(Math.random() * 0.3 + 0.2);
        group('Consume fallback — GET /api/items/', () => {
            const r = http.get(`${BASE_URL}/api/items/`, h);
            check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
        });
    }
    sleep(Math.random() * 1 + 0.5);
}
