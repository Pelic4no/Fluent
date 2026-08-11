@echo off
chcp 65001 >nul
title Fluent - Plataforma de Ingles A1-C1
cd /d "%~dp0"

echo.
echo   ================================================
echo    FLUENT - Plataforma de Ingles A1 - C1
echo   ================================================
echo.
echo   Iniciando servidor local...
echo   NAO FECHE esta janela enquanto estiver estudando.
echo   Para encerrar: feche esta janela ou aperte Ctrl+C.
echo.

REM Node primeiro: e o unico dos tres que serve /api/progress (o backup
REM automatico em progress.json) e que imprime o endereco da rede local.
where node >nul 2>nul
if %errorlevel%==0 (
    start "Fluent - servidor" /min cmd /c "node servidor.js"
    goto abrir
)

where python >nul 2>nul
if %errorlevel%==0 (
    start "Fluent - servidor" /min cmd /c "python -m http.server 8123 --bind 0.0.0.0 --directory app"
    goto abrir
)

where py >nul 2>nul
if %errorlevel%==0 (
    start "Fluent - servidor" /min cmd /c "py -m http.server 8123 --bind 0.0.0.0 --directory app"
    goto abrir
)

echo   Python e Node nao encontrados.
echo   Abrindo direto pelo arquivo (modo alternativo)...
echo.
start "" "app\index.html"
timeout /t 3 /nobreak >nul
goto :eof

:abrir
timeout /t 2 /nobreak >nul
start "" http://localhost:8123

REM Descobre o IP desta maquina na rede, para estudar pelo celular.
set "LANIP="
for /f "usebackq delims=" %%i in (`powershell -NoProfile -Command "$a=Get-NetIPAddress -AddressFamily IPv4 ^| Where-Object { -not $_.IPAddress.StartsWith('127.') -and -not $_.IPAddress.StartsWith('169.254.') }; ($a ^| Sort-Object @{e={$_.InterfaceAlias -notmatch 'Wi-Fi'}} ^| Select-Object -First 1).IPAddress" 2^>nul`) do set "LANIP=%%i"

echo   Pronto. A plataforma abriu no seu navegador.
echo.
echo   Neste computador:  http://localhost:8123
if defined LANIP (
    echo.
    echo   NO CELULAR ^(mesma rede Wi-Fi^):
    echo      http://%LANIP%:8123
    echo.
    echo   Se o celular nao abrir, e o Firewall do Windows bloqueando.
    echo   Abra o PowerShell COMO ADMINISTRADOR e rode UMA vez:
    echo.
    echo      New-NetFirewallRule -DisplayName "Fluent 8123" -Direction Inbound -Protocol TCP -LocalPort 8123 -Action Allow
    echo.
) else (
    echo   ^(Nao detectei rede local — so da para usar neste computador.^)
)
echo.
echo   Esta janela pode ser minimizada.
echo   Aperte qualquer tecla para ENCERRAR o servidor.
pause >nul
taskkill /FI "WINDOWTITLE eq Fluent - servidor*" /T /F >nul 2>nul
