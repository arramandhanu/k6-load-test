/**
 * Authentication helpers for k6 stress tests
 * Handles JWT token acquisition via legacy login endpoint
 */
import http from 'k6/http';
import { check } from 'k6';

/**
 * Login via legacy endpoint (POST /api/auth/login)
 * Returns JWT token (HS256, 2-hour expiry)
 *
 * @param {string} baseUrl - Backend base URL
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {string} JWT token
 */
export function login(baseUrl, email, password) {
    const payload = JSON.stringify({
        email: email,
        password: password,
    });

    const params = {
        headers: { 'Content-Type': 'application/json' },
    };

    const res = http.post(`${baseUrl}/api/auth/login`, payload, params);

    const success = check(res, {
        'login status 200': (r) => r.status === 200,
        'login has token': (r) => {
            try {
                const body = JSON.parse(r.body);
                return body.payload && body.payload.token;
            } catch (e) {
                return false;
            }
        },
    });

    if (!success) {
        console.error(`Login failed: status=${res.status} body=${res.body}`);
        return null;
    }

    const body = JSON.parse(res.body);
    return body.payload.token;
}

/**
 * Verify token is still valid
 *
 * @param {string} baseUrl - Backend base URL
 * @param {string} token - JWT token
 * @returns {boolean} Whether token is valid
 */
export function verifyToken(baseUrl, token) {
    const res = http.get(`${baseUrl}/api/user/profile/`, {
        headers: { Authorization: `Bearer ${token}` },
    });

    return check(res, {
        'token valid': (r) => r.status === 200,
    });
}
