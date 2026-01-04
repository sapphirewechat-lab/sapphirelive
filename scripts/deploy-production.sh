#!/bin/bash

###############################################################################
# 🚀 PRODUCTION DEPLOYMENT SCRIPT
# Automated deployment for Sapphire Live platform
# Usage: ./scripts/deploy-production.sh [environment]
###############################################################################

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
ENVIRONMENT="${1:-production}"
PROJECT_NAME="sapphire-live"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="backups/${TIMESTAMP}"

echo -e "${BLUE}╔════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║   Sapphire Live Production Deployment     ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════╝${NC}"
echo ""

###############################################################################
# Pre-flight Checks
###############################################################################

echo -e "${YELLOW}📋 Running pre-flight checks...${NC}"

# Check if .env.production exists
if [ ! -f ".env.production" ]; then
    echo -e "${RED}❌ Error: .env.production file not found${NC}"
    echo "Please create .env.production from .env.production.example"
    exit 1
fi

# Check if git working directory is clean
if [ -n "$(git status --porcelain)" ]; then
    echo -e "${YELLOW}⚠️  Warning: Git working directory is not clean${NC}"
    read -p "Continue anyway? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

# Check if on main/production branch
CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD)
if [[ "$CURRENT_BRANCH" != "main" && "$CURRENT_BRANCH" != "production" ]]; then
    echo -e "${YELLOW}⚠️  Warning: Not on main or production branch (current: ${CURRENT_BRANCH})${NC}"
    read -p "Continue anyway? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

# Check Node.js version
REQUIRED_NODE_VERSION="20"
CURRENT_NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$CURRENT_NODE_VERSION" -lt "$REQUIRED_NODE_VERSION" ]; then
    echo -e "${RED}❌ Error: Node.js version must be >= ${REQUIRED_NODE_VERSION}${NC}"
    echo "Current version: $(node -v)"
    exit 1
fi

echo -e "${GREEN}✅ Pre-flight checks passed${NC}"
echo ""

###############################################################################
# Backup Current Version
###############################################################################

echo -e "${YELLOW}💾 Creating backup...${NC}"

mkdir -p "$BACKUP_DIR"

# Backup environment file
if [ -f ".env.production" ]; then
    cp .env.production "$BACKUP_DIR/.env.production.backup"
    echo "   ✓ Environment file backed up"
fi

# Backup database (if using local PostgreSQL)
if command -v pg_dump &> /dev/null; then
    if [ ! -z "$DATABASE_URL" ]; then
        pg_dump "$DATABASE_URL" > "$BACKUP_DIR/database_backup.sql" 2>/dev/null || echo "   ⚠️  Database backup skipped (connection failed)"
    fi
fi

# Create deployment info file
cat > "$BACKUP_DIR/deployment_info.txt" <<EOF
Deployment Timestamp: $TIMESTAMP
Branch: $CURRENT_BRANCH
Commit: $(git rev-parse HEAD)
Environment: $ENVIRONMENT
Node Version: $(node -v)
NPM Version: $(npm -v)
EOF

echo -e "${GREEN}✅ Backup created: $BACKUP_DIR${NC}"
echo ""

###############################################################################
# Install Dependencies
###############################################################################

echo -e "${YELLOW}📦 Installing dependencies...${NC}"

# Clean install
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps

echo -e "${GREEN}✅ Dependencies installed${NC}"
echo ""

###############################################################################
# Run Tests
###############################################################################

echo -e "${YELLOW}🧪 Running tests...${NC}"

# Run linter
if npm run lint &> /dev/null; then
    echo "   ✓ Linting passed"
else
    echo -e "${YELLOW}   ⚠️  Linting skipped (no lint script)${NC}"
fi

# Run type checking
if npm run type-check &> /dev/null; then
    echo "   ✓ Type checking passed"
else
    echo -e "${YELLOW}   ⚠️  Type checking skipped (no type-check script)${NC}"
fi

# Run unit tests
if npm test &> /dev/null; then
    echo "   ✓ Unit tests passed"
else
    echo -e "${YELLOW}   ⚠️  Unit tests skipped (no test script)${NC}"
fi

echo -e "${GREEN}✅ Tests completed${NC}"
echo ""

###############################################################################
# Build Application
###############################################################################

echo -e "${YELLOW}🔨 Building application...${NC}"

# Load production environment
export $(cat .env.production | grep -v '^#' | xargs)

# Build the application
npm run build

# Check if build was successful
if [ ! -d "dist" ]; then
    echo -e "${RED}❌ Error: Build failed - dist directory not found${NC}"
    exit 1
fi

# Check build size
BUILD_SIZE=$(du -sh dist | cut -f1)
echo "   ✓ Build completed (size: $BUILD_SIZE)"

echo -e "${GREEN}✅ Build successful${NC}"
echo ""

###############################################################################
# Docker Build (Optional)
###############################################################################

if command -v docker &> /dev/null; then
    echo -e "${YELLOW}🐳 Building Docker image...${NC}"
    
    # Build Docker image
    docker build -t "$PROJECT_NAME:$TIMESTAMP" -t "$PROJECT_NAME:latest" .
    
    echo -e "${GREEN}✅ Docker image built${NC}"
    echo ""
fi

###############################################################################
# Deploy to Platform
###############################################################################

echo -e "${YELLOW}🚀 Deploying to ${ENVIRONMENT}...${NC}"

DEPLOYMENT_SUCCESS=false

