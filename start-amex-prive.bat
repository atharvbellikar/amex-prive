@echo off
cd /d "%~dp0"
start "AMEX PRIVE Dev Server" cmd /k "npm run dev"
timeout /t 4 /nobreak >nul
start "" "http://localhost:3000"
exit
