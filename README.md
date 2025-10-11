# ⚠️ This Repository Has Been Consolidated

**This repository is deprecated. Please use [education-toolkit](https://github.com/jameskruck/education-toolkit) instead.**

See [DEPRECATION-NOTICE.md](DEPRECATION-NOTICE.md) for full details and migration instructions.

---

# Claude Code Subagents (Deprecated)

**Native Claude Code Subagents** - No API keys required! Uses your Claude Code subscription.

> **⚠️ NOTICE**: This NPM package will remain functional but is no longer actively maintained. All new features and updates are in [education-toolkit](https://github.com/jameskruck/education-toolkit).

## What Are Subagents?

Subagents are specialized AI assistants that work **inside Claude Code**. Unlike MCP servers (which require API keys and cost money), subagents use your Claude Code subscription at no additional cost.

## Quick Start (Deprecated - Use education-toolkit instead)

```bash
# Install all subagents (still works, but not recommended)
npx @jameskruck/claude-subagents --agent=all
```

**Recommended Alternative:**
```bash
/plugin marketplace add jameskruck/education-toolkit
/plugin install education-toolkit
```

Then restart Claude Code and start using with natural language!

## Available Subagents

### Technical Quality

#### 1. Accessibility Auditor ♿
**Purpose**: WCAG 2.2 AA compliance checking with live WCAG verification

**Usage**: `"Audit modules/module-1/index.html for accessibility"`

**Tools**: Read, Glob, Grep, WebFetch | **Model**: Sonnet

**Special Capability**: Can fetch W3C documentation to verify WCAG criteria in real-time

#### 2. Widget Tester 🧪
**Purpose**: Test interactive widgets with 3 student personas (Sarah, James, Maria)

**Usage**: `"Test the revenue calculator widget"`

**Tools**: Read, Glob | **Model**: Sonnet

#### 3. Branding Checker 🎨
**Purpose**: Validate Canvas LMS or Uplimit platform branding

**Usage**: `"Check branding for this HTML file"`

**Tools**: Read, Glob | **Model**: Sonnet

### Pedagogy & Assessment

#### 4. Rubric Generator 📝
**Purpose**: QUICK rubric generation from learning outcomes (use assessment-designer for comprehensive design)

**Usage**: `"Generate a rubric for the Week 1 reflection memo"`

**Tools**: Read, Glob, Grep | **Model**: Sonnet

**Creates**: QM-aligned rubrics with student-facing and faculty grading versions

**Best For**: Fast rubric-only tasks without AI integration or UDL compliance needs

#### 5. Student Journey Simulator 🎓
**Purpose**: Simulate complete student experience with 4 personas across multiple weeks

**Usage**: `"Simulate a student going through Week 1-3"`

**Tools**: Read, Glob, Grep | **Model**: Sonnet

**Tests**: Learning progression, cognitive load, navigation, project integration

#### 6. Consistency Checker 🔗
**Purpose**: Ensure course narrative flows cohesively with proper concept threading

**Usage**: `"Check if terminology is consistent across all weeks"`

**Tools**: Read, Glob, Grep | **Model**: Sonnet

**Validates**: Terminology consistency, concept threading, outcome alignment, narrative arc

#### 7. UDL Content Generator 🎨
**Purpose**: Transform content into multiple formats for diverse learners (audio, visual, interactive)

**Usage**: `"Create audio scripts for Week 1 content"`

**Tools**: Read, Glob, Grep | **Model**: Sonnet

**Creates**: Audio scripts, infographic blueprints, interactive activities, reading scaffolds, concept maps

#### 8. Assessment Designer 📋
**Purpose**: Comprehensive assessment design with AI integration, UDL/QM compliance, and research-backed guidance

**Usage**: `"Design an AI-resistant assessment for my course"` or `"Check my quiz for UDL compliance"`

**Tools**: Read, Glob, Grep, WebFetch | **Model**: Sonnet

**Provides**: Complete assessment strategies, AI use policies (Three-Tier model), UDL/QM compliance, alternative formats, rubrics

**Knowledge Base**: Includes 464 KB of bundled frameworks and AI assessment research (9 files)

**Best For**: Strategic assessment design, AI integration questions, compliance checking, alternative assessment exploration

## Installation

### Option 1: NPM (Recommended)

Install agents with a single command:

```bash
# Install single agent
npx @jameskruck/claude-subagents --agent=accessibility-auditor
npx @jameskruck/claude-subagents --agent=widget-tester
npx @jameskruck/claude-subagents --agent=branding-checker

# Install all agents at once
npx @jameskruck/claude-subagents --agent=all

# Show help
npx @jameskruck/claude-subagents --help
```

Then restart Claude Code.

### Option 2: Manual Installation

1. **Copy subagent files** to your Claude Code agents directory:

```bash
# Windows
copy .agents\subagents\*.md %USERPROFILE%\.claude\agents\

# Mac/Linux
cp .agents/subagents/*.md ~/.claude/agents/
```

2. **Restart Claude Code** - Subagents load on startup

## How to Use

### Natural Language Invocation

Claude Code automatically delegates to the appropriate subagent:

```
"Audit modules/module-1/index.html for WCAG 2.2 compliance"
→ Uses accessibility-auditor subagent

"Test modules/module-1/widgets/calculator.html"
→ Uses widget-tester subagent

"Check if this matches Uplimit branding guidelines"
→ Uses branding-checker subagent
```

### Explicit Invocation

You can also request a specific subagent:

```
"Use the accessibility-auditor subagent on this file"
"Have the widget-tester check this interactive tool"
```

## Benefits vs. MCP Servers

| Feature | Subagents | MCP Servers |
|---------|-----------|-------------|
| **Cost** | ✅ Free (Claude Code subscription) | ❌ API costs ($0.01-1.00 per run) |
| **Setup** | ✅ Copy files, restart | ⚠️ Config + API keys |
| **Natural Language** | ✅ Yes | ✅ Yes |
| **Custom Tools** | ❌ No (uses Read, Glob, etc.) | ✅ Yes |
| **Speed** | ✅ Fast | ⚡ Slightly faster |

**Recommendation**: Use subagents for most tasks. Only use MCP servers if you need custom tools or want to run agents outside Claude Code.

## Examples

### Accessibility Audit

```
User: "Audit modules/module-1/index.html for accessibility"

Claude: [Uses accessibility-auditor subagent]

# Accessibility Audit: modules/module-1/index.html

**Compliance Score**: 92% (WCAG 2.2 AA)

## Critical Issues (1)

### 1. Missing Skip Navigation Styles
- **WCAG**: 2.4.1 Bypass Blocks
- **Line**: 159
...
```

**With WebFetch:**
```
User: "Is WCAG 2.4.13 Focus Appearance still the correct criterion?"

Claude: [Uses accessibility-auditor with WebFetch]
Let me verify the current WCAG 2.2 requirements...

[Fetches https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance]

Yes, WCAG 2.4.13 Focus Appearance (Level AA) requires:
- 2px minimum perimeter
- 3:1 contrast ratio against background
- Focus indicator must be visible
...
```

### Widget Testing

```
User: "Test the fan engagement lab widget"

Claude: [Uses widget-tester subagent]

# Widget Test Report: Fan Engagement Lab

**Overall UX Score**: 85/100

## Persona Testing Results

### Sarah (Quick Learner) ⚡
**Experience**: Sarah opens the widget and immediately...
...
```

### Branding Check

```
User: "Check if this file matches Uplimit branding"

Claude: [Uses branding-checker subagent]

# Branding Consistency Report

**Platform Detected**: Uplimit (95% confidence)
**Overall Compliance**: 78/100
...
```

## Troubleshooting

**Subagent not working?**
- Restart Claude Code (subagents load on startup only)
- Check file is in `~/.claude/agents/` directory
- Verify YAML frontmatter is valid

**Which subagent is being used?**
- Claude Code automatically selects based on your request
- Check the response to see which subagent was invoked
- You can explicitly request a specific subagent

**Want to modify a subagent?**
1. Edit the file in `~/.claude/agents/`
2. Restart Claude Code
3. Test with a simple request

## Creating Custom Subagents

1. Create a new `.md` file in `~/.claude/agents/`
2. Add YAML frontmatter with name, description, tools, model
3. Write detailed instructions for the subagent
4. Restart Claude Code

Example format:

```markdown
---
name: my-custom-agent
description: When to use this subagent
tools: Read, Glob, Grep
model: sonnet
---

Detailed instructions for the subagent...
```

See [Claude Code Subagents Documentation](https://docs.claude.com/en/docs/claude-code/sub-agents) for details.

## Additional Resources

- **Claude Code Documentation**: https://docs.claude.com/en/docs/claude-code/sub-agents
- **WCAG 2.2 Guidelines**: https://www.w3.org/WAI/WCAG22/quickref/

---

**Version**: 1.1.0
**License**: MIT
