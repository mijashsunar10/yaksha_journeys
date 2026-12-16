#!/usr/bin/env bash
set -euo pipefail

echo "==> Pulling latest changes from GitHub..."
git pull origin main

echo "==> Installing dependencies..."
npm install

echo "==> Generating Prisma client & running database migrations..."
npx prisma generate
npx prisma migrate deploy

echo "==> Building Next.js standalone bundle..."
npm run build

echo "==> Copying static assets into standalone bundle..."
rm -rf .next/standalone/public .next/standalone/.next/static
cp -r public .next/standalone/public
cp -r .next/static .next/standalone/.next/static

echo "==> Restarting cPanel Node.js app..."
mkdir -p tmp
touch tmp/restart.txt

echo "==> Deploy complete!"
