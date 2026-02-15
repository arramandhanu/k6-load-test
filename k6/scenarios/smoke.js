/**
 * Smoke Test (1 VU, 30s)
 * Functional verification: hits every endpoint category once
 *
 * Usage: k6 run k6/scenarios/smoke.js
 */
import { autoLogin, printBanner } from '../config.js';
import { publicBrowsing } from '../endpoints/public.js';
import { dashboardBrowsing, workUnitBrowsing, accessBrowsing } from '../endpoints/auth-dashboard.js';
import { apiCreationWorkflow, docManagement, applicationManagement } from '../endpoints/api-generator.js';
import { consumeGet } from '../endpoints/consume-api.js';

export const options = {
    vus: 1,
    duration: '30s',
    thresholds: {
        http_req_duration: ['p(95)<2000'],
        http_req_failed: ['rate<0.1'],
    },
};

export function setup() {
    printBanner('Smoke Test — Functional Verification', 1);
    return autoLogin();
}

export default function (data) {
    const token = data.token;
    publicBrowsing();
    dashboardBrowsing(token);
    workUnitBrowsing(token);
    accessBrowsing(token);
    apiCreationWorkflow(token);
    docManagement(token);
    applicationManagement(token);
    consumeGet(token);
}
