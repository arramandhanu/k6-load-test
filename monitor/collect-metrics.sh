#!/bin/bash
# ============================================================================
# Pod Metrics Collector Script
# Collects CPU and memory usage of backend pods during load tests
#
# Usage:
#   bash monitor/collect-metrics.sh                    # default 5s interval
#   bash monitor/collect-metrics.sh 2                  # 2s interval
#   bash monitor/collect-metrics.sh 5 my-test-label    # custom label
#
# Output: CSV file in results/ directory
# ============================================================================

NAMESPACE="${K8S_NAMESPACE:-default}"
INTERVAL="${1:-5}"
LABEL="${2:-default}"
TIMESTAMP=$(date +%Y%m%d-%H%M%S)
OUTPUT_DIR="$(dirname "$0")/../results"
OUTPUT_FILE="${OUTPUT_DIR}/pod-metrics-${LABEL}-${TIMESTAMP}.csv"

# Ensure results directory exists
mkdir -p "$OUTPUT_DIR"

# Write CSV header
echo "timestamp,pod_name,cpu_cores,memory_bytes,phase_label" > "$OUTPUT_FILE"

echo "============================================"
echo "  Pod Metrics Collector"
echo "============================================"
echo "  Namespace:  ${NAMESPACE}"
echo "  Interval:   ${INTERVAL}s"
echo "  Label:      ${LABEL}"
echo "  Output:     ${OUTPUT_FILE}"
echo "============================================"
echo ""
echo "Collecting metrics... (Ctrl+C to stop)"
echo ""

# Function to convert K8s resource units to standard units
parse_cpu() {
  local val=$1
  if [[ $val == *"m"* ]]; then
    echo "${val%m}"  # millicores
  else
    echo "$((val * 1000))"  # cores to millicores
  fi
}

parse_memory() {
  local val=$1
  if [[ $val == *"Mi"* ]]; then
    echo "${val%Mi}"  # MiB
  elif [[ $val == *"Gi"* ]]; then
    echo "$((${val%Gi} * 1024))"  # GiB to MiB
  elif [[ $val == *"Ki"* ]]; then
    echo "$((${val%Ki} / 1024))"  # KiB to MiB
  else
    echo "$val"
  fi
}

# Trap Ctrl+C for clean exit
trap 'echo ""; echo "Stopped. Results saved to: ${OUTPUT_FILE}"; echo "Total samples: $(( $(wc -l < "$OUTPUT_FILE") - 1 ))"; exit 0' INT

# Main collection loop
while true; do
  TS=$(date +"%Y-%m-%d %H:%M:%S")

  # CUSTOMIZE: Change the grep pattern to match your pod names
  kubectl top pods -n "$NAMESPACE" --no-headers 2>/dev/null | while read -r POD CPU MEM; do
    CPU_PARSED=$(parse_cpu "$CPU")
    MEM_PARSED=$(parse_memory "$MEM")
    echo "${TS},${POD},${CPU_PARSED},${MEM_PARSED},${LABEL}" >> "$OUTPUT_FILE"
    printf "  [%s] %-50s  CPU: %6s  MEM: %6s\n" "$TS" "$POD" "$CPU" "$MEM"
  done

  sleep "$INTERVAL"
done
