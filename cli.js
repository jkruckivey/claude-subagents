#!/usr/bin/env node

/**
 * Claude Code Subagents Installer
 *
 * Install Claude Code subagents with simple commands:
 * npx @jameskruck/claude-subagents --agent=accessibility-auditor
 * npx @jameskruck/claude-subagents --agent=all
 */

const fs = require('fs');
const path = require('path');
const os = require('os');

// Color output
const colors = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    green: '\x1b[32m',
    blue: '\x1b[34m',
    yellow: '\x1b[33m',
    red: '\x1b[31m',
    cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
    console.log(`${colors[color]}${message}${colors.reset}`);
}

// Get Claude agents directory
function getAgentsDir() {
    const homeDir = os.homedir();
    return path.join(homeDir, '.claude', 'agents');
}

// Ensure agents directory exists
function ensureAgentsDir() {
    const agentsDir = getAgentsDir();
    if (!fs.existsSync(agentsDir)) {
        fs.mkdirSync(agentsDir, { recursive: true });
        log(`✓ Created directory: ${agentsDir}`, 'green');
    }
    return agentsDir;
}

// Available agents
const AGENTS = {
    'accessibility-auditor': {
        name: 'Accessibility Auditor',
        description: 'WCAG 2.2 AA compliance checking with WebFetch',
        file: 'accessibility-auditor.md'
    },
    'widget-tester': {
        name: 'Widget Tester',
        description: '3-persona widget testing (Sarah, James, Maria)',
        file: 'widget-tester.md'
    },
    'branding-checker': {
        name: 'Branding Checker',
        description: 'Canvas/Uplimit platform branding validation',
        file: 'branding-checker.md'
    },
    'rubric-generator': {
        name: 'Rubric Generator',
        description: 'QM-aligned assessment rubrics from learning outcomes',
        file: 'rubric-generator.md'
    },
    'student-journey-simulator': {
        name: 'Student Journey Simulator',
        description: '4-persona course experience testing',
        file: 'student-journey-simulator.md'
    },
    'consistency-checker': {
        name: 'Consistency Checker',
        description: 'Cross-module terminology and concept threading',
        file: 'consistency-checker.md'
    },
    'udl-content-generator': {
        name: 'UDL Content Generator',
        description: 'Alternative formats for diverse learners',
        file: 'udl-content-generator.md'
    },
    'assessment-designer': {
        name: 'Assessment Designer',
        description: 'UDL/QM-compliant assessment design with AI integration',
        file: 'assessment-designer.md'
    }
};

// Copy directory recursively
function copyDirectoryRecursive(source, destination) {
    if (!fs.existsSync(destination)) {
        fs.mkdirSync(destination, { recursive: true });
    }

    const files = fs.readdirSync(source);
    files.forEach(file => {
        const sourcePath = path.join(source, file);
        const destPath = path.join(destination, file);

        if (fs.statSync(sourcePath).isDirectory()) {
            copyDirectoryRecursive(sourcePath, destPath);
        } else {
            fs.copyFileSync(sourcePath, destPath);
        }
    });
}

// Install a single agent
function installAgent(agentKey, agentsDir) {
    const agent = AGENTS[agentKey];
    if (!agent) {
        log(`✗ Unknown agent: ${agentKey}`, 'red');
        return false;
    }

    const sourcePath = path.join(__dirname, agent.file);
    const destPath = path.join(agentsDir, agent.file);

    try {
        if (fs.existsSync(sourcePath)) {
            fs.copyFileSync(sourcePath, destPath);
            log(`✓ Installed: ${agent.name}`, 'green');

            // Special handling for assessment-designer: copy knowledge base
            if (agentKey === 'assessment-designer') {
                const knowledgeSource = path.join(__dirname, 'assessment-knowledge');
                const knowledgeDest = path.join(agentsDir, 'assessment-knowledge');

                if (fs.existsSync(knowledgeSource)) {
                    copyDirectoryRecursive(knowledgeSource, knowledgeDest);
                    log(`✓ Installed knowledge base (9 files, 464 KB)`, 'green');
                }
            }

            return true;
        } else {
            log(`✗ Source file not found: ${agent.file}`, 'red');
            return false;
        }
    } catch (error) {
        log(`✗ Failed to install ${agent.name}: ${error.message}`, 'red');
        return false;
    }
}

// Show help
function showHelp() {
    log('\n╔══════════════════════════════════════════════════════════════╗', 'cyan');
    log('║            Claude Code Subagents Installer                  ║', 'cyan');
    log('╚══════════════════════════════════════════════════════════════╝\n', 'cyan');

    log('Usage:', 'bright');
    log('  npx @jameskruck/claude-subagents --agent=<name>', 'blue');
    log('  npx @jameskruck/claude-subagents --agent=all\n', 'blue');

    log('Available Agents:', 'bright');
    Object.entries(AGENTS).forEach(([key, agent]) => {
        log(`  ${key}`, 'yellow');
        log(`    ${agent.description}\n`, 'reset');
    });

    log('Examples:', 'bright');
    log('  npx @jameskruck/claude-subagents --agent=accessibility-auditor', 'blue');
    log('  npx @jameskruck/claude-subagents --agent=widget-tester', 'blue');
    log('  npx @jameskruck/claude-subagents --agent=all\n', 'blue');

    log('After Installation:', 'bright');
    log('  1. Restart Claude Code', 'reset');
    log('  2. Try: "Audit this file for accessibility"\n', 'reset');

    log('Documentation:', 'bright');
    log('  https://github.com/jkruckivey/business-of-marketing-in-sport\n', 'blue');
}

// Main CLI logic
function main() {
    const args = process.argv.slice(2);

    // Parse --agent flag
    const agentArg = args.find(arg => arg.startsWith('--agent='));

    if (!agentArg || args.includes('--help') || args.includes('-h')) {
        showHelp();
        process.exit(0);
    }

    const agentName = agentArg.split('=')[1];

    log('\n╔══════════════════════════════════════════════════════════════╗', 'cyan');
    log('║            Claude Code Subagents Installer                  ║', 'cyan');
    log('╚══════════════════════════════════════════════════════════════╝\n', 'cyan');

    // Ensure agents directory exists
    const agentsDir = ensureAgentsDir();
    log(`Installing to: ${agentsDir}\n`, 'blue');

    let installedCount = 0;

    if (agentName === 'all') {
        // Install all agents
        log('Installing all agents...\n', 'bright');
        Object.keys(AGENTS).forEach(key => {
            if (installAgent(key, agentsDir)) {
                installedCount++;
            }
        });
    } else {
        // Install single agent
        if (installAgent(agentName, agentsDir)) {
            installedCount++;
        }
    }

    // Summary
    log('\n' + '═'.repeat(64) + '\n', 'cyan');
    if (installedCount > 0) {
        log(`✓ Successfully installed ${installedCount} subagent(s)!\n`, 'green');

        log('Next Steps:', 'bright');
        log('  1. Restart Claude Code', 'yellow');
        log('  2. Try these commands:', 'yellow');
        log('     - "Audit modules/module-1/index.html for accessibility"', 'blue');
        log('     - "Test the revenue calculator widget"', 'blue');
        log('     - "Check Canvas branding for this file"\n', 'blue');

        log('Verify Installation:', 'bright');
        log(`  Check: ${agentsDir}`, 'reset');
        log(`  Files: ${Object.keys(AGENTS).map(k => AGENTS[k].file).join(', ')}\n`, 'reset');
    } else {
        log('✗ No agents were installed', 'red');
        log('  Run with --help for usage instructions\n', 'yellow');
        process.exit(1);
    }
}

// Run CLI
main();
