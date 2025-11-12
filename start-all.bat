@echo off
echo ========================================
echo   TopUpGaming - Start All Services
echo ========================================
echo.

REM Check if WAMP is running
echo [1/3] Checking WAMP/MySQL...
sc query wampmysqld64 | find "RUNNING" >nul
if %errorlevel% equ 0 (
    echo ✓ MySQL is running
) else (
    echo ✗ MySQL is not running!
    echo Please start WAMP server first.
    pause
    exit /b 1
)

echo.
echo [2/3] Starting Backend Server...
echo Backend will run on: http://localhost:3000
start "TopUpGaming Backend" cmd /k "npm run server"
timeout /t 3 >nul

echo.
echo [3/3] Starting Frontend...
echo Frontend will run on: http://localhost:5174
start "TopUpGaming Frontend" cmd /k "npm run dev"

echo.
echo ========================================
echo   ✓ All services started!
echo ========================================
echo.
echo Backend:  http://localhost:3000/api/health
echo Frontend: http://localhost:5174
echo.
echo Press any key to close this window...
pause >nul
