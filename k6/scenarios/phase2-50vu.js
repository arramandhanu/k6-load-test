/**
 * Phase 2 — 50 VU Peak Load Test (6.5 min)
 *
 * VU Distribution:
 *   20 VU → Public browsing  (40%)
 *   15 VU → Auth dashboard    (30%)
 *    8 VU → CRUD operations   (16%)
 *    5 VU → API consumption   (10%)
 *    2 VU → Admin ops          (4%)
 *
 * Usage: k6 run k6/scenarios/phase2-50vu.js
 */
import { Counter } from 'k6/metrics';
import { THRESHOLDS, autoLogin, printBanner } from '../config.js';
import { publicBrowsing } from '../endpoints/public.js';
import { dashboardBrowsing, workUnitBrowsing, accessBrowsing } from '../endpoints/auth-dashboard.js';
import { apiCreationWorkflow, docManagement, applicationManagement } from '../endpoints/api-generator.js';
import { consumeMixed } from '../endpoints/consume-api.js';

const publicOps = new Counter('scenario_public_ops');
const authOps = new Counter('scenario_auth_ops');
const genOps = new Counter('scenario_gen_ops');
const consumeOps = new Counter('scenario_consume_ops');
const adminOps = new Counter('scenario_admin_ops');

export const options = {
    scenarios: {
        public_browsing: {
            executor: 'ramping-vus', startVUs: 0,
            stages: [
                { duration: '1m', target: 20 },
                { duration: '5m', target: 20 },
                { duration: '30s', target: 0 },
            ],
            exec: 'scenarioPublicBrowsing',
            tags: { scenario: 'public' },
        },
        auth_dashboard: {
            executor: 'ramping-vus', startVUs: 0,
            stages: [
                { duration: '1m', target: 15 },
                { duration: '5m', target: 15 },
                { duration: '30s', target: 0 },
            ],
            exec: 'scenarioAuthDashboard',
            tags: { scenario: 'auth_dashboard' },
        },
        api_creation: {
            executor: 'ramping-vus', startVUs: 0,
            stages: [
                { duration: '1m', target: 8 },
                { duration: '5m', target: 8 },
                { duration: '30s', target: 0 },
            ],
            exec: 'scenarioApiCreation',
            tags: { scenario: 'api_creation' },
        },
        api_consumption: {
            executor: 'ramping-vus', startVUs: 0,
            stages: [
                { duration: '1m', target: 5 },
                { duration: '5m', target: 5 },
                { duration: '30s', target: 0 },
            ],
            exec: 'scenarioApiConsumption',
            tags: { scenario: 'api_consumption' },
        },
        admin_ops: {
            executor: 'ramping-vus', startVUs: 0,
            stages: [
                { duration: '1m', target: 2 },
                { duration: '5m', target: 2 },
                { duration: '30s', target: 0 },
            ],
            exec: 'scenarioAdminOps',
            tags: { scenario: 'admin_ops' },
        },
    },
    thresholds: THRESHOLDS,
};

export function setup() {
    printBanner('Phase 2 — Peak Load (50 VU)', 50);
    return autoLogin();
}

export function scenarioPublicBrowsing() { publicBrowsing(); publicOps.add(1); }
export function scenarioAuthDashboard(data) { dashboardBrowsing(data.token); authOps.add(1); }
export function scenarioApiCreation(data) { apiCreationWorkflow(data.token); genOps.add(1); }
export function scenarioApiConsumption(data) { consumeMixed(data.token); consumeOps.add(1); }
export function scenarioAdminOps(data) {
    workUnitBrowsing(data.token);
    accessBrowsing(data.token);
    docManagement(data.token);
    applicationManagement(data.token);
    adminOps.add(1);
}
