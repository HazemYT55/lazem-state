@echo off
chcp 65001 >nul
title Lazem State - demo
cd /d "%~dp0"
start "" "%~dp0index.html"
