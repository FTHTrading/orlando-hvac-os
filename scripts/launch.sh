#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$REPO_ROOT"
PORT="${PORT:-3000}"

echo "=== Central Florida Climate Craft | 1-Click Local Launcher ==="

if [ ! -f ".env" ]; then
  VAULT_KEY="$(openssl rand -hex 32 2>/dev/null || node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")"
  SESSION_KEY="$(openssl rand -hex 32 2>/dev/null || node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")"
  cat > .env <<EOF
DATABASE_URL=
VAULT_MASTER_KEY=$VAULT_KEY
AUTH_SESSION_SECRET=$SESSION_KEY
NEXT_PUBLIC_APP_URL=http://localhost:$PORT
EOF
  echo "Generated .env with fresh encryption and session keys."
fi

if [ ! -d "node_modules" ]; then
  npm ci
fi

if [ "${1:-}" = "--seed" ]; then
  npm run db:seed:dev
fi

npm run build
echo "Launching HVAC Operating System on http://localhost:$PORT"
npx next start -p "$PORT"
