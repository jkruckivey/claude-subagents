# ⚠️ DEPRECATION NOTICE

**This repository has been consolidated into [education-toolkit](https://github.com/jameskruck/education-toolkit)**

## Why the Change?

The **education-toolkit** offers all the same agents PLUS:
- ✅ **6 slash commands** for quick access (`/audit-module`, `/test-widget`, etc.)
- ✅ **Claude Code Plugin** distribution (easier installation)
- ✅ **Slash command shortcuts** alongside natural language invocation
- ✅ **Single maintained codebase** (no duplicate repos to update)

## Migration Path

### **Old Way** (claude-subagents NPM package):
```bash
npx @jameskruck/claude-subagents --agent=all
```

### **New Way** (education-toolkit plugin):
```bash
/plugin marketplace add jameskruck/education-toolkit
/plugin install education-toolkit
```

Both methods install the same 9 agents to `~/.claude/agents/` and work identically with natural language invocation.

## What About the NPM Package?

The NPM package (`@jameskruck/claude-subagents`) will remain published and functional, but:
- ❌ **No new features** will be added here
- ❌ **No bug fixes** after consolidation
- ✅ **Package remains on NPM** (won't break existing installs)
- ➡️ **All updates go to education-toolkit** going forward

## Timeline

- **Now**: Both repos functional (NPM + plugin)
- **Future**: education-toolkit is the maintained version
- **Your action**: Migrate to education-toolkit when convenient

## What You Get with education-toolkit

**Same 9 Agents:**
1. accessibility-auditor
2. assessment-designer (with 464 KB knowledge base)
3. branding-checker
4. consistency-checker
5. rubric-generator
6. student-journey-simulator
7. udl-content-generator
8. widget-tester
9. uplimit-storyboard-builder

**Plus 6 Slash Commands:**
- `/audit-module` - Quick accessibility audit
- `/test-widget` - Test with 3 personas
- `/review-content` - Educational quality check
- `/check-consistency` - Cross-module validation
- `/generate-rubric` - QM-aligned rubric generation
- `/simulate-journey` - Student experience testing

## Questions?

See [education-toolkit README](https://github.com/jameskruck/education-toolkit#readme) for full documentation.

---

**Recommendation**: Migrate to `education-toolkit` for the best experience and ongoing support.
