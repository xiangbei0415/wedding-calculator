@echo off
setlocal
cd /d "%~dp0"

set "EDGE_PATH=C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
set "PAGE_PATH=%cd%\index.html"

if exist "%EDGE_PATH%" (
  start "" "%EDGE_PATH%" "%PAGE_PATH%"
) else (
  start "" "%PAGE_PATH%"
)

echo Browser should open now.
pause
