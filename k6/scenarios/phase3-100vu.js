/**
 * Phase 3 — 100 VU Full Load & Functional Test (8 min)
 *
 * VU Distribution:
 *   40 VU → Public browsing     (40%)
 *   25 VU → Auth dashboard      (25%)
 *   15 VU → CRUD operations     (15%)
 *   12 VU → API consumption     (12%)
 *    8 VU → Admin & access ops   (8%)
 *
 * Usage: k6 run k6/scenarios/phase3-100vu.js
 */
import { Counter } from 'k6/metrics';
import { STRESS_THRESHOLDS, autoLogin, printBanner } from '../config.js';
import { publicBrowsing, publicDocBrowsing } from '../endpoints/public.js';
import { dashboardBrowsing, workUnitBrowsing, accessBrowsing } from '../endpoints/auth-dashboard.js';
import { apiCreationWorkflow, docManagement, applicationManagement } from '../endpoints/api-generator.js';
import { consumeMixed, consumeGet } from '../endpoints/consume-api.js';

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
                { duration: '1m', target: 40 },
                { duration: '6m', target: 40 },
                { duration: '1m', target: 0 },
            ],
            exec: 'scenarioPublicBrowsing',
            tags: { scenario: 'public' },
        },
        auth_dashboard: {
            executor: 'ramping-vus', startVUs: 0,
            stages: [
                { duration: '1m', target: 25 },
                { duration: '6m', target: 25 },
                { duration: '1m', target: 0 },
            ],
            exec: 'scenarioAuthDashboard',
            tags: { scenario: 'auth_dashboard' },
        },
        api_creation: {
            executor: 'ramping-vus', startVUs: 0,
            stages: [
                { duration: '1m', target: 15 },
                { duration: '6m', target: 15 },
                { duration: '1m', target: 0 },
            ],
            exec: 'scenarioApiCreation',
            tags: { scenario: 'api_creation' },
        },
        api_consumption: {
            executor: 'ramping-vus', startVUs: 0,
            stages: [
                { duration: '1m', target: 12 },
                { duration: '6m', target: 12 },
                { duration: '1m', target: 0 },
            ],
            exec: 'scenarioApiConsumption',
            tags: { scenario: 'api_consumption' },
        },
        admin_ops: {
            executor: 'ramping-vus', startVUs: 0,
            stages: [
                { duration: '1m', target: 8 },
                { duration: '6m', target: 8 },
                { duration: '1m', target: 0 },
            ],
            exec: 'scenarioAdminOps',
            tags: { scenario: 'admin_ops' },
        },
    },
    thresholds: STRESS_THRESHOLDS,
};

export function setup() {
    printBanner('Phase 3 — Full Load & Functional Test (100 VU)', 100);
    return autoLogin();
}

export function scenarioPublicBrowsing() {
    publicBrowsing();
    publicDocBrowsing();
    publicOps.add(1);
}

export function scenarioAuthDashboard(data) {
    dashboardBrowsing(data.token);
    authOps.add(1);
}

export function scenarioApiCreation(data) {
    apiCreationWorkflow(data.token);
    genOps.add(1);
}

export function scenarioApiConsumption(data) {
    consumeMixed(data.token);
    consumeGet(data.token);
    consumeOps.add(1);
}

export function scenarioAdminOps(data) {
    workUnitBrowsing(data.token);
    accessBrowsing(data.token);
    docManagement(data.token);
    applicationManagement(data.token);
    adminOps.add(1);
}
