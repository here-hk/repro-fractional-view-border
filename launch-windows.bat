@echo off
rem Starts a static server on :8081 for this folder and launches the app through the RVM.
rem Run from this folder: launch-windows.bat
taskkill /f /im openfin.exe >nul 2>&1
taskkill /f /im OpenFinRVM.exe >nul 2>&1
taskkill /f /im node.exe >nul 2>&1
ping -n 3 127.0.0.1 >nul
start "srv" /min node "%~dp0serve.cjs" "%~dp0." 8081
ping -n 4 127.0.0.1 >nul
start "" "%LOCALAPPDATA%\OpenFin\OpenFinRVM.exe" --config=http://localhost:8081/app.fin.json
