@echo off
title NPHopper
cd /d "%~dp0"
if not exist "tools\serve.ps1" (
  echo.
  echo   Please unzip the whole NPHopper folder first:
  echo   right-click the downloaded file, choose Extract All, then open this file from the new folder.
  echo.
  pause
  exit /b 1
)
powershell -NoProfile -ExecutionPolicy Bypass -File "tools\serve.ps1"
if errorlevel 1 pause
