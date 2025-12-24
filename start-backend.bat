@echo off
echo Stopping existing backend if running...
taskkill /F /IM java.exe /T 2>nul

echo Building and starting backend...
cd HouDuan
call mvnw.cmd clean spring-boot:run
if %errorlevel% neq 0 (
    echo Maven Wrapper not found or failed. Trying to use mvn...
    mvn clean spring-boot:run
)