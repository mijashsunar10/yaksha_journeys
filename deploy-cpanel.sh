#!/usr/bin/env bash
set -euo pipefail

echo "==> Pulling latest changes from GitHub..."
git pull origin main

echo "==> Installing dependencies (including devDependencies for build)..."
npm install --include=dev

echo "==> Generating Prisma client & running database migrations..."
npx prisma generate
npx prisma migrate deploy

echo "==> Building Next.js standalone bundle..."
NEXT_BUILD_CPUS=1 UV_THREADPOOL_SIZE=1 RAYON_NUM_THREADS=1 TOKIO_WORKER_THREADS=1 NODE_OPTIONS="--v8-pool-size=1 --max-old-space-size=1536" npm run build

echo "==> Copying static assets into standalone bundle..."
STANDALONE_DIR=".next/standalone"
APP_NAME="$(basename "$PWD")"
if [ -f ".next/standalone/$APP_NAME/server.js" ]; then
  STANDALONE_DIR=".next/standalone/$APP_NAME"
fi

rm -rf "$STANDALONE_DIR/public" "$STANDALONE_DIR/.next/static"
mkdir -p "$STANDALONE_DIR/.next"
cp -r public "$STANDALONE_DIR/public"
cp -r .next/static "$STANDALONE_DIR/.next/static"

echo "==> Restarting cPanel Node.js app..."
mkdir -p tmp
touch tmp/restart.txt

echo "==> Deploy complete! (Standalone dir: $STANDALONE_DIR)"
