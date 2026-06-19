@echo off
echo ===================================================
echo   Starting AutoElite Garage Development Server...
echo ===================================================
echo.

:: Add the portable Node.js to the path for this session only
set PATH=%~dp0.node\node-v22.11.0-win-x64;%PATH%

:: Run the Next.js dev server
call npm run dev

pause
