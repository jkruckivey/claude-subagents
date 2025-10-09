# Uplimit Course Development Agent Workflow

Complete process flow showing how specialized agents work together to create pedagogically-sound, accessible Uplimit courses.

---

## 🎯 Overview: Two-Track Workflow

### **Track 1: Planning → Building** (Recommended for new courses)
Start with planning, then move to comprehensive build guide.

### **Track 2: Direct Building** (When you already have specifications)
Jump directly to comprehensive build guide creation.

---

## 📊 Complete Agent Workflow

```
┌─────────────────────────────────────────────────────────────────┐
│                    COURSE DEVELOPMENT WORKFLOW                   │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────┐
│  1. OUTLINE PHASE   │  → Use: course-outline-agent
│  (2-3 hours)        │     Input: Course topic, learning goals, audience
└──────────┬──────────┘     Output: CLOs, MLOs, activities, assessments
           │
           ▼
┌─────────────────────────────────────────────────────────────────┐
│  Decision Point: Do you have a complete outline?                │
│  • YES → Go to Step 2 (Storyboard Planning)                     │
│  • NO → Return to Step 1, refine outline                        │
└──────────┬──────────────────────────────────────────────────────┘
           │
           ▼
┌─────────────────────┐
│ 2. STORYBOARD PLAN  │  → Use: uplimit-storyboard-agent
│    (2-4 hours)      │     Input: Outline from Step 1
└──────────┬──────────┘     Output: Module structure, element recommendations,
           │                       pedagogical rationale, UDL principles
           │
           │ ┌───────────────────────────────────────────────────┐
           │ │ Agent provides handoff:                           │
           │ │ "Ready for comprehensive build guide? Use the     │
           │ │  uplimit-storyboard-builder agent with this       │
           │ │  specification to create copy-paste-ready content"│
           │ └───────────────────────────────────────────────────┘
           ▼
┌─────────────────────┐
│ 3. COMPREHENSIVE    │  → Use: uplimit-storyboard-builder
│    BUILD GUIDE      │     Input: Storyboard specification from Step 2
│    (4-6 hours)      │     Output: Complete storyboard with ALL content
└──────────┬──────────┘            written (1,500-2,000 lines)
           │
           │ ┌───────────────────────────────────────────────────┐
           │ │ Agent provides handoff:                           │
           │ │ "Build complete! Next steps:                      │
           │ │  1. Create content files (text, videos, widgets)  │
           │ │  2. Build in Uplimit platform                     │
           │ │  3. Run quality checks (see below)"               │
           │ └───────────────────────────────────────────────────┘
           ▼
┌─────────────────────┐
│ 4. CONTENT CREATION │  → Manual work / Content creation agents
│    (Variable time)  │     Tasks: Write cases, record videos, build widgets
└──────────┬──────────┘     Reference: Content Preparation Checklist
           │
           ▼
┌─────────────────────┐
│ 5. UPLIMIT BUILD    │  → Manual work in Uplimit platform
│    (20-40 hours)    │     Tasks: Copy-paste content, configure elements,
└──────────┬──────────┘            embed widgets, set up assessments
           │
           │ ┌───────────────────────────────────────────────────┐
           │ │ Ready for quality assurance? Proceed to Step 6    │
           │ └───────────────────────────────────────────────────┘
           ▼
┌──────────────────────────────────────────────────────────────────┐
│              6. QUALITY ASSURANCE (Parallel Checks)              │
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │ Accessibility│  │ Widget       │  │ Consistency  │         │
│  │ Audit        │  │ Testing      │  │ Check        │         │
│  │ (30-60 min)  │  │ (1-2 hours)  │  │ (1-2 hours)  │         │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘         │
│         │                  │                  │                  │
│         ▼                  ▼                  ▼                  │
│  accessibility-     widget-tester     consistency-              │
│  auditor agent      agent             checker agent             │
└──────────────────────────────────────────────────────────────────┘
           │
           │ ┌───────────────────────────────────────────────────┐
           │ │ All quality checks pass? Proceed to Step 7        │
           │ │ Issues found? Fix and re-check                    │
           │ └───────────────────────────────────────────────────┘
           ▼
┌─────────────────────┐
│ 7. STUDENT JOURNEY  │  → Use: student-journey-simulator
│    SIMULATION       │     Input: Complete module/week
│    (2-3 hours)      │     Output: 4-persona experience simulation,
└──────────┬──────────┘            pacing issues, engagement gaps
           │
           │ ┌───────────────────────────────────────────────────┐
           │ │ Agent provides handoff:                           │
           │ │ "Simulation complete! Address high-priority issues│
           │ │  before launch. Optional: Pilot with real students"│
           │ └───────────────────────────────────────────────────┘
           ▼
┌─────────────────────┐
│ 8. LAUNCH & ITERATE │  → Manual: Release to students
│                     │     Monitor: Engagement, completion, feedback
└─────────────────────┘     Iterate: Refine based on data
```

