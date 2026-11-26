@echo off
rem DoDA-docs asset: Start-DoDADocs.cmd - starts the local docs server and opens an app-mode window.
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0Start-DoDADocsServer.ps1" -OpenApp