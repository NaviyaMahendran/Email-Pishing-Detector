# AI Email Phishing Detector

**Team - 01**

## Team Members
- Harish

## Project Description

An advanced AI-powered email phishing detection system with a modern, polished frontend interface. This application analyzes email content to identify potential phishing attempts using sophisticated pattern recognition and security analysis.

## Features

- 🛡️ **Advanced Email Analysis**: Real-time detection of phishing patterns
- 🎨 **Modern UI**: Beautiful, responsive design with smooth animations
- 📊 **Detailed Results**: Confidence scores, risk assessment, and detailed indicators
- ⚡ **Fast Performance**: Built with React and Vite for optimal performance
- 🔍 **Comprehensive Detection**: Analyzes keywords, links, domains, and email structure

## Technology Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Language**: JavaScript (JSX)

## Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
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
