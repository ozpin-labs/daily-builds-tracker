# Vercel Deployment Script
# TEMPLATE - Copy to deploy.ps1 and add your Vercel token
# Usage: .\deploy.ps1 <project-folder> [--prod]

param(
    [Parameter(Mandatory=$true)]
    [string]$ProjectPath,
    
    [switch]$Prod
)

$ErrorActionPreference = "Stop"

# TODO: Add your Vercel token here
$env:VERCEL_TOKEN = "YOUR_VERCEL_TOKEN_HERE"

# Check if project folder exists
if (-not (Test-Path $ProjectPath)) {
    Write-Host "❌ Project folder not found: $ProjectPath" -ForegroundColor Red
    exit 1
}

Write-Host "🚀 Deploying $ProjectPath to Vercel..." -ForegroundColor Cyan

# Navigate to project
Push-Location $ProjectPath

try {
    if ($Prod) {
        Write-Host "📦 Deploying to PRODUCTION..." -ForegroundColor Yellow
        vercel --prod --yes --token $env:VERCEL_TOKEN
    } else {
        Write-Host "📦 Deploying to PREVIEW..." -ForegroundColor Yellow
        vercel --yes --token $env:VERCEL_TOKEN
    }
    
    Write-Host ""
    Write-Host "✅ Deployment complete!" -ForegroundColor Green
    Write-Host "Check your Vercel dashboard for the live URL" -ForegroundColor Cyan
    
} catch {
    Write-Host "❌ Deployment failed: $_" -ForegroundColor Red
    exit 1
} finally {
    Pop-Location
}
