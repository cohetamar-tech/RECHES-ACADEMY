@echo off
chcp 65001 > nul
echo.
echo  =========================================
echo   אקדמיית הרכש הדיגיטלית - הפעלה
echo  =========================================
echo.

:: Check .env exists
if not exist "backend\.env" (
    echo  שגיאה: קובץ .env לא נמצא!
    echo  העתק את backend\.env.example ל-backend\.env
    echo  והוסף את מפתח ה-API שלך: ANTHROPIC_API_KEY=sk-ant-...
    echo.
    pause
    exit /b 1
)

echo  מפעיל את ה-Backend בחלון נפרד...
start "Backend - אקדמיית הרכש" cmd /k "cd backend && uvicorn main:app --reload --port 8000"

timeout /t 3 /nobreak > nul

echo  מפעיל את ה-Frontend בחלון נפרד...
start "Frontend - אקדמיית הרכש" cmd /k "cd frontend && npm run dev"

timeout /t 5 /nobreak > nul

echo.
echo  =========================================
echo   האפליקציה רצה!
echo  =========================================
echo.
echo   Frontend: http://localhost:3000
echo   Backend:  http://localhost:8000
echo   API Docs: http://localhost:8000/docs
echo.
echo  לחץ על כל מקש לסגור חלון זה...
pause > nul
