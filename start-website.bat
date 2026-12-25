@echo off
title Christmas 2026 - Magical Winter Wonderland
echo Starting fast local server...
node server.js
if %errorlevel% neq 0 (
    python server.py
)
pause
