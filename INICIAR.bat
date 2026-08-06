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

where python >nul 2>nul
if %errorlevel%==0 (
    start "Fluent - servidor" /min cmd /c "python -m http.server 8123 --directory app"
    goto abrir
)

where py >nul 2>nul
if %errorlevel%==0 (
    start "Fluent - servidor" /min cmd /c "py -m http.server 8123 --directory app"
    goto abrir
)

where node >nul 2>nul
if %errorlevel%==0 (
    start "Fluent - servidor" /min cmd /c "node servidor.js"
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
echo   Pronto. A plataforma abriu no seu navegador.
echo   Endereco: http://localhost:8123
echo.
echo   Esta janela pode ser minimizada.
echo   Aperte qualquer tecla para ENCERRAR o servidor.
pause >nul
taskkill /FI "WINDOWTITLE eq Fluent - servidor*" /T /F >nul 2>nul
