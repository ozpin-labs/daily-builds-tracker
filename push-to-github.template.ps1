# Push daily-builds-tracker to GitHub
# TEMPLATE - Copy to push-to-github.ps1 and add your GitHub token
$ErrorActionPreference = "Stop"

cd $PSScriptRoot

$git = "C:\Program Files\Git\bin\git.exe"

# TODO: Add your GitHub Personal Access Token here
$GITHUB_TOKEN = "YOUR_GITHUB_TOKEN_HERE"

Write-Host "🚀 Pushing to GitHub..." -ForegroundColor Cyan

# Configure git
& $git config --global user.name "Mythic"
& $git config --global user.email "mythic@ozpin-labs.dev"

# Initialize repo
Write-Host "📦 Initializing git..." -ForegroundColor Yellow
& $git init

# Add all files
Write-Host "📁 Adding files..." -ForegroundColor Yellow
& $git add .

# Initial commit
Write-Host "💾 Creating commit..." -ForegroundColor Yellow
& $git commit -m "Initial commit: Daily Builds Tracker v1 - Complete system with scraper, reflection, creative freedom cron"

# Add remote
Write-Host "🔗 Adding remote..." -ForegroundColor Yellow
& $git remote add origin "https://$GITHUB_TOKEN@github.com/ozpin-labs/daily-builds-tracker.git"

# Push
Write-Host "⬆️  Pushing to GitHub..." -ForegroundColor Yellow
& $git branch -M main
& $git push -u origin main

Write-Host ""
Write-Host "✅ Pushed to GitHub!" -ForegroundColor Green
Write-Host "🔗 https://github.com/ozpin-labs/daily-builds-tracker" -ForegroundColor Cyan