---

## 📋 Detailed Agent Specifications

### **1. Course Outline Agent** 📝
**File:** `course-outline-agent.md`

**When to Use:**
- Starting a new course from scratch
- Revising existing course for QM/UDL compliance
- Converting course proposals into structured outlines

**Input Required:**
- Course topic/subject
- Target audience (MBA, undergrad, professionals)
- Duration (weeks/modules)
- Key concepts (5-10 most important things)
- Existing materials (if any)

**Output Provided:**
- 3-6 measurable CLOs (Course Learning Outcomes)
- Module structure with MLOs (Module Learning Outcomes)
- Activity recommendations aligned to Bloom's taxonomy
- Assessment plan with rubric criteria
- UDL implementation notes
- Time commitment estimates

**Handoff to Next Agent:**
> "Your course outline is complete! Next step: Use the **uplimit-storyboard-agent** to translate this outline into detailed Uplimit build specifications. Provide the agent with your CLOs, MLOs, and planned activities."

**Estimated Time:** 2-3 hours (includes iteration and refinement)

---

### **2. Uplimit Storyboard Agent** 🎨
**File:** `uplimit-storyboard-agent.md`

**When to Use:**
- Have complete outline with CLOs/MLOs
- Need element selection recommendations
- Want pedagogical rationale for choices
- Planning module structure before building

**Input Required:**
- Course Learning Outcomes (CLOs)
- Module Learning Outcomes (MLOs)
- Planned activities (readings, videos, cases, simulations)
- Assessment plan
- Target audience

**Output Provided:**
- Module-by-module structure
- Element recommendations (Text, Video, iFrame, Infobox, etc.)
- Pedagogical rationale for each choice
- UDL principles application
- V3 Interactive-First design principles
- Content outlines (not full text)
- Widget recommendations (not full specifications)
- Accessibility considerations

**Handoff to Next Agent:**
> "Your storyboard specification is complete! Next step: Use the **uplimit-storyboard-builder** agent to create a comprehensive, copy-paste-ready implementation guide. Provide this storyboard specification as input."

**Estimated Time:** 2-4 hours (depends on module complexity)

---

### **3. Uplimit Storyboard Builder** 🏗️
**File:** `uplimit-storyboard-builder.md`

**When to Use:**
- Have storyboard specification from Step 2
- Need all content written in full
- Want single comprehensive build document
- Ready for copy-paste implementation

**Input Required:**
- Storyboard specification (from uplimit-storyboard-agent)
- Any existing content to incorporate
- Widget status (built vs. needs building)
- Customization preferences (tone, terminology)

**Output Provided:**
- Complete text content for every element (ready to copy-paste)
- Full infobox copy (paragraph format)
- Complete tables with all data
- Tiles/Lists with all content
- Complete iFrame embed codes with specifications
- Full assessment rubrics with feedback templates
- AI Chat Widget configurations
- Content Preparation Checklist
- Build Timeline (week-by-week with hour estimates)
- UDL & Accessibility Verification Checklist
- Learning Outcome Alignment Map

**Handoff to Next Agent:**
> "Your comprehensive build guide is complete! (Typically 1,500-2,000 lines)
>
> **Next steps:**
> 1. **Gather/create content** from Content Preparation Checklist (text docs, videos, images, widgets)
> 2. **Build in Uplimit** by copying content directly from this document
> 3. **Run quality checks** using these agents:
>    - `accessibility-auditor` - Verify WCAG 2.2 AA compliance
>    - `widget-tester` - Test interactive widgets with 3 personas
>    - `consistency-checker` - Verify cross-module alignment
>    - `student-journey-simulator` - Simulate full student experience"

**Estimated Time:** 4-6 hours (depends on number of modules and elements)

---

### **4. Accessibility Auditor** ♿
**File:** `accessibility-auditor.md`

**When to Use:**
- After building modules in Uplimit
- Before launching to students
- After making content updates
- For WCAG 2.2 AA compliance verification

**Input Required:**
- File path to HTML module (e.g., `modules/module-1/index.html`)
- Can audit individual files or entire directories

