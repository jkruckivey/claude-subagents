# Publishing Claude Code Subagents to NPM

This guide shows how to publish `@jameskruck/claude-subagents` to NPM so coworkers can install with:

```bash
npx @jameskruck/claude-subagents@latest --agent=accessibility-auditor
```

## Prerequisites

1. **NPM Account**: Create account at https://www.npmjs.com/signup
2. **NPM CLI**: Already installed with Node.js
3. **Organization**: Create `@ivey-edtech` organization (or use your personal scope)

---

## Step 1: Create NPM Organization (One-Time)

### Option A: Use Organization Scope (Recommended)

1. Go to: https://www.npmjs.com/org/create
2. Organization name: your organization name
3. Choose: **Free** (unlimited public packages)
4. Invite team members (optional)

### Option B: Use Personal Scope

Replace `@jameskruck/claude-subagents` with `@yourusername/claude-subagents` in `package.json`

---

## Step 2: Login to NPM

```bash
cd ".agents/subagents"

# Login to NPM
npm login

# Enter your credentials:
# Username: your-npm-username
# Password: your-npm-password
# Email: your-email@example.com
```

Verify login:
```bash
npm whoami
```

---

## Step 3: Test Package Locally

Before publishing, test installation:

```bash
# Pack the package (creates .tgz file)
npm pack

# Test installation from local file
npm install -g ./ivey-edtech-subagents-1.0.0.tgz

# Test CLI
npx @jameskruck/claude-subagents --help
```

---

## Step 4: Publish to NPM

### First-Time Publish

```bash
# Make sure you're in .agents/subagents directory
cd "C:\Users\jkruck\Ivey Business School\EdTech Lab - Documents\Github\business-of-marketing-in-sport\.agents\subagents"

# Publish package (public)
npm publish --access public
```

**Expected Output:**
```
+ @jameskruck/claude-subagents@1.1.0
```

### Verify Publication

1. Visit: https://www.npmjs.com/package/@jameskruck/claude-subagents
2. Check package page loads correctly
3. Test installation:
   ```bash
   npx @jameskruck/claude-subagents@latest --agent=all
   ```

---

## Step 5: Update Documentation

Update your team's installation instructions:

### Old Way (Manual):
```bash
# Copy files manually
cp .agents/subagents/*.md ~/.claude/agents/
```

### New Way (NPM):
```bash
# Install single agent
npx @jameskruck/claude-subagents --agent=accessibility-auditor

# Install all agents
npx @jameskruck/claude-subagents --agent=all
```

---

## Updating the Package

When you make changes to subagents:

### 1. Update Version

```bash
# Patch version (1.0.0 → 1.0.1) - bug fixes
npm version patch

# Minor version (1.0.0 → 1.1.0) - new features
npm version minor

# Major version (1.0.0 → 2.0.0) - breaking changes
npm version major
```

### 2. Publish Update

```bash
npm publish --access public
```

### 3. Notify Team

Send message:
```
New version available! Update with:
npx @jameskruck/claude-subagents@latest --agent=all
```

---

## Available Commands After Publishing

Your coworkers can use:

```bash
# Install single agent
npx @jameskruck/claude-subagents --agent=accessibility-auditor
npx @jameskruck/claude-subagents --agent=widget-tester
npx @jameskruck/claude-subagents --agent=branding-checker

# Install all agents
npx @jameskruck/claude-subagents --agent=all

# Show help
npx @jameskruck/claude-subagents --help
```

---

## Package Structure

What gets published:
```
@jameskruck/claude-subagents/
├── package.json
├── cli.js (installer script)
├── accessibility-auditor.md
├── widget-tester.md
├── branding-checker.md
├── README.md
└── INSTALL-GUIDE.md
```

---

## Troubleshooting

### Error: "Package already exists"
- Someone else published this package name
- Change package name in `package.json`
- Or use your personal scope: `@yourusername/subagents`

### Error: "No permission to publish"
- Make sure you're logged in: `npm whoami`
- Check organization membership
- Verify `--access public` flag

### Error: "Invalid package name"
- Scoped packages must start with `@`
- Use lowercase only
- No spaces or special characters

### Package not installing?
- Wait 5-10 minutes for NPM CDN to update
- Clear NPM cache: `npm cache clean --force`
- Try with explicit version: `npx @jameskruck/claude-subagents@1.1.0`

---

## Cost

✅ **FREE** - NPM public packages are free forever
- Unlimited downloads
- Unlimited versions
- No credit card required

---

## Alternative: GitHub Packages

If you prefer not to use NPM:

1. Publish to GitHub Packages instead
2. Users install with:
   ```bash
   npx @jkruckivey/subagents --agent=all
   ```
3. Requires GitHub token for authentication

See: https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry

---

## Best Practices

1. **Semantic Versioning**: Use `npm version` commands
2. **Changelog**: Document changes in README.md
3. **Test First**: Always test with `npm pack` before publishing
4. **Update Docs**: Keep installation instructions current
5. **Notify Team**: Send announcement when publishing updates

---

## Example Team Message

After publishing:

---

**Subject:** Claude Code Subagents Now on NPM!

Hi team,

I've published our course development subagents to NPM for easy installation.

**Quick Install:**
```bash
npx @jameskruck/claude-subagents@latest --agent=all
```

**Individual Agents:**
```bash
npx @jameskruck/claude-subagents --agent=accessibility-auditor
npx @jameskruck/claude-subagents --agent=widget-tester
npx @jameskruck/claude-subagents --agent=branding-checker
```

After installation:
1. Restart Claude Code
2. Try: "Audit this file for accessibility"

Package: https://www.npmjs.com/package/@jameskruck/claude-subagents

---

**Version**: 1.0.0
**Updated**: October 7, 2025
