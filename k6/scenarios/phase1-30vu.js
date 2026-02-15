/**
 * Phase 1 — 30 VU Normal Load Test (6 min)
 *
 * VU Distribution:
 *   12 VU → Public browsing  (40%)
 *    9 VU → Auth dashboard    (30%)
 *    4 VU → CRUD operations   (13%)
 *    3 VU → API consumption   (10%)
 *    2 VU → Admin ops          (7%)
 *
 * Usage: k6 run k6/scenarios/phase1-30vu.js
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
                { duration: '30s', target: 12 },
                { duration: '5m', target: 12 },
                { duration: '30s', target: 0 },
            ],
            exec: 'scenarioPublicBrowsing',
            tags: { scenario: 'public' },
        },
        auth_dashboard: {
            executor: 'ramping-vus', startVUs: 0,
            stages: [
                { duration: '30s', target: 9 },
                { duration: '5m', target: 9 },
                { duration: '30s', target: 0 },
            ],
            exec: 'scenarioAuthDashboard',
            tags: { scenario: 'auth_dashboard' },
        },
        api_creation: {
            executor: 'ramping-vus', startVUs: 0,
            stages: [
                { duration: '30s', target: 4 },
                { duration: '5m', target: 4 },
                { duration: '30s', target: 0 },
            ],
            exec: 'scenarioApiCreation',
            tags: { scenario: 'api_creation' },
        },
        api_consumption: {
            executor: 'ramping-vus', startVUs: 0,
            stages: [
                { duration: '30s', target: 3 },
                { duration: '5m', target: 3 },
                { duration: '30s', target: 0 },
            ],
            exec: 'scenarioApiConsumption',
            tags: { scenario: 'api_consumption' },
        },
        admin_ops: {
            executor: 'ramping-vus', startVUs: 0,
            stages: [
                { duration: '30s', target: 2 },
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
    printBanner('Phase 1 — Normal Load (30 VU)', 30);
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