**Output Provided:**
- Priority-ranked accessibility issues
- WCAG 2.2 AA criterion violations
- Before/after code examples
- Specific line numbers for fixes
- Severity ratings (Critical, High, Medium, Low)

**Handoff to Next Agent:**
> "Accessibility audit complete. Fix critical and high-priority issues, then:
> - Re-run audit to verify fixes
> - Proceed to **widget-tester** agent to test interactive elements
> - Proceed to **consistency-checker** agent for cross-module review"

**Estimated Time:** 30-60 minutes per module

---

### **5. Widget Tester** 🎮
**File:** `widget-tester.md`

**When to Use:**
- After embedding widgets in Uplimit
- To test UX with diverse student personas
- To identify widget bugs and usability issues
- Before launching interactive content to students

**Input Required:**
- Widget file path or URL
- Widget type (calculator, simulator, game, etc.)

**Output Provided:**
- 3-persona simulation results:
  - **Sarah (Quick Learner)** - Tests fast-paced interaction
  - **James (Methodical Analyst)** - Tests detailed exploration
  - **Maria (Struggling Student)** - Tests help systems and accessibility
- UX issues identified (bugs, unclear instructions, missing features)
- Accessibility concerns (keyboard nav, screen reader compatibility)
- Engagement predictions (completion rates, time-on-task)

**Handoff to Next Agent:**
> "Widget testing complete. Fix identified issues, then:
> - Re-test widgets after fixes
> - Proceed to **consistency-checker** agent for terminology alignment
> - Proceed to **student-journey-simulator** for full module experience"

**Estimated Time:** 1-2 hours (depends on number of widgets)

---

### **6. Consistency Checker** ✅
**File:** `consistency-checker.md`

**When to Use:**
- After building multiple modules (e.g., Weeks 1-3)
- To verify terminology consistency
- To check concept threading across modules
- To ensure CLO alignment throughout course

**Input Required:**
- Multiple module file paths (e.g., `modules/module-1/`, `modules/module-2/`)
- Course Learning Outcomes (CLOs)

**Output Provided:**
- Terminology consistency analysis (glossary of terms)
- Concept threading matrix (how concepts build Week 1→5)
- CLO alignment verification (all modules support CLOs)
- Narrative flow assessment (course tells unified story)
- Redundancy detection (duplicate content across modules)

**Handoff to Next Agent:**
> "Consistency check complete. Address flagged issues, then:
> - Proceed to **student-journey-simulator** for full experience test
> - Optional: Run **branding-checker** if using Canvas/Uplimit design systems"

**Estimated Time:** 1-2 hours (depends on number of modules)

---

### **7. Student Journey Simulator** 👥
**File:** `student-journey-simulator.md`

**When to Use:**
- After completing full module/week build
- Before launching to students (final QA step)
- To identify pacing issues and engagement gaps
- To test learning progression with diverse personas

**Input Required:**
- Module/week file path(s)
- Learning outcomes (CLOs and MLOs)
- Time commitment estimates

**Output Provided:**
- 4-persona simulation results:
  - **Sarah (Visual Learner)** - Needs visual content, struggles with text-heavy sections
  - **Marcus (Analytical Thinker)** - Needs data sources, frustrated by missing methodology
  - **Priya (Collaborative Leader)** - Needs collaboration opportunities, isolated without forums
  - **Alex (Time-Constrained Professional)** - Needs accurate time estimates, overwhelmed by overruns
- Experience scores (/100) for each persona
- Critical issues (blockers that prevent completion)
- High-priority issues (major frustration points)
- Medium/low-priority issues (nice-to-have improvements)

**Handoff to Next Agent:**
> "Student journey simulation complete. Address high-priority issues before launch.
>
> **Recommended next steps:**
> - Fix critical blockers (missing content, broken links, accessibility barriers)
> - Fix high-priority issues (time overruns, missing rubrics, unclear instructions)
> - Optional: Pilot with 5-10 real students before full launch
> - Monitor engagement data after launch and iterate"

**Estimated Time:** 2-3 hours (depends on module complexity)

---

## 🔀 Alternative Workflow Paths

### **Path A: Direct to Building** (Skip Planning)
Use when you already have detailed specifications.

```
START → uplimit-storyboard-builder → Content Creation → Uplift Build → Quality Checks
```

**When to use:** You have a complete storyboard spec from previous work or another source.

---

### **Path B: Outline Only** (No Uplimit Build)
Use when creating generic course outlines for non-Uplimit platforms.

```
START → course-outline-agent → STOP
```

