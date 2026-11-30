@echo off
chcp 65001 > nul
title Serveur TP Salle Informatique
cd /d "%~dp0\tp"

echo ========================================================================
echo         DÉMARRAGE DU SERVEUR DE TP POUR LA SALLE INFORMATIQUE
echo ========================================================================
echo.

for /f "delims=" %%i in ('python -c "import socket; s=socket.socket(socket.AF_INET, socket.SOCK_DGRAM); s.connect(('8.8.8.8', 80)) if True else None; print(s.getsockname()[0]); s.close()" 2^>nul') do set LOCAL_IP=%%i

if "%LOCAL_IP%"=="" (
  for /f "delims=" %%i in ('python -c "import socket; print(socket.gethostbyname(socket.gethostname()))" 2^>nul') do set LOCAL_IP=%%i
)

echo    [OK] Le serveur local est ACTIF !
echo.
echo    --------------------------------------------------------------------
echo    ECRIVEZ CETTE ADRESSE AU TABLEAU POUR VOS ÉLÈVES :
echo.
echo         👉   http://%LOCAL_IP%:8000
echo.
echo    (Sur les postes élèves, ils ouvrent Edge/Chrome et tapent cette URL)
echo    --------------------------------------------------------------------
echo.
echo    Le portail donne accès immédiat aux 4 activités :
echo      1. Challenge Noms des Périphériques (Reconnaissance visuelle)
echo      2. Challenge Schéma Fonctionnel (Drag ^& Drop interactif)
echo      3. Simulateur Câblage ^& Connecteurs PC (Style Packet Tracer)
echo      4. Challenge Câbles ^& Ports PC (Mode Podium 3D sans spoiler)
echo.
echo    Pour arrêter le serveur : Fermez simplement cette fenêtre (ou Ctrl + C)
echo ========================================================================
echo.

python -m http.server 8000
pause
