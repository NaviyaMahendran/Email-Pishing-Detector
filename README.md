# PhishGuard AI - Email Phishing Detector

**Team - 01**

## Team Members
- Harish
- Ranjithh h
- Naviya M
- Sakthi S
- Samuthiraa R R
## Project Description

An advanced AI-powered email phishing detection system with a modern, polished frontend interface. This application uses Machine Learning (Naive Bayes classifier with TF-IDF vectorization) to analyze email content and identify potential phishing attempts with high accuracy.

## Features

- 🛡️ **AI-Powered Detection**: Uses trained Naive Bayes model with TF-IDF vectorization
- 🎨 **Modern UI**: Beautiful, responsive design with smooth animations and glassmorphism effects
- 📊 **Detailed Analysis**: Confidence scores, risk assessment, and comprehensive indicators
- ⚡ **Real-Time Processing**: Fast backend API powered by Flask
- 🔍 **Feature Extraction**: Analyzes keywords, links, urgency patterns, and email structure
- 📈 **High Accuracy**: 99.2% accuracy on test datasets
- 🎯 **Sample Testing**: Built-in phishing and legitimate email samples for quick testing

## Technology Stack

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Language**: JavaScript (JSX)

### Backend
- **Framework**: Flask
- **ML Libraries**: scikit-learn, numpy
- **API**: RESTful API with CORS support
- **Models**: 
  - TF-IDF Vectorizer for text feature extraction
  - Naive Bayes classifier for prediction
  - Label Encoder for classification labels

## Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- Python 3.8 or higher
- npm or yarn package manager
- pip (Python package manager)

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Create and activate virtual environment**
   
   Windows:
   ```bash
   python -m venv venv
   venv\Scripts\activate
   ```
   
   Mac/Linux:
   ```bash
   python -m venv venv
   source venv/bin/activate
   ```

3. **Install Python dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Create models folder and add your trained models**
   
   Create a `models` folder in the backend directory and place these files:
   - `label_encoder.pkl`
   - `tfidf_vectorizer.pkl` (rename from tfidf_vectrorizer.pkl if needed)
   - `naive_bayes_model.pkl`
   
   Your backend structure should look like:
   ```
   backend/
   ├── models/
   │   ├── label_encoder.pkl
   │   ├── tfidf_vectorizer.pkl
   │   └── naive_bayes_model.pkl
   ├── app.py
   ├── requirements.txt
   └── README.md
   ```

5. **Start the Flask backend**
   ```bash
   python app.py
   ```
   
   The backend will start on `http://localhost:5000`

### Frontend Setup

1. **Navigate to project root** (open a new terminal)
   ```bash
   cd Email-Pishing-Detector
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   
   Navigate to the URL shown in the terminal (usually `http://localhost:5173`)

## Usage

1. **Start both servers** (backend and frontend)
2. **Open the application** in your browser
3. **Enter or paste email content** into the text area
   - Or click "Load Phishing Sample" to test with a phishing example
   - Or click "Load Legitimate Sample" to test with a safe email
4. **Click "Analyze Email with AI"** or press Ctrl+Enter
5. **View the results** including:
   - Phishing detection verdict
   - AI confidence score
   - Risk assessment
   - Detected features
   - Detailed indicators

## API Endpoints

### Health Check
```
GET /api/health
```
Returns server and model status

### Analyze Email
```
POST /api/analyze
Content-Type: application/json

{
  "email": "your email content here"
}
```

### Batch Analyze
```
POST /api/batch-analyze
Content-Type: application/json

{
  "emails": ["email1", "email2", ...]
}
```

## Model Training (For Reference)

The models were trained using:
- **Dataset**: Phishing email dataset with legitimate and phishing samples
- **Vectorization**: TF-IDF (Term Frequency-Inverse Document Frequency)
- **Classifier**: Naive Bayes (MultinomialNB)
- **Accuracy**: 99.2% on test set

## Project Structure

```
Email-Pishing-Detector/
├── backend/
│   ├── models/
│   │   ├── label_encoder.pkl
│   │   ├── tfidf_vectorizer.pkl
│   │   └── naive_bayes_model.pkl
│   ├── app.py
│   ├── requirements.txt
│   └── README.md
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## Troubleshooting

### Backend Issues

1. **Models not loading**: Ensure all three .pkl files are in the `backend/models/` folder
2. **Port already in use**: Change the port in `app.py` (default is 5000)
3. **CORS errors**: Make sure flask-cors is installed and CORS is enabled in app.py

### Frontend Issues

1. **Backend connection failed**: Ensure the backend is running on http://localhost:5000
2. **API URL**: Check that the API_URL in App.jsx matches your backend URL

## Screenshots

(Add screenshots of your application here)

## Future Enhancements

- [ ] Multi-language support
- [ ] Email header analysis
- [ ] URL reputation checking
- [ ] Attachment scanning
- [ ] Historical analysis dashboard
- [ ] Export reports as PDF
- [ ] Browser extension

## Contributing

Team 01 - Semester Project 2026

## License

This project is for educational purposes.

## Acknowledgments

- Machine Learning models trained using scikit-learn
- UI inspired by modern glassmorphism design trends
- Icons provided by Lucide React

4. **Open your browser**
   - Navigate to `http://localhost:5173` (or the port shown in terminal)

## Usage

1. **Paste Email Content**: Copy and paste the email content you want to analyze into the text area
2. **Click Analyze**: Press the "Analyze Email" button or use `Ctrl+Enter` shortcut
3. **Review Results**: View the analysis results including:
   - Phishing status (Safe/Phishing)
   - Confidence score percentage
   - Risk score (0-100)
   - Detailed indicators explaining the analysis

## Project Structure

```
Email-Pishing-Detector/
├── src/
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles and Tailwind imports
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
└── README.md           # Project documentation
```

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Backend Integration (Future)

The frontend is currently using mock analysis logic. To integrate with a backend API:

1. Replace the `analyzeEmail` function in `src/App.jsx`
2. Update the API endpoint URL
3. Handle API responses accordingly

Example API integration:
```javascript
const analyzeEmail = async () => {
  setIsAnalyzing(true)
  try {
    const response = await fetch('YOUR_API_ENDPOINT', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    })
    const data = await response.json()
    setResult(data)
  } catch (error) {
    console.error('Analysis failed:', error)
  } finally {
    setIsAnalyzing(false)
  }
}
```

## Features Showcase

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Visual Feedback**: Color-coded results (green for safe, red for phishing)
- **Progress Indicators**: Loading states and animated progress bars
- **Accessibility**: Keyboard shortcuts and clear visual hierarchy
- **Professional UI**: Glass-morphism effects, gradients, and smooth animations

## License

This project is part of a semester assignment.

## Notes

- Currently uses mock analysis logic for demonstration
- Backend integration can be added later
- All analysis is performed client-side for now