**When to use:** Creating outlines for Canvas, Blackboard, or other LMS platforms.

---

### **Path C: Quick Iteration** (Skip Full QA)
Use when making small updates to existing modules.

```
Edit Content → accessibility-auditor → Launch
```

**When to use:** Minor content updates, typo fixes, or single-element additions.

---

## 📊 Time Investment Summary

| Phase | Agent(s) | Estimated Time |
|-------|----------|---------------|
| **1. Outline** | course-outline-agent | 2-3 hours |
| **2. Storyboard Plan** | uplimit-storyboard-agent | 2-4 hours |
| **3. Build Guide** | uplimit-storyboard-builder | 4-6 hours |
| **4. Content Creation** | Manual / Content agents | Variable (10-40 hours) |
| **5. Uplimit Build** | Manual in platform | 20-40 hours |
| **6. Quality Checks** | accessibility-auditor, widget-tester, consistency-checker | 3-5 hours |
| **7. Student Journey** | student-journey-simulator | 2-3 hours |
| **TOTAL** | - | **43-101 hours** |

**For a 5-module course:**
- Planning & Design: 8-13 hours (Steps 1-3)
- Implementation: 30-80 hours (Steps 4-5)
- Quality Assurance: 5-8 hours (Steps 6-7)

---

## 💡 Best Practices

### **1. Don't Skip Planning**
Even if you're eager to build, investing 2-4 hours in the outline and storyboard phases saves 10-20 hours of rework later.

### **2. Run All Quality Checks**
The three parallel QA agents (accessibility, widget testing, consistency) catch different types of issues. Run all three.

### **3. Fix High-Priority Issues Before Launch**
Student journey simulation will identify blockers. Fix critical and high-priority issues before real students encounter them.

### **4. Iterate Based on Data**
After launch, monitor Uplimit analytics:
- Completion rates by element
- Time-on-task vs. estimates
- Assessment performance
- Student feedback

Refine modules based on actual student data.

### **5. Use Agents in Parallel**
Once content is built, run accessibility, widget testing, and consistency checks simultaneously to save time.

---

## 🚀 Quick Start Commands

**Step 1: Create Outline**
```
"Help me create a course outline for [topic]"
→ Uses: course-outline-agent
```

**Step 2: Plan Storyboard**
```
"Convert my course outline into an Uplimit storyboard"
→ Uses: uplimit-storyboard-agent
```

**Step 3: Build Comprehensive Guide**
```
"Create a complete build guide with all content written"
→ Uses: uplimit-storyboard-builder
```

**Step 6a: Check Accessibility**
```
"Audit modules/module-1/index.html for accessibility"
→ Uses: accessibility-auditor
```

**Step 6b: Test Widgets**
```
"Test the revenue mix slider widget"
→ Uses: widget-tester
```

**Step 6c: Check Consistency**
```
"Check consistency across modules 1-3"
→ Uses: consistency-checker
```

**Step 7: Simulate Journey**
```
"Simulate student journey through Week 1"
→ Uses: student-journey-simulator
```

---

## 📞 Support

**Questions about agent workflow?**
- Consult this guide for decision points
- Each agent includes handoff instructions to next agent
- Agents will suggest next steps in their output

**Issues with specific agents?**
- Check agent file (`.md`) for detailed instructions
- Provide required context (CLOs, MLOs, file paths)
- Run agents sequentially (don't skip steps)

**Need custom workflow?**
- Adapt paths A, B, or C above
- Combine agents as needed for your use case
- Not all steps required for all projects

---

## 🎓 Agent Ecosystem

**Planning Agents:**
- `course-outline-agent` - Creates measurable outcomes and aligned activities

**Design Agents:**
- `uplimit-storyboard-agent` - Plans element selection and structure
- `uplimit-storyboard-builder` - Writes complete implementation guide

**Quality Assurance Agents:**
- `accessibility-auditor` - WCAG 2.2 AA compliance
- `widget-tester` - Interactive element UX testing
- `consistency-checker` - Cross-module alignment
- `branding-checker` - Platform design compliance (Canvas/Uplimit)

**Experience Agents:**
- `student-journey-simulator` - Full module experience testing
- `udl-content-generator` - Alternative content formats

**Assessment Agents:**
- `rubric-generator` - Quick rubric generation
- `assessment-designer` - Comprehensive assessment design with AI integration

---

**Last Updated:** 2025-10-09
**Version:** 1.0
**Agents Included:** 8 specialized agents with clear handoffs

---

**Built with ❤️ for Learning Experience Designers**
