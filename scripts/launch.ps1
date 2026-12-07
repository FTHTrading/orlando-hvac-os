param(
  [switch]$SeedWalkthrough,
  [int]$Port = 3000
)

$ErrorActionPreference = "Stop"
$RepoRoot = Resolve-Path (Join-Path $PSScriptRoot "..")
Set-Location $RepoRoot

Write-Host "=== Central Florida Climate Craft | 1-Click Local Launcher ===" -ForegroundColor Cyan

if (-not (Test-Path ".env")) {
  $VaultKey = -join ((1..32) | ForEach-Object { "{0:x2}" -f (Get-Random -Maximum 256) })
  $SessionKey = -join ((1..32) | ForEach-Object { "{0:x2}" -f (Get-Random -Maximum 256) })
  @(
    "DATABASE_URL="
    "VAULT_MASTER_KEY=$VaultKey"
    "AUTH_SESSION_SECRET=$SessionKey"
    "NEXT_PUBLIC_APP_URL=http://localhost:$Port"
  ) | Set-Content -Path ".env" -Encoding UTF8
  Write-Host "Generated .env with fresh encryption and session keys." -ForegroundColor Green
}

if (-not (Test-Path "node_modules")) {
  Write-Host "Installing dependencies..." -ForegroundColor Yellow
  npm ci
}

if ($SeedWalkthrough) {
  Write-Host "Loading walkthrough sample data..." -ForegroundColor Yellow
  npm run db:seed:dev
}

Write-Host "Building production bundle..." -ForegroundColor Cyan
npm run build

Write-Host "Launching HVAC Operating System on http://localhost:$Port" -ForegroundColor Green
Write-Host "  Homeowner Portal : http://localhost:$Port/"
Write-Host "  Field Tech Mode  : http://localhost:$Port/tech"
Write-Host "  Admin & Vault    : http://localhost:$Port/admin"
npx next start -p $Port
