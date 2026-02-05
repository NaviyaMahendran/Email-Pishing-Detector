from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pickle
import re
import os
from datetime import datetime

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend requests

# Load the trained models
print("=" * 60)
print("Attempting to load models...")
print("=" * 60)

# Check if models folder exists
models_dir = 'models'
if not os.path.exists(models_dir):
    print(f"❌ ERROR: {models_dir}/ folder not found!")
    print(f"Current directory: {os.getcwd()}")
    print("Creating models folder...")
    os.makedirs(models_dir)
else:
    print(f"✓ Found {models_dir}/ folder")
    print(f"  Files in {models_dir}/:")
    for file in os.listdir(models_dir):
        file_path = os.path.join(models_dir, file)
        file_size = os.path.getsize(file_path)
        print(f"    - {file} ({file_size} bytes)")

tfidf_vectorizer = None
model = None
label_encoder = None


def is_git_lfs_pointer(file_path):
    try:
        with open(file_path, "rb") as f:
            header = f.read(200)
        return b"version https://git-lfs.github.com/spec/v1" in header
    except Exception:
        return False


def load_model_file(file_path, label):
    if not os.path.exists(file_path):
        print(f"❌ {file_path} not found")
        return None

    if is_git_lfs_pointer(file_path):
        print(f"❌ {label} appears to be a Git LFS pointer, not the real model file.")
        print("   Please download the real .pkl file (git lfs pull or re-copy the file).")
        return None

    try:
        with open(file_path, "rb") as f:
            return joblib.load(f)
    except Exception as e:
        print(f"[WARN] Joblib failed for {label}: {e}")

    try:
        with open(file_path, "rb") as f:
            return pickle.load(f)
    except Exception as e:
        print(f"❌ Error loading {label}: {e}")
        return None

# Try loading models
tfidf_path = 'models/tfidf_vectorizer.pkl'
print(f"\nLoading {tfidf_path}...")
tfidf_vectorizer = load_model_file(tfidf_path, "TF-IDF Vectorizer")
if tfidf_vectorizer is not None:
    print("✓ TF-IDF Vectorizer loaded")

model_path = 'models/naive_bayes_model.pkl'
print(f"Loading {model_path}...")
model = load_model_file(model_path, "Naive Bayes Model")
if model is not None:
    print("✓ Naive Bayes Model loaded")

encoder_path = 'models/label_encoder.pkl'
print(f"Loading {encoder_path}...")
label_encoder = load_model_file(encoder_path, "Label Encoder")
if label_encoder is not None:
    print("✓ Label Encoder loaded")

print("=" * 60)
if all([tfidf_vectorizer, model, label_encoder]):
    print("✅ ALL MODELS LOADED SUCCESSFULLY!")
else:
    print("❌ SOME MODELS FAILED TO LOAD")
    print(f"   TF-IDF: {'✓' if tfidf_vectorizer else '✗'}")
    print(f"   Model:  {'✓' if model else '✗'}")
    print(f"   Encoder: {'✓' if label_encoder else '✗'}")
print("=" * 60)

def extract_features(email_text):
    """Extract additional features from email text"""
    features = {}
    
    # Count suspicious keywords
    suspicious_keywords = [
        'urgent', 'verify', 'suspended', 'expired', 'click here', 
        'limited time', 'act now', 'congratulations', 'winner',
        'free money', 'claim your prize', 'verify account', 'confirm identity',
        'security alert', 'unusual activity', 'account locked'
    ]
    features['suspicious_keyword_count'] = sum(
        1 for keyword in suspicious_keywords if keyword in email_text.lower()
    )
    
    # Check for suspicious URLs
    features['has_suspicious_links'] = bool(
        re.search(r'http://|bit\.ly|tinyurl|short\.link|goo\.gl', email_text, re.IGNORECASE)
    )
    
    # Check for excessive capital letters
    features['excessive_caps'] = len(re.findall(r'[A-Z]{4,}', email_text)) > 0
    
    # Check for urgency patterns
    urgency_patterns = ['immediately', 'urgent', 'asap', 'right now', 'act now']
    features['urgency_count'] = sum(
        1 for pattern in urgency_patterns if pattern in email_text.lower()
    )
    
    # Check for money-related keywords
    money_keywords = ['$', 'money', 'prize', 'reward', 'cash', 'payment', 'transfer']
    features['money_related'] = any(keyword in email_text.lower() for keyword in money_keywords)
    
    return features

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'models_loaded': all([tfidf_vectorizer, model, label_encoder])
    })

