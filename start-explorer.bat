@echo off
chcp 65001 >nul
cd /d "%~dp0"
where python >nul 2>&1
if errorlevel 1 (
    echo Python ne nayden. Otkryvayu index.html napryamuyu...
    start "" "%~dp0index.html"
    exit /b 0
)
echo Zapusk Google AI Ecosystem Explorer na http://127.0.0.1:4173/ ...
echo Ne zakryvayte eto okno, poka rabotaete s saytom.
start "" "http://127.0.0.1:4173/"
python -m http.server 4173 --bind 127.0.0.1
