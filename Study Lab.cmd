@echo off
cd /d "%~dp0"
start "Study Lab" /min node lab\server.mjs
timeout /t 2 /nobreak >nul
start "" http://127.0.0.1:8787/
