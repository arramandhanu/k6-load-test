/**
 * Authenticated Dashboard Endpoints
 *
 * ╔══════════════════════════════════════════════════════════════╗
 * ║  CUSTOMIZE: Replace with your app's authenticated routes    ║
 * ║  — user profile, dashboard data, settings, admin pages      ║
 * ╚══════════════════════════════════════════════════════════════╝
 *
 * Example endpoints:
 *   GET /api/user/profile/      User profile
 *   GET /api/users/             User listing (admin)
 *   GET /api/dashboard/stats    Dashboard statistics
 *   GET /api/settings/          User settings
 */
import http from 'k6/http';
import { check, group, sleep } from 'k6';
import { Rate } from 'k6/metrics';
import { BASE_URL, authHeaders } from '../config.js';

const errorRate = new Rate('errors');

/** Dashboard browsing: profile → users → stats */
export function dashboardBrowsing(token) {
    const h = authHeaders(token);

    // CUSTOMIZE: Replace with your authenticated endpoints
    group('Auth — GET /api/user/profile/', () => {
        const r = http.get(`${BASE_URL}/api/user/profile/`, h);
        check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
    });

    sleep(Math.random() * 0.5 + 0.3);

    group('Auth — GET /api/users/', () => {
        const r = http.get(`${BASE_URL}/api/users/`, h);
        check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
    });

    sleep(Math.random() * 0.5 + 0.3);

    group('Auth — GET /api/dashboard/stats', () => {
        const r = http.get(`${BASE_URL}/api/dashboard/stats`, h);
        check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
    });

    sleep(Math.random() * 1 + 0.5);
}

/** Resource management browsing */
export function workUnitBrowsing(token) {
    const h = authHeaders(token);

    // CUSTOMIZE: Replace with your resource management endpoints
    group('Auth — GET /api/resources/', () => {
        const r = http.get(`${BASE_URL}/api/resources/`, h);
        check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
    });

    sleep(Math.random() * 0.5 + 0.3);

    group('Auth — GET /api/resources/groups', () => {
        const r = http.get(`${BASE_URL}/api/resources/groups`, h);
        check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
    });

    sleep(Math.random() * 1 + 0.5);
}

/** Access / permission management browsing */
export function accessBrowsing(token) {
    const h = authHeaders(token);

    // CUSTOMIZE: Replace with your access/permission endpoints
    group('Auth — GET /api/access/requests', () => {
        const r = http.get(`${BASE_URL}/api/access/requests`, h);
        check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
    });

    sleep(Math.random() * 1 + 0.5);
}
