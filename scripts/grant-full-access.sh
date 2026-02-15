#!/bin/bash
# ═══════════════════════════════════════════════════════
#  Grant Full RBAC Access to Load Test User
#  Runs inside the backend pod via kubectl
# ═══════════════════════════════════════════════════════
#
# Usage: bash scripts/grant-full-access.sh
#

NAMESPACE="${K8S_NAMESPACE:-default}"
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PYTHON_SCRIPT="${SCRIPT_DIR}/grant_full_access.py"

echo ""
echo "=================================================="
echo "  Grant Full RBAC Access — Load Test User"
echo "=================================================="
echo ""

# Find backend pod
BACKEND_POD=$(kubectl get pods -n "$NAMESPACE" --no-headers | grep "Running" | awk '{print $1}' | head -1)

if [ -z "$BACKEND_POD" ]; then
    echo "❌ Could not find running pod in namespace: $NAMESPACE"
    echo "   Set K8S_NAMESPACE env var or edit this script."
    exit 1
fi
echo "  Pod:       $BACKEND_POD"
echo "  Namespace: $NAMESPACE"
echo ""

# Copy script into the pod
echo "→ Copying grant_full_access.py to pod..."
kubectl cp "$PYTHON_SCRIPT" "${NAMESPACE}/${BACKEND_POD}:/tmp/grant_full_access.py"

# Execute
echo "→ Running grant_full_access.py..."
echo ""
kubectl exec -n "$NAMESPACE" "$BACKEND_POD" -- python /tmp/grant_full_access.py

# Cleanup
kubectl exec -n "$NAMESPACE" "$BACKEND_POD" -- rm -f /tmp/grant_full_access.py

echo ""
echo "Done."
echo ""
