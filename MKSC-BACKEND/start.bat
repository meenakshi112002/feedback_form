@echo off
echo ==============================
echo Starting Feedback System
echo ==============================

REM Start MongoDB in a new window
start "" "%~dp0mongodb\bin\mongod.exe" --dbpath "%~dp0data\db" --port 27017
echo Waiting for MongoDB to start...
timeout /t 10 > nul

REM Start Spring Boot in this window (so you can see errors)
start "" "%~dp0jre\bin\java.exe" -jar "%~dp0target\FeedbackBackend-0.0.1-SNAPSHOT.jar"

if %errorlevel% neq 0 (
    echo Error starting backend. Check logs above.
    pause
    exit /b %errorlevel%
)

REM Open Browser after backend starts
start "" http://localhost:8090

echo ==============================
echo System Started Successfully
echo ==============================
pause