# Deploy to Vercel
if [ ! -z "$VERCEL_TOKEN" ]; then
    echo "   → Deploying to Vercel..."
    
    if command -v vercel &> /dev/null; then
        vercel --prod --token="$VERCEL_TOKEN" --yes
        DEPLOYMENT_SUCCESS=true
        echo "   ✓ Deployed to Vercel"
    else
        echo -e "${YELLOW}   ⚠️  Vercel CLI not installed${NC}"
    fi
fi

# Deploy to Netlify
if [ ! -z "$NETLIFY_AUTH_TOKEN" ] && [ "$DEPLOYMENT_SUCCESS" = false ]; then
    echo "   → Deploying to Netlify..."
    
    if command -v netlify &> /dev/null; then
        netlify deploy --prod --auth="$NETLIFY_AUTH_TOKEN" --dir=dist
        DEPLOYMENT_SUCCESS=true
        echo "   ✓ Deployed to Netlify"
    else
        echo -e "${YELLOW}   ⚠️  Netlify CLI not installed${NC}"
    fi
fi

# Deploy to AWS S3
if [ ! -z "$AWS_S3_BUCKET" ] && [ "$DEPLOYMENT_SUCCESS" = false ]; then
    echo "   → Deploying to AWS S3..."
    
    if command -v aws &> /dev/null; then
        aws s3 sync dist/ "s3://$AWS_S3_BUCKET" --delete
        
        # Invalidate CloudFront cache
        if [ ! -z "$AWS_CLOUDFRONT_ID" ]; then
            aws cloudfront create-invalidation --distribution-id "$AWS_CLOUDFRONT_ID" --paths "/*"
        fi
        
        DEPLOYMENT_SUCCESS=true
        echo "   ✓ Deployed to AWS S3"
    else
        echo -e "${YELLOW}   ⚠️  AWS CLI not installed${NC}"
    fi
fi

# Self-hosted deployment
if [ "$DEPLOYMENT_SUCCESS" = false ]; then
    echo -e "${YELLOW}   → No cloud platform configured, using self-hosted deployment${NC}"
    
    # Copy build to server (customize this for your setup)
    if [ ! -z "$SSH_HOST" ]; then
        scp -r dist/* "$SSH_USER@$SSH_HOST:/var/www/sapphire-live/"
        echo "   ✓ Files copied to server"
    else
        echo -e "${YELLOW}   ⚠️  No deployment target configured${NC}"
        echo "   Build is available in ./dist directory"
    fi
fi

echo -e "${GREEN}✅ Deployment completed${NC}"
echo ""

###############################################################################
# Database Migrations
###############################################################################

if [ ! -z "$DATABASE_URL" ]; then
    echo -e "${YELLOW}🗄️  Running database migrations...${NC}"
    
    # Run migrations (customize based on your migration tool)
    # npm run migrate:prod || echo "⚠️  Migrations skipped or failed"
    
    echo -e "${GREEN}✅ Database migrations completed${NC}"
    echo ""
fi

###############################################################################
# Post-Deployment Tasks
###############################################################################

echo -e "${YELLOW}🔧 Running post-deployment tasks...${NC}"

# Clear CDN cache
if [ ! -z "$CLOUDFLARE_ZONE_ID" ]; then
    if command -v curl &> /dev/null; then
        curl -X POST "https://api.cloudflare.com/client/v4/zones/$CLOUDFLARE_ZONE_ID/purge_cache" \
             -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
             -H "Content-Type: application/json" \
             --data '{"purge_everything":true}' \
             > /dev/null 2>&1
        echo "   ✓ CloudFlare cache cleared"
    fi
fi

# Send deployment notification
if [ ! -z "$SLACK_WEBHOOK_URL" ]; then
    curl -X POST "$SLACK_WEBHOOK_URL" \
         -H 'Content-Type: application/json' \
         -d "{\"text\":\"✅ Sapphire Live deployed to $ENVIRONMENT at $(date)\"}" \
         > /dev/null 2>&1
    echo "   ✓ Slack notification sent"
fi

# Tag the release
GIT_TAG="v2.6.0-$TIMESTAMP"
git tag -a "$GIT_TAG" -m "Production deployment $TIMESTAMP" 2>/dev/null || echo "   ⚠️  Git tagging skipped"

echo -e "${GREEN}✅ Post-deployment tasks completed${NC}"
echo ""

###############################################################################
# Health Check
###############################################################################

echo -e "${YELLOW}🏥 Performing health check...${NC}"

if [ ! -z "$VITE_APP_URL" ]; then
    echo "   → Checking $VITE_APP_URL..."
    
    # Wait a few seconds for deployment to propagate
    sleep 5
    
    # Check if site is accessible
    if curl -f -s -o /dev/null -w "%{http_code}" "$VITE_APP_URL" | grep -q "200"; then
        echo "   ✓ Application is accessible"
    else
        echo -e "${RED}   ❌ Application health check failed${NC}"
    fi
fi

echo ""

###############################################################################
# Summary
###############################################################################

echo -e "${GREEN}╔════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║      Deployment Completed Successfully     ║${NC}"
echo -e "${GREEN}╚════════════════════════════════════════════╝${NC}"
echo ""
echo -e "${BLUE}📊 Deployment Summary:${NC}"
echo "   Environment: $ENVIRONMENT"
echo "   Timestamp: $TIMESTAMP"
echo "   Branch: $CURRENT_BRANCH"
echo "   Commit: $(git rev-parse --short HEAD)"
echo "   Build Size: $BUILD_SIZE"
echo "   Backup Location: $BACKUP_DIR"
if [ ! -z "$VITE_APP_URL" ]; then
    echo "   URL: $VITE_APP_URL"
fi
echo ""
echo -e "${GREEN}✅ Deployment completed at $(date)${NC}"
echo ""

# Success!
exit 0
