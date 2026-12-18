@echo off
title Pasala Rakesh Kumar Portfolio - Localhost Server
cd /d "%~dp0"

echo ======================================================================
echo    PASALA RAKESH KUMAR - PORTFOLIO LOCALHOST LAUNCHER
echo ======================================================================
echo.
echo  Starting local development server on http://localhost:5173 ...
echo  Your browser will open automatically.
echo.
echo  Press Ctrl+C in this terminal window anytime to stop the server.
echo ======================================================================
echo.

set "PATH=C:\Program Files\nodejs;%PATH%"

call npm.cmd run dev

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] Server failed to start.
    echo Please make sure Node.js is installed or run "npm install".
    pause
)
