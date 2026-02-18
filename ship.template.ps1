# Ship a project - all in one
# TEMPLATE - Copy to ship.ps1 and add your Vercel token
# Usage: .\ship.ps1 <project-folder> [--prod]

param(
    [Parameter(Mandatory=$true)]
    [string]$ProjectName,
    
    [switch]$Prod,
    
    [string]$Message = "🚀 Ship it!"
)

$ErrorActionPreference = "Stop"

# TODO: Add your Vercel token here
$env:VERCEL_TOKEN = "YOUR_VERCEL_TOKEN_HERE"

$ProjectPath = Join-Path $PSScriptRoot $ProjectName

if (-not (Test-Path $ProjectPath)) {
    Write-Host "❌ Project not found: $ProjectPath" -ForegroundColor Red
    exit 1
}

Write-Host "🚢 Shipping $ProjectName..." -ForegroundColor Cyan
Write-Host ""

# Git commit if repo exists
if (Test-Path (Join-Path $ProjectPath ".git")) {
    Write-Host "📝 Committing to git..." -ForegroundColor Yellow
    Push-Location $ProjectPath
    
    git add .
    git commit -m $Message
    
    # Push if remote exists
    $remotes = git remote
    if ($remotes) {
        Write-Host "⬆️  Pushing to GitHub..." -ForegroundColor Yellow
        git push
    }
    
    Pop-Location
    Write-Host "✅ Git updated" -ForegroundColor Green
    Write-Host ""
}

# Deploy to Vercel
Write-Host "🚀 Deploying to Vercel..." -ForegroundColor Yellow

Push-Location $ProjectPath

try {
    if ($Prod) {
        vercel --prod --yes --token $env:VERCEL_TOKEN
    } else {
        vercel --yes --token $env:VERCEL_TOKEN
    }
    
    Write-Host ""
    Write-Host "✅ SHIPPED!" -ForegroundColor Green
    Write-Host "🔗 Check Vercel dashboard for live URL" -ForegroundColor Cyan
    
} catch {
    Write-Host "❌ Deploy failed: $_" -ForegroundColor Red
    exit 1
} finally {
    Pop-Location
}
