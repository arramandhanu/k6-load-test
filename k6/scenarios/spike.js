/**
 * Spike Test — Burst Recovery (50 VU max, ~7 min)
 * Tests system recovery from sudden traffic bursts
 *
 * Pattern: 20 VU warmup → spike to 50 VU → recovery to 20 VU
 *
 * Usage: k6 run k6/scenarios/spike.js
 */
import http from 'k6/http';
import { check, group, sleep } from 'k6';
import { Rate, Counter } from 'k6/metrics';
import { BASE_URL, STRESS_THRESHOLDS, autoLogin, authHeaders, publicHeaders, printBanner } from '../config.js';

const errorRate = new Rate('errors');
const iterCount = new Counter('iterations_total');

export const options = {
    stages: [
        { duration: '30s', target: 20 },   // warm-up
        { duration: '1m30s', target: 20 },   // hold baseline
        { duration: '10s', target: 50 },   // ⚡ SPIKE
        { duration: '3m', target: 50 },   // hold peak
        { duration: '10s', target: 20 },   // drop
        { duration: '1m30s', target: 20 },   // recovery
        { duration: '30s', target: 0 },   // cool-down
    ],
    thresholds: STRESS_THRESHOLDS,
};

export function setup() {
    printBanner('Spike Test — Burst Recovery (20→50→20 VU)', 50);
    return autoLogin();
}

export default function (data) {
    const token = data.token;
    const h = authHeaders(token);
    const rand = Math.random();

    // CUSTOMIZE: Replace these endpoint groups with your app's endpoints
    if (rand < 0.35) {
        // 35% → Public browsing
        group('Spike — GET /api/products/', () => {
            const r = http.get(`${BASE_URL}/api/products/`, publicHeaders());
            check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
        });
        sleep(Math.random() * 0.3 + 0.2);
        group('Spike — GET /api/categories/', () => {
            const r = http.get(`${BASE_URL}/api/categories/`, publicHeaders());
            check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
        });
    } else if (rand < 0.65) {
        // 30% → Auth dashboard
        group('Spike — GET /api/user/profile/', () => {
            const r = http.get(`${BASE_URL}/api/user/profile/`, h);
            check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
        });
        sleep(Math.random() * 0.3 + 0.2);
        group('Spike — GET /api/users/', () => {
            const r = http.get(`${BASE_URL}/api/users/`, h);
            check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
        });
    } else if (rand < 0.85) {
        // 20% → CRUD / resource operations
        group('Spike — GET /api/items/', () => {
            const r = http.get(`${BASE_URL}/api/items/`, h);
            check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
        });
        sleep(Math.random() * 0.3 + 0.2);
        group('Spike — GET /api/applications/', () => {
            const r = http.get(`${BASE_URL}/api/applications/`, h);
            check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
        });
    } else {
        // 15% → Admin / access ops
        group('Spike — GET /api/resources/', () => {
            const r = http.get(`${BASE_URL}/api/resources/`, h);
            check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
        });
        sleep(Math.random() * 0.3 + 0.2);
        group('Spike — GET /api/access/requests', () => {
            const r = http.get(`${BASE_URL}/api/access/requests`, h);
            check(r, { '200 OK': (r) => r.status === 200 }) || errorRate.add(1);
        });
    }

    iterCount.add(1);
    sleep(Math.random() * 1 + 0.5);
}
