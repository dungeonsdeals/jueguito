@echo off
chcp 65001 >nul
title Dungeon Deals - Expo Go
set "PATH=%LOCALAPPDATA%\Programs\nodejs;%PATH%"
cd /d "%~dp0"

echo.
echo  ============================================
echo   DUNGEON DEALS - Servidor para Expo Go
echo  ============================================
echo.
echo  Escanea el codigo QR que aparecera abajo con Expo Go.
echo  Manten esta ventana abierta mientras pruebas la app.
echo.

call npx.cmd expo start --tunnel ngrok
if errorlevel 1 (
  echo.
  echo  No se pudo iniciar el tunel. Comprueba tu conexion a internet
  echo  y que @expo/ngrok este instalado: npm install -g @expo/ngrok@^4.1.0
)
echo.
pause
