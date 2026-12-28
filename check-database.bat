@echo off
title The Next Horizon - Database Verification
echo =====================================================================
echo   Checking Database Categories and Packages
echo =====================================================================
echo.
node src/scripts/check-categories.mjs
echo.
pause

