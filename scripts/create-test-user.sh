#!/bin/bash
# ═══════════════════════════════════════════════════════
#  Create Load Test User
#  Runs a Python script inside the backend K8s pod
# ═══════════════════════════════════════════════════════
#
# Usage:
#   export K8S_NAMESPACE=default
#   bash scripts/create-test-user.sh
#

NAMESPACE="${K8S_NAMESPACE:-default}"
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
PYTHON_SCRIPT="${SCRIPT_DIR}/create_user.py"

echo ""
echo "=================================================="
echo "  Create Load Test User"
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

# Copy and run
echo "→ Copying create_user.py to pod..."
kubectl cp "$PYTHON_SCRIPT" "${NAMESPACE}/${BACKEND_POD}:/tmp/create_user.py"

echo "→ Running create_user.py..."
echo ""
kubectl exec -n "$NAMESPACE" "$BACKEND_POD" -- python /tmp/create_user.py

# Cleanup
kubectl exec -n "$NAMESPACE" "$BACKEND_POD" -- rm -f /tmp/create_user.py

echo ""
echo "Done. Test login:"
echo ""
echo '  curl -s -X POST https://api.example.com/api/auth/login \'
echo '    -H "Content-Type: application/json" \'
echo '    -d '"'"'{"email":"loadtest@example.com","password":"LoadTest2025!"}'"'"' | python3 -m json.tool'
echo ""
