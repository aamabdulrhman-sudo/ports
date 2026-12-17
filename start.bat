@echo off
chcp 65001 >nul
cd /d "%~dp0"
set PORT=4950
echo Starting Port Registry on http://127.0.0.1:%PORT% ...
start "" "http://127.0.0.1:%PORT%"
node server.js
pause
