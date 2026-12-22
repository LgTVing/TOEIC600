@echo off
cd /d "%~dp0"
start "" http://localhost:5600
node server.js
