@echo off
title Attendance System - Backend
color 0b
echo =========================================
echo    Attendance System - Backend Server
echo =========================================
echo.
echo [1/2] Checking dependencies...
if not exist node_modules (
    echo [!] node_modules not found. Installing...
    call npm install
)

echo [2/2] Starting the server...
echo.
node server.js
pause
