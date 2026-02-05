# Quick Setup Guide

## 🚀 Quick Start

Follow these steps to get PhishGuard AI running:

### Step 1: Setup Backend

1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   ```

3. Activate the virtual environment:
   - **Windows**: `venv\Scripts\activate`
   - **Mac/Linux**: `source venv/bin/activate`

4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

5. **IMPORTANT**: Create a `models` folder inside the backend directory:
   ```bash
   mkdir models
   ```

6. Copy your trained model files into `backend/models/`:
   - `label_encoder.pkl`
   - `tfidf_vectorizer.pkl` (rename from `tfidf_vectrorizer.pkl` if needed)
   - `naive_bayes_model.pkl`

7. Start the backend server:
   ```bash
   python app.py
   ```
   
   You should see: "Starting Flask server on http://localhost:5000"

### Step 2: Setup Frontend

1. Open a **NEW terminal** (keep the backend terminal running!)

2. Navigate to the project root:
   ```bash
   cd Email-Pishing-Detector
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser to the URL shown (usually http://localhost:5173)

### Step 3: Test the Application

1. Click "Load Phishing Sample" to load a test phishing email
2. Click "Analyze Email with AI"
3. View the detailed results!

## 🔧 Troubleshooting

### Backend won't start?
- Make sure Python 3.8+ is installed: `python --version`
- Make sure virtual environment is activated (you should see `(venv)` in your terminal)
- Check that all model files are in `backend/models/`

### Frontend can't connect to backend?
- Make sure backend is running (check http://localhost:5000/api/health in your browser)
- Check that port 5000 is not being used by another application
- Verify the API_URL in `src/App.jsx` is set to `http://localhost:5000/api`

### Models not loading?
- Double check the filenames match exactly:
  - `label_encoder.pkl`
  - `tfidf_vectorizer.pkl` (NOT tfidf_vectrorizer.pkl)
  - `naive_bayes_model.pkl`
- Ensure files are in `backend/models/` folder, not `backend/` directly

## 📦 File Checklist

Before running, make sure you have:

```
✅ backend/
   ✅ models/
      ✅ label_encoder.pkl
      ✅ tfidf_vectorizer.pkl
      ✅ naive_bayes_model.pkl
   ✅ app.py
   ✅ requirements.txt
   ✅ venv/ (created after setup)

✅ src/
   ✅ App.jsx
   ✅ main.jsx
   ✅ index.css

✅ package.json
✅ node_modules/ (created after npm install)
```

## 🎉 Success!

If everything is working:
1. Backend terminal shows "Starting Flask server..."
2. Frontend terminal shows "Local: http://localhost:5173"
3. Browser displays the PhishGuard AI interface
4. You can analyze emails and see results

Enjoy using PhishGuard AI! 🛡️
