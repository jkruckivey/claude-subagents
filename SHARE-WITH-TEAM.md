# 📦 How to Share Claude Code Subagents with Your Team

## Option A: Send Via Email/Slack (Easiest)

### 1. Zip the Folder
**Windows:**
```
Right-click ".agents/subagents" folder → Send to → Compressed (zipped) folder
```

**Mac:**
```
Right-click ".agents/subagents" folder → Compress "subagents"
```

### 2. Send the ZIP File
Attach `subagents.zip` to email/Slack with this message:

---

**Subject:** Claude Code Subagents for Course Development

Hi team,

I've created 3 Claude Code subagents to help with course development:

- **Accessibility Auditor** (WCAG 2.2 AA compliance)
- **Widget Tester** (3 student personas)
- **Branding Checker** (Canvas/Uplimit validation)

**Installation (2 minutes):**
1. Extract the attached ZIP file
2. Double-click `install.bat` (Windows) or run `bash install.sh` (Mac)
3. Restart Claude Code

**Usage:**
Just ask Claude naturally:
- "Audit this file for accessibility"
- "Test the revenue calculator widget"
- "Check Canvas branding"

See `INSTALL-GUIDE.md` for full instructions.

✅ **FREE** - No API keys needed, uses your Claude Code subscription!

---

### 3. What They Receive
Your coworkers get a ZIP containing:
```
subagents/
├── INSTALL-GUIDE.md       (step-by-step instructions)
├── README.md              (overview & documentation)
├── install.bat            (Windows installer)
├── install.sh             (Mac/Linux installer)
├── accessibility-auditor.md
├── widget-tester.md
└── branding-checker.md
```

---

## Option B: Share Via GitHub (For Tech-Savvy Team)

### 1. Push to Repository
```bash
git add .agents/subagents/
git commit -m "Add Claude Code subagents for course development"
git push
```

### 2. Send Installation Instructions
**Message to team:**

---

**Subject:** Claude Code Subagents Available in Repo

Hi team,

I've added 3 Claude Code subagents to the repository for course development QA.

**Installation:**
```bash
# Clone/pull the repo
git pull

# Install subagents
cd .agents/subagents
bash install.sh  # Mac/Linux
# OR
install.bat      # Windows (double-click)

# Restart Claude Code
```

**Documentation:** See `.agents/subagents/README.md`

---

## Option C: Share Via Teams/OneDrive

### 1. Upload Folder
Upload `.agents/subagents/` to:
- Microsoft Teams (Files tab)
- OneDrive (Shared folder)
- SharePoint

### 2. Share Link
Send link with message:

---

**Subject:** Claude Code Subagents - Course Development Tools

Download from: [OneDrive/Teams Link]

**Quick Start:**
1. Download the `subagents` folder
2. Run the installer (`install.bat` or `install.sh`)
3. Restart Claude Code
4. Try: "Audit this file for accessibility"

See `INSTALL-GUIDE.md` for details.

---

## What to Tell Your Team

### Key Benefits:
✅ **FREE** - No API keys, no additional costs
✅ **Easy** - Natural language commands
✅ **Fast** - Uses Claude Code subscription
✅ **Specialized** - Tailored for educational content

### Three Subagents:
1. **Accessibility Auditor** - WCAG 2.2 AA compliance
2. **Widget Tester** - 3 student personas (Sarah, James, Maria)
3. **Branding Checker** - Canvas/Uplimit platform validation

### Example Commands:
```
"Audit modules/module-1/index.html for accessibility"
"Test the revenue calculator widget with student personas"
"Check if this matches Uplimit branding guidelines"
"Does this file meet WCAG 2.2 AA standards?"
```

---

## Files to Share

**Minimum (Subagents Only):**
- `accessibility-auditor.md`
- `widget-tester.md`
- `branding-checker.md`

**Recommended (Complete Package):**
- All 3 subagent `.md` files
- `install.bat` / `install.sh` (installers)
- `INSTALL-GUIDE.md` (instructions)
- `README.md` (documentation)

---

## Support & Troubleshooting

**Common Questions:**

**Q: Do I need API keys?**
A: No! Uses your Claude Code subscription (free).

**Q: Which platforms?**
A: Windows, Mac, Linux (all supported).

**Q: How do I know it's working?**
A: After restart, try: "List available subagents"

**Q: Can I customize them?**
A: Yes! Edit `.md` files in `~/.claude/agents/`

---

## Quick Command Reference

### Create ZIP (Command Line)
**Windows:**
```cmd
powershell Compress-Archive -Path ".agents\subagents" -DestinationPath "claude-code-subagents.zip"
```

**Mac/Linux:**
```bash
zip -r claude-code-subagents.zip .agents/subagents/
```

### Verify Installation (Team Members)
```bash
# Windows
dir %USERPROFILE%\.claude\agents

# Mac/Linux
ls ~/.claude/agents
```

Should show:
- `accessibility-auditor.md`
- `widget-tester.md`
- `branding-checker.md`

---

## Next Steps

1. ✅ Choose sharing method (Email, GitHub, or Teams)
2. ✅ Create ZIP or share folder
3. ✅ Send to team with instructions
4. ✅ Answer questions and provide support

**Pro Tip:** Start with 1-2 team members first to test the process, then roll out to everyone.

---

**Version**: 1.0.0
**Course**: Business of Marketing in Sport
**Updated**: October 6, 2025