@app.route('/api/analyze', methods=['POST'])
def analyze_email():
    """Analyze email content for phishing"""
    try:
        # Get email content from request
        data = request.get_json()
        email_text = data.get('email', '')
        
        print(f"[DEBUG] Received email: {email_text[:50]}...")
        
        if not email_text.strip():
            return jsonify({'error': 'Email content is required'}), 400
        
        # Check if models are loaded
        if not all([tfidf_vectorizer, model, label_encoder]):
            error_msg = 'Models not loaded properly'
            print(f"[ERROR] {error_msg}")
            return jsonify({'error': error_msg}), 500
        
        print("[DEBUG] Models loaded, transforming email...")
        
        # Transform email text using TF-IDF vectorizer
        email_tfidf = tfidf_vectorizer.transform([email_text])
        
        print("[DEBUG] Email transformed, making prediction...")
        
        # Make prediction
        prediction = model.predict(email_tfidf)[0]
        prediction_proba = model.predict_proba(email_tfidf)[0]
        
        print(f"[DEBUG] Prediction: {prediction}, Probabilities: {prediction_proba}")
        
        # Decode label
        predicted_label = label_encoder.inverse_transform([prediction])[0]
        
        print(f"[DEBUG] Predicted label: {predicted_label}")
        
        # Determine if it's phishing (adjust based on your label encoding)
        is_phishing = predicted_label.lower() in ['phishing', 'spam', '1', 'malicious']
        
        # Get confidence score (probability of the predicted class)
        confidence = float(max(prediction_proba)) * 100
        
        # Extract additional features for indicators
        features = extract_features(email_text)
        
        # Build indicators list
        indicators = []
        
        if features['suspicious_keyword_count'] > 0:
            indicators.append(f"Contains {features['suspicious_keyword_count']} suspicious keyword(s)")
        
        if features['has_suspicious_links']:
            indicators.append("Suspicious URLs or shortened links detected")
        
        if features['excessive_caps']:
            indicators.append("Excessive use of capital letters")
        
        if features['urgency_count'] > 0:
            indicators.append(f"Contains {features['urgency_count']} urgency indicator(s)")
        
        if features['money_related']:
            indicators.append("Money-related keywords detected")
        
        # If no specific indicators but model predicts phishing
        if len(indicators) == 0 and is_phishing:
            indicators.append("AI model detected suspicious patterns in content")
        
        # If safe and no indicators
        if len(indicators) == 0 and not is_phishing:
            indicators.append("No obvious red flags detected")
            indicators.append("Sender verification recommended")
        
        # Calculate risk score based on confidence and features
        risk_score = min(100, int(
            confidence if is_phishing else (100 - confidence)
        ))
        
        # Prepare response
        response = {
            'isPhishing': bool(is_phishing),
            'confidence': round(confidence, 2),
            'riskScore': risk_score,
            'predictedLabel': str(predicted_label),
            'indicators': indicators,
            'timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
            'features': {
                'suspicious_keywords': features['suspicious_keyword_count'],
                'has_suspicious_links': features['has_suspicious_links'],
                'urgency_indicators': features['urgency_count']
            }
        }
        
        print(f"[SUCCESS] Analysis complete: {is_phishing}")
        return jsonify(response)
    
    except Exception as e:
        error_msg = str(e)
        print(f"[ERROR] Analysis failed: {error_msg}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': f'Analysis failed: {error_msg}'}), 500

@app.route('/api/batch-analyze', methods=['POST'])
def batch_analyze():
    """Analyze multiple emails at once"""
    try:
        data = request.get_json()
        emails = data.get('emails', [])
        
        if not emails:
            return jsonify({'error': 'No emails provided'}), 400
        
        results = []
        for email_text in emails:
            # Transform and predict
            email_tfidf = tfidf_vectorizer.transform([email_text])
            prediction = model.predict(email_tfidf)[0]
            prediction_proba = model.predict_proba(email_tfidf)[0]
            
            predicted_label = label_encoder.inverse_transform([prediction])[0]
            is_phishing = predicted_label.lower() in ['phishing', 'spam', '1', 'malicious']
            confidence = float(max(prediction_proba)) * 100
            
            results.append({
                'email': email_text[:100] + '...' if len(email_text) > 100 else email_text,
                'isPhishing': bool(is_phishing),
                'confidence': round(confidence, 2)
            })
        
        return jsonify({'results': results})
    
    except Exception as e:
        return jsonify({'error': f'Batch analysis failed: {str(e)}'}), 500

if __name__ == '__main__':
    print("=" * 50)
    print("Email Phishing Detector Backend")
    print("=" * 50)
    print("Starting Flask server on http://localhost:5000")
    print("Make sure your model files are in the 'models' folder")
    print("=" * 50)
    app.run(debug=True, port=5000)
