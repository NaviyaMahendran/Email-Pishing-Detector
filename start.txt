@echo off

REM ---- Start Frontend in a new terminal (root folder) ----
start cmd /k "npm run dev"

REM ---- Run Backend in THIS terminal ----
cd backend
call venv\Scripts\activate
python app.py

pause
