#!/bin/bash

echo "========================================"
echo "Claude Code Subagents Installer"
echo "========================================"
echo ""

# Get the directory where this script is located
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# Target directory
TARGET_DIR="$HOME/.claude/agents"

echo "Installing 3 subagents to: $TARGET_DIR"
echo ""

# Create agents directory if it doesn't exist
if [ ! -d "$TARGET_DIR" ]; then
    echo "Creating directory: $TARGET_DIR"
    mkdir -p "$TARGET_DIR"
fi

# Copy subagent files
echo "[1/3] Installing accessibility-auditor..."
if cp "$SCRIPT_DIR/accessibility-auditor.md" "$TARGET_DIR/"; then
    echo "    ✓ accessibility-auditor.md installed"
else
    echo "    ✗ Failed to install accessibility-auditor.md"
fi

echo "[2/3] Installing widget-tester..."
if cp "$SCRIPT_DIR/widget-tester.md" "$TARGET_DIR/"; then
    echo "    ✓ widget-tester.md installed"
else
    echo "    ✗ Failed to install widget-tester.md"
fi

echo "[3/3] Installing branding-checker..."
if cp "$SCRIPT_DIR/branding-checker.md" "$TARGET_DIR/"; then
    echo "    ✓ branding-checker.md installed"
else
    echo "    ✗ Failed to install branding-checker.md"
fi

echo ""
echo "========================================"
echo "Installation Complete!"
echo "========================================"
echo ""
echo "NEXT STEPS:"
echo "1. Restart Claude Code (subagents load on startup)"
echo "2. Try natural language commands:"
echo "   - \"Audit modules/module-1/index.html for accessibility\""
echo "   - \"Test the revenue calculator widget\""
echo "   - \"Check Canvas branding for this file\""
echo ""
echo "Installed to: $TARGET_DIR"
echo ""
