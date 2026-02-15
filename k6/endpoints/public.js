/**
 * Public Endpoints (no authentication required)
 *
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  CUSTOMIZE: Replace these endpoints with your app's public  ║
 * ║  routes — landing pages, search, catalog browsing, etc.     ║
 * ╚══════════════════════════════════════════════════════════════╝
 *
 * Example endpoints:
 *   GET /api/products/         Product catalog
 *   GET /api/categories/       Category listing
 *   GET /api/search?q=...      Public search
 */
import http from 'k6/http';
import { check, group, sleep } from 'k6';
import { Rate } from 'k6/metrics';
import { BASE_URL, publicHeaders } from '../config.js';

const errorRate = new Rate('errors');

export function publicBrowsing() {
    const h = publicHeaders();

    // CUSTOMIZE: Replace with your public endpoints
    group('Public — GET /api/products/', () => {
        const r = http.get(`${BASE_URL}/api/products/`, h);
        check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
    });

    sleep(Math.random() * 1 + 0.5);

    group('Public — GET /api/categories/', () => {
        const r = http.get(`${BASE_URL}/api/categories/`, h);
        check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
    });

    sleep(Math.random() * 1 + 0.5);

    group('Public — GET /api/search?q=test', () => {
        const r = http.get(`${BASE_URL}/api/search?q=test`, h);
        check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
    });

    sleep(Math.random() * 2 + 1);
}

export function publicDocBrowsing() {
    const h = publicHeaders();

    // CUSTOMIZE: Replace with your public detail/listing endpoints
    group('Public — GET /api/docs/', () => {
        const r = http.get(`${BASE_URL}/api/docs/`, h);
        check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
    });

    sleep(Math.random() * 2 + 1);
}
