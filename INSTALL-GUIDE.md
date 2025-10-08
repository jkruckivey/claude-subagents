# Installation Guide for Coworkers

## Quick Start (3 Steps)

### 1️⃣ Download the Subagents Folder
Get the entire `.agents/subagents/` folder from your colleague.

### 2️⃣ Run the Installer

**Windows:**
```
Double-click: install.bat
```

**Mac/Linux:**
```bash
cd subagents
bash install.sh
```

### 3️⃣ Restart Claude Code
Close and reopen Claude Code for subagents to load.

---

## What You Get

Three specialized AI assistants for course development:

### ♿ Accessibility Auditor
**WCAG 2.2 AA compliance checking with live verification**

Try: `"Audit modules/module-1/index.html for accessibility"`

Returns:
- Compliance score (0-100%)
- Critical issues with line numbers
- Before/after code fixes
- WCAG 2.2 criteria
- **NEW**: Can verify WCAG requirements from W3C in real-time using WebFetch

**Advanced Usage:**
- `"What are the exact requirements for WCAG 2.4.13?"`
- `"Verify if focus appearance standards have changed"`

---

### 🧪 Widget Tester
**Test widgets with 3 student personas**

Try: `"Test the revenue calculator widget"`

Simulates:
- Sarah (Quick Learner) - skims, clicks fast
- James (Methodical Analyst) - tests edge cases
- Maria (Struggling Student) - needs help text

Returns:
- UX score per persona
- Critical bugs
- Accessibility issues
- Recommendations

---

### 🎨 Branding Checker
**Validate Canvas LMS or Uplimit branding**

Try: `"Check if this matches Uplimit branding"`

Auto-detects platform:
- **Uplimit**: Geist font, neutral grays (#2d3748), blue accent
- **Canvas LMS**: Ivey gold (#c5b783), beige, traditional

Returns:
- Platform detection (with confidence %)
- Compliance score
- Branding inconsistencies
- Quick fixes

---

## How to Use (Natural Language)

Just ask Claude Code naturally:

```
"Audit this file for accessibility"
"Test the fan engagement widget"
"Check Canvas branding consistency"
"Does this meet WCAG 2.2 AA standards?"
"Test this widget with student personas"
```

Claude automatically picks the right subagent!

---

## Manual Installation (If Installer Fails)

### Windows
```cmd
copy accessibility-auditor.md %USERPROFILE%\.claude\agents\
copy widget-tester.md %USERPROFILE%\.claude\agents\
copy branding-checker.md %USERPROFILE%\.claude\agents\
```

### Mac/Linux
```bash
cp accessibility-auditor.md ~/.claude/agents/
cp widget-tester.md ~/.claude/agents/
cp branding-checker.md ~/.claude/agents/
```

Then restart Claude Code.

---

## Verify Installation

After restarting Claude Code:

1. **List available subagents:**
   ```
   /agents
   ```

2. **Test with a simple request:**
   ```
   "List the available subagents"
   ```

You should see:
- accessibility-auditor
- widget-tester
- branding-checker

---

## Troubleshooting

### Subagent Not Working?
✅ **Solution**: Restart Claude Code (subagents load on startup only)

### Can't Find .claude Directory?
**Windows**: `C:\Users\[YourName]\.claude\agents\`
**Mac**: `/Users/[YourName]/.claude/agents/`
**Linux**: `~/.claude/agents/`

### Need to See Hidden Files/Folders?
**Windows**: File Explorer > View > Show hidden files
**Mac**: Finder > Cmd+Shift+. (dot)

### Installer Script Won't Run?
**Mac/Linux**: Run `chmod +x install.sh` first

---

## Cost & API Keys

✅ **FREE** - No API keys needed!

These subagents use your **Claude Code subscription** at no additional cost. Unlike MCP servers (which require Anthropic API keys and cost $0.01-1.00 per run), subagents are completely free.

---

## What's Inside Each Subagent?

Each `.md` file contains:

```markdown
---
name: accessibility-auditor
description: When to use this subagent
tools: Read, Glob, Grep
model: sonnet
---

Detailed instructions for the AI assistant...
```

You can:
- Edit the files to customize behavior
- View instructions to understand what they do
- Create your own subagents following this format

---

## Creating Your Own Subagents

1. Create `custom-agent.md` in `~/.claude/agents/`
2. Add YAML frontmatter (name, description, tools, model)
3. Write detailed instructions
4. Restart Claude Code
5. Use with natural language!

See: [Claude Code Subagents Docs](https://docs.claude.com/en/docs/claude-code/sub-agents)

---

## File Checklist

Your `.agents/subagents/` folder should contain:

```
✓ README.md (overview)
✓ INSTALL-GUIDE.md (this file)
✓ install.bat (Windows installer)
✓ install.sh (Mac/Linux installer)
✓ accessibility-auditor.md
✓ widget-tester.md
✓ branding-checker.md
```

---

## Support

**Questions?** Contact the course development team.

**Documentation:**
- Claude Code Subagents: https://docs.claude.com/en/docs/claude-code/sub-agents
- WCAG 2.2 Guidelines: https://www.w3.org/WAI/WCAG22/quickref/

---

**Version**: 1.0.0
**Updated**: October 6, 2025
**Course**: Business of Marketing in Sport
