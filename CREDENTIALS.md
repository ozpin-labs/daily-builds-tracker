# Credentials Setup 🔐

**IMPORTANT:** Never commit tokens or credentials to Git!

## Initial Setup

1. **Copy template files:**
   ```powershell
   cp push-to-github.template.ps1 push-to-github.ps1
   cp ship.template.ps1 ship.ps1
   cp deploy.template.ps1 deploy.ps1
   ```

2. **Add your tokens:**
   - Edit `push-to-github.ps1` → Add GitHub PAT
   - Edit `ship.ps1` → Add Vercel token
   - Edit `deploy.ps1` → Add Vercel token

3. **Verify .gitignore:**
   These files are already in `.gitignore` and won't be committed:
   - `push-to-github.ps1`
   - `ship.ps1`
   - `deploy.ps1`

## Getting Tokens

### GitHub Personal Access Token
1. Go to https://github.com/settings/tokens/new
2. Note: "daily-builds-tracker"
3. Expiration: 90 days
4. Scopes: `repo` (all)
5. Generate & copy token (starts with `ghp_`)

### Vercel Token
1. Go to https://vercel.com/account/tokens
2. Click "Create Token"
3. Name: "daily-builds-cli"
4. Scope: "Full Account"
5. Create & copy token (starts with `vcp_`)

## Security

✅ **Safe:**
- Template files (committed to Git)
- Actual credential files (in .gitignore)

❌ **Never commit:**
- Tokens or passwords
- API keys
- Private keys (.pem, .key files)

## If You Accidentally Commit Credentials

1. **Immediately revoke** the token (GitHub/Vercel settings)
2. Generate a new token
3. Update your local file
4. Remove from Git history:
   ```bash
   git filter-branch --force --index-filter \
     "git rm --cached --ignore-unmatch <file>" \
     --prune-empty --tag-name-filter cat -- --all
   ```
5. Force push (dangerous - coordinate with team first)

## Current Status

After setup, you'll have:
- `*.template.ps1` → Committed (safe)
- `push-to-github.ps1` → Local only (has token)
- `ship.ps1` → Local only (has token)
- `deploy.ps1` → Local only (has token)

---

**Security first. Always.** 🔒
