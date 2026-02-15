/**
 * API / Resource CRUD Endpoints
 *
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  CUSTOMIZE: Replace with your app's CRUD or resource-heavy  ║
 * ║  operations — create, update, list, aggregate, etc.         ║
 * ╚══════════════════════════════════════════════════════════════╝
 *
 * Example endpoints:
 *   GET  /api/items/            List items
 *   POST /api/items/            Create new item
 *   GET  /api/reports/          Generate report
 */
import http from 'k6/http';
import { check, group, sleep } from 'k6';
import { Rate } from 'k6/metrics';
import { BASE_URL, authHeaders, publicHeaders } from '../config.js';

const errorRate = new Rate('errors');

/** Create workflow: list → create → list again */
export function apiCreationWorkflow(token) {
    const h = authHeaders(token);

    // CUSTOMIZE: Replace with your create/list workflow
    group('CRUD — GET /api/items/', () => {
        const r = http.get(`${BASE_URL}/api/items/`, h);
        check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
    });

    sleep(Math.random() * 1 + 0.5);

    group('CRUD — POST /api/items/', () => {
        const payload = JSON.stringify({ name: `k6-test-${Date.now()}`, description: 'Load test item' });
        const r = http.post(`${BASE_URL}/api/items/`, payload, h);
        check(r, { 'created → ok': (r) => r.status === 200 || r.status === 201 }) || errorRate.add(1);
    });

    sleep(Math.random() * 1 + 0.5);

    group('CRUD — GET /api/items/ (refresh)', () => {
        const r = http.get(`${BASE_URL}/api/items/`, h);
        check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
    });

    sleep(Math.random() * 2 + 1);
}

/** Read-heavy management: list, search, filter */
export function docManagement(token) {
    const h = authHeaders(token);

    // CUSTOMIZE: Replace with your read-heavy endpoints
    group('List — GET /api/docs/', () => {
        const r = http.get(`${BASE_URL}/api/docs/`, h);
        check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
    });

    sleep(Math.random() * 0.5 + 0.3);

    group('Search — GET /api/docs/search', () => {
        const r = http.get(`${BASE_URL}/api/docs/search`, publicHeaders());
        check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
    });

    sleep(Math.random() * 1 + 0.5);
}

/** Application / settings management */
export function applicationManagement(token) {
    const h = authHeaders(token);

    // CUSTOMIZE: Replace with your app management endpoints
    group('Apps — GET /api/applications/', () => {
        const r = http.get(`${BASE_URL}/api/applications/`, h);
        check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
    });

    sleep(Math.random() * 1 + 0.5);
}
