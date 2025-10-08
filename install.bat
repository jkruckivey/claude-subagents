@echo off
echo ========================================
echo Claude Code Subagents Installer
echo ========================================
echo.

REM Get the directory where this script is located
set "SCRIPT_DIR=%~dp0"

REM Target directory
set "TARGET_DIR=%USERPROFILE%\.claude\agents"

echo Installing 3 subagents to: %TARGET_DIR%
echo.

REM Create agents directory if it doesn't exist
if not exist "%TARGET_DIR%" (
    echo Creating directory: %TARGET_DIR%
    mkdir "%TARGET_DIR%"
)

REM Copy subagent files
echo [1/3] Installing accessibility-auditor...
copy /Y "%SCRIPT_DIR%accessibility-auditor.md" "%TARGET_DIR%\" > nul
if %errorlevel% == 0 (
    echo     ✓ accessibility-auditor.md installed
) else (
    echo     ✗ Failed to install accessibility-auditor.md
)

echo [2/3] Installing widget-tester...
copy /Y "%SCRIPT_DIR%widget-tester.md" "%TARGET_DIR%\" > nul
if %errorlevel% == 0 (
    echo     ✓ widget-tester.md installed
) else (
    echo     ✗ Failed to install widget-tester.md
)

echo [3/3] Installing branding-checker...
copy /Y "%SCRIPT_DIR%branding-checker.md" "%TARGET_DIR%\" > nul
if %errorlevel% == 0 (
    echo     ✓ branding-checker.md installed
) else (
    echo     ✗ Failed to install branding-checker.md
)

echo.
echo ========================================
echo Installation Complete!
echo ========================================
echo.
echo NEXT STEPS:
echo 1. Restart Claude Code (subagents load on startup)
echo 2. Try natural language commands:
echo    - "Audit modules/module-1/index.html for accessibility"
echo    - "Test the revenue calculator widget"
echo    - "Check Canvas branding for this file"
echo.
echo Installed to: %TARGET_DIR%
echo.
pause
