#!/bin/bash

# ================================
# SAPPHIRE LIVE - HEALTH CHECK SCRIPT
# ================================
# Monitors production services and alerts on issues
# Run this as a cron job every 5 minutes
# ================================

set -e

# Configuration
PROD_URL="${PROD_URL:-https://sapphirelive.com}"
API_URL="${API_URL:-https://sapphirelive.com/api}"
SLACK_WEBHOOK="${SLACK_WEBHOOK:-}"
ALERT_EMAIL="${ALERT_EMAIL:-support@sapphirelive.com}"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Status tracking
ERRORS=0
WARNINGS=0
CHECKS_PASSED=0

# Logging
log() {
    echo "$(date '+%Y-%m-%d %H:%M:%S') - $1"
}

check_http_status() {
    local url=$1
    local expected=$2
    local name=$3
    
    log "Checking $name..."
    HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" --max-time 10 $url)
    
    if [ "$HTTP_CODE" == "$expected" ]; then
        echo -e "${GREEN}✓${NC} $name: OK (HTTP $HTTP_CODE)"
        ((CHECKS_PASSED++))
        return 0
    else
        echo -e "${RED}✗${NC} $name: FAILED (HTTP $HTTP_CODE, expected $expected)"
        ((ERRORS++))
        return 1
    fi
}

check_response_time() {
    local url=$1
    local max_time=$2
    local name=$3
    
    log "Checking response time for $name..."
    RESPONSE_TIME=$(curl -s -o /dev/null -w "%{time_total}" --max-time 10 $url)
    RESPONSE_MS=$(echo "$RESPONSE_TIME * 1000" | bc | cut -d'.' -f1)
    MAX_MS=$(echo "$max_time * 1000" | bc | cut -d'.' -f1)
    
    if [ "$RESPONSE_MS" -lt "$MAX_MS" ]; then
        echo -e "${GREEN}✓${NC} $name: ${RESPONSE_MS}ms (target <${MAX_MS}ms)"
        ((CHECKS_PASSED++))
        return 0
    else
        echo -e "${YELLOW}⚠${NC} $name: ${RESPONSE_MS}ms (target <${MAX_MS}ms)"
        ((WARNINGS++))
        return 1
    fi
}

check_ssl() {
    local domain=$1
    
    log "Checking SSL certificate..."
    EXPIRY=$(echo | openssl s_client -servername $domain -connect $domain:443 2>/dev/null | openssl x509 -noout -enddate | cut -d= -f2)
    EXPIRY_EPOCH=$(date -d "$EXPIRY" +%s)
    NOW_EPOCH=$(date +%s)
    DAYS_LEFT=$(( ($EXPIRY_EPOCH - $NOW_EPOCH) / 86400 ))
    
    if [ "$DAYS_LEFT" -gt 30 ]; then
        echo -e "${GREEN}✓${NC} SSL Certificate: Valid ($DAYS_LEFT days remaining)"
        ((CHECKS_PASSED++))
    elif [ "$DAYS_LEFT" -gt 7 ]; then
        echo -e "${YELLOW}⚠${NC} SSL Certificate: Expiring soon ($DAYS_LEFT days remaining)"
        ((WARNINGS++))
    else
        echo -e "${RED}✗${NC} SSL Certificate: CRITICAL - Expires in $DAYS_LEFT days!"
        ((ERRORS++))
    fi
}

send_alert() {
    local message=$1
    
    # Send to Slack if webhook configured
    if [ ! -z "$SLACK_WEBHOOK" ]; then
        curl -X POST -H 'Content-type: application/json' \
        --data "{\"text\":\"🚨 Sapphire Live Alert: $message\"}" \
        $SLACK_WEBHOOK
    fi
    
    # Send email alert (requires mailx or similar)
    if command -v mail &> /dev/null; then
        echo "$message" | mail -s "Sapphire Live Health Check Alert" $ALERT_EMAIL
    fi
}

# Header
echo "================================"
echo "🏥 SAPPHIRE LIVE HEALTH CHECK"
echo "================================"
echo "Time: $(date)"
echo "URL: $PROD_URL"
echo ""

# Run checks
check_http_status "$PROD_URL" "200" "Main Website"
check_http_status "$API_URL/health" "200" "API Health Endpoint"
check_response_time "$PROD_URL" "2.0" "Page Load Time"
check_response_time "$API_URL/health" "1.0" "API Response Time"

# Extract domain from URL
DOMAIN=$(echo $PROD_URL | sed -e 's|^[^/]*//||' -e 's|/.*$||')
check_ssl "$DOMAIN"

# Check specific API endpoints
log "Checking critical API endpoints..."
check_http_status "$API_URL/auth/user" "401" "Auth Endpoint (expecting 401 without token)"

# Summary
echo ""
echo "================================"
echo "📊 SUMMARY"
echo "================================"
echo -e "Checks Passed: ${GREEN}$CHECKS_PASSED${NC}"
echo -e "Warnings: ${YELLOW}$WARNINGS${NC}"
echo -e "Errors: ${RED}$ERRORS${NC}"

# Alert if there are errors
if [ "$ERRORS" -gt 0 ]; then
    echo ""
    echo -e "${RED}❌ HEALTH CHECK FAILED${NC}"
    send_alert "Health check failed with $ERRORS errors and $WARNINGS warnings"
    exit 1
elif [ "$WARNINGS" -gt 0 ]; then
    echo ""
    echo -e "${YELLOW}⚠️  HEALTH CHECK PASSED WITH WARNINGS${NC}"
    exit 0
else
    echo ""
    echo -e "${GREEN}✅ ALL CHECKS PASSED${NC}"
    exit 0
fi
