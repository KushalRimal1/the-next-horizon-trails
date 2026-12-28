@echo off
title The Next Horizon - Development Server
echo =====================================================================
echo   Starting The Next Horizon - Trekking, Tours and Expeditions
echo =====================================================================
echo.
echo   - Website URL:    http://localhost:3000
echo   - Admin Panel:    http://localhost:3000/admin
echo   - Database:       SQLite (tnh.db)
echo   - Categories:     14 Active Categories Loaded
echo.
echo   Press Ctrl+C at any time to stop the server.
echo =====================================================================
echo.

set NODE_OPTIONS=--no-deprecation --max-old-space-size=8000
npm run dev
pause

