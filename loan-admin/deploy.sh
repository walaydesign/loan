#!/bin/bash
set -e

# Configuration
APP_DIR="$HOME/debtback"

echo "=== Starting Deployment for Debtback System ==="

# Check environment variables
echo "Checking directory: $APP_DIR/loan-admin"
cd $APP_DIR/loan-admin

# Rebuild and start containers
echo "Stopping existing containers..."
docker compose down

echo "Building and starting containers..."
docker compose up -d --build

echo "Waiting for containers to start..."
sleep 5

# Check status
echo "Container Status:"
docker compose ps

echo "=== Deployment Completed ==="
