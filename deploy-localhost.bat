@echo off
title Pasala Rakesh Kumar Portfolio - Production Localhost Deployment
cd /d "%~dp0"

echo ======================================================================
echo    PASALA RAKESH KUMAR - PRODUCTION LOCALHOST DEPLOYMENT
echo ======================================================================
echo.
echo  Step 1: Compiling production bundle (Vite + TypeScript + Tailwind)...
echo.

set "PATH=C:\Program Files\nodejs;%PATH%"

call npm.cmd run build

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] Production build failed. Please check errors above.
    pause
    exit /b %ERRORLEVEL%
)

echo.
echo ======================================================================
echo  Step 2: Launching production server on http://localhost:4173 ...
echo  Your browser will open automatically.
echo  Press Ctrl+C anytime to stop.
echo ======================================================================
echo.

call npm.cmd run preview

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] Preview server failed to start.
    pause
)
