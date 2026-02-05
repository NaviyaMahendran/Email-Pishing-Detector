# Backend Setup Instructions

## Prerequisites
- Python 3.8 or higher
- pip (Python package manager)

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment (recommended):
```bash
python -m venv venv
```

3. Activate the virtual environment:
- Windows:
```bash
venv\Scripts\activate
```
- Mac/Linux:
```bash
source venv/bin/activate
```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

## Model Files Setup

Create a `models` folder in the backend directory and place your trained model files:
```
backend/
├── models/
│   ├── label_encoder.pkl
│   ├── tfidf_vectorizer.pkl  (Note: rename from tfidf_vectrorizer.pkl)
│   └── naive_bayes_model.pkl
├── app.py
└── requirements.txt
```

## Running the Backend

1. Make sure you're in the backend directory with the virtual environment activated
2. Run the Flask server:
```bash
python app.py
```

The backend will start on `http://localhost:5000`

## API Endpoints

### Health Check
- **GET** `/api/health`
- Returns server status and model loading status

### Analyze Email
- **POST** `/api/analyze`
- Body: `{ "email": "your email content here" }`
- Returns phishing analysis results

### Batch Analyze
- **POST** `/api/batch-analyze`
- Body: `{ "emails": ["email1", "email2", ...] }`
- Returns analysis for multiple emails

## Testing the API

You can test the API using curl:
```bash
curl -X POST http://localhost:5000/api/analyze \
  -H "Content-Type: application/json" \
  -d "{\"email\": \"URGENT: Verify your account now! Click here: http://suspicious-link.com\"}"
```

Or using Python:
```python
import requests

response = requests.post(
    'http://localhost:5000/api/analyze',
    json={'email': 'Your email content here'}
)
print(response.json())
```
