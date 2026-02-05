@echo off
echo ========================================
echo PhishGuard AI - Automated Setup
echo ========================================
echo.

echo [1/5] Checking Python installation...
python --version
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    echo Please install Python 3.8 or higher from https://www.python.org/
    pause
    exit /b 1
)

echo.
echo [2/5] Setting up backend...
cd backend
if not exist venv (
    echo Creating virtual environment...
    python -m venv venv
)

echo Activating virtual environment...
call venv\Scripts\activate

echo Installing backend dependencies...
pip install -r requirements.txt

echo.
echo [3/5] Checking for model files...
if not exist models (
    echo Creating models directory...
    mkdir models
)

if not exist "models\label_encoder.pkl" (
    echo WARNING: label_encoder.pkl not found in backend\models\
    echo Please copy your model files to backend\models\
)

if not exist "models\tfidf_vectorizer.pkl" (
    echo WARNING: tfidf_vectorizer.pkl not found in backend\models\
    echo Please copy your model files to backend\models\
)

if not exist "models\naive_bayes_model.pkl" (
    echo WARNING: naive_bayes_model.pkl not found in backend\models\
    echo Please copy your model files to backend\models\
)

echo.
echo [4/5] Setting up frontend...
cd ..

echo Checking Node.js installation...
node --version
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Installing frontend dependencies...
call npm install

echo.
echo [5/5] Setup complete!
echo.
echo ========================================
echo Next Steps:
echo ========================================
echo 1. Make sure your model files (.pkl) are in backend\models\
echo 2. Open TWO terminal windows:
echo.
echo    Terminal 1 - Start Backend:
echo    cd backend
echo    venv\Scripts\activate
echo    python app.py
echo.
echo    Terminal 2 - Start Frontend:
echo    npm run dev
echo.
echo 3. Open browser to http://localhost:5173
echo ========================================
echo.
pause
