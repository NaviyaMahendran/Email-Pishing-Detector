import requests
import json

# Test the backend API
API_URL = 'http://localhost:5000/api'

print("=" * 60)
print("PhishGuard AI - Backend API Test")
print("=" * 60)

# Test 1: Health Check
print("\n[Test 1] Health Check...")
try:
    response = requests.get(f'{API_URL}/health')
    print(f"Status Code: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
except Exception as e:
    print(f"❌ Error: {e}")
    print("Make sure the backend is running on http://localhost:5000")
    exit(1)

# Test 2: Analyze Phishing Email
print("\n[Test 2] Analyzing Phishing Email...")
phishing_email = """
URGENT: Account Security Alert!

Dear Valued Customer,

We have detected unusual activity on your account. Your account will be SUSPENDED 
within 24 hours unless you verify your identity immediately.

CLICK HERE to verify: http://secure-verify-account.tk/login

This is a final warning. Act now to avoid permanent account closure.

Best regards,
Security Team
"""

try:
    response = requests.post(
        f'{API_URL}/analyze',
        json={'email': phishing_email},
        headers={'Content-Type': 'application/json'}
    )
    result = response.json()
    print(f"Status Code: {response.status_code}")
    print(f"\nResults:")
    print(f"  Is Phishing: {result.get('isPhishing')}")
    print(f"  Confidence: {result.get('confidence')}%")
    print(f"  Risk Score: {result.get('riskScore')}/100")
    print(f"  Predicted Label: {result.get('predictedLabel')}")
    print(f"  Indicators:")
    for indicator in result.get('indicators', []):
        print(f"    - {indicator}")
except Exception as e:
    print(f"❌ Error: {e}")

# Test 3: Analyze Legitimate Email
print("\n[Test 3] Analyzing Legitimate Email...")
legit_email = """
Hi there,

Thank you for subscribing to our newsletter! We're excited to have you as part 
of our community.

Here's what you can expect:
- Weekly tips and insights
- Exclusive offers for subscribers
- Updates on new features

If you have any questions, feel free to reply to this email.

Best regards,
The Team
"""

try:
    response = requests.post(
        f'{API_URL}/analyze',
        json={'email': legit_email},
        headers={'Content-Type': 'application/json'}
    )
    result = response.json()
    print(f"Status Code: {response.status_code}")
    print(f"\nResults:")
    print(f"  Is Phishing: {result.get('isPhishing')}")
    print(f"  Confidence: {result.get('confidence')}%")
    print(f"  Risk Score: {result.get('riskScore')}/100")
    print(f"  Predicted Label: {result.get('predictedLabel')}")
    print(f"  Indicators:")
    for indicator in result.get('indicators', []):
        print(f"    - {indicator}")
except Exception as e:
    print(f"❌ Error: {e}")

# Test 4: Batch Analysis
print("\n[Test 4] Batch Analysis...")
emails = [
    "URGENT! Verify your account now or lose access!",
    "Hi, just checking in to see how you're doing.",
    "Congratulations! You won $1,000,000! Click here to claim."
]

try:
    response = requests.post(
        f'{API_URL}/batch-analyze',
        json={'emails': emails},
        headers={'Content-Type': 'application/json'}
    )
    results = response.json().get('results', [])
    print(f"Status Code: {response.status_code}")
    print(f"\nResults:")
    for i, result in enumerate(results, 1):
        print(f"  Email {i}:")
        print(f"    Preview: {result.get('email')}")
        print(f"    Is Phishing: {result.get('isPhishing')}")
        print(f"    Confidence: {result.get('confidence')}%")
except Exception as e:
    print(f"❌ Error: {e}")

print("\n" + "=" * 60)
print("✅ All tests completed!")
print("=" * 60)
