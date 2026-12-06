#!/bin/sh
set -e
cd dashboard
npm install
npm run build
cd ..
rm -rf vercel-dist
mkdir -p vercel-dist/dashboard/dist vercel-dist/download-app vercel-dist/icons
cp index.html styles.css app.js theme.js manifest.json sw.js pwa-register.js vercel-dist/
cp -R download-app/* vercel-dist/download-app/
cp -R icons/* vercel-dist/icons/
cp -R dashboard/dist/* vercel-dist/dashboard/dist/
