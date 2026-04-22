#!/bin/bash
echo "🎉 KAMILSHOP.AI - FULL DEPLOYMENT"

# 1. Install
npm ci

# 2. Build
npm run build

# 3. Generate secret (if needed)
echo "🔑 NEXTAUTH_SECRET (run: npx auth secret)"
echo "🌐 NEXTAUTH_URL=https://kamilshop.my.id"
echo "🔥 NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyDGPIss0I_OFs8o9FPWfasS_RbW_b0fkXo"

# 4. Test
echo "✅ Test: http://localhost:3000"
echo "👑 Admin: cs@kamilshop.my.id / No20110913"

echo "🚀 Push to GitHub → Vercel Auto Deploy!"
echo "📱 WA Upgrade: +62 821-1296-530"