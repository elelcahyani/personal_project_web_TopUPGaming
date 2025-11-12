@echo off
echo ========================================
echo   TopUpGaming - Database Setup
echo ========================================
echo.

REM Cek apakah MySQL berjalan
echo [1/3] Checking MySQL service...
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
echo [2/3] Database configuration:
echo - Host: localhost
echo - User: root
echo - Database: topupgaming
echo.

REM Cari MySQL binary
set MYSQL_PATH=C:\wamp64\bin\mysql\mysql8.0.31\bin\mysql.exe
if not exist "%MYSQL_PATH%" (
    echo Looking for MySQL...
    for /d %%i in (C:\wamp64\bin\mysql\mysql*) do (
        if exist "%%i\bin\mysql.exe" (
            set MYSQL_PATH=%%i\bin\mysql.exe
            goto :found
        )
    )
    echo ✗ MySQL not found!
    echo Please check your WAMP installation.
    pause
    exit /b 1
)

:found
echo ✓ MySQL found: %MYSQL_PATH%
echo.

echo [3/3] Importing database...
echo Please enter MySQL password (press Enter if no password):
"%MYSQL_PATH%" -u root -p < database\schema.sql

if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo   ✓ Database setup completed!
    echo ========================================
    echo.
    echo Database 'topupgaming' has been created with:
    echo - 7 tables
    echo - Sample data (3 users, 4 games, 3 reviews)
    echo.
    echo Sample login:
    echo - Username: GamerPro123
    echo - Password: password123
    echo.
    echo Next steps:
    echo 1. npm run server     (start backend)
    echo 2. npm run dev        (start frontend)
    echo.
) else (
    echo.
    echo ✗ Database setup failed!
    echo Please check:
    echo - MySQL password is correct
    echo - WAMP server is running
    echo - File database\schema.sql exists
    echo.
)

pause
