import { useState } from 'react'
import { ShieldCheck, ShieldAlert, Loader2, Mail, AlertTriangle, CheckCircle, XCircle, Info } from 'lucide-react'

function App() {
  const [email, setEmail] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState(null)

  // Mock analysis function - will be replaced with backend API call
  const analyzeEmail = async () => {
    if (!email.trim()) {
      alert('Please enter an email to analyze')
      return
    }

    setIsAnalyzing(true)
    setResult(null)

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Mock analysis logic - replace with actual API call
    const emailText = email.toLowerCase()
    const suspiciousKeywords = [
      'urgent', 'verify', 'suspended', 'expired', 'click here', 
      'limited time', 'act now', 'congratulations', 'winner',
      'free money', 'claim your prize', 'verify account'
    ]
    const suspiciousDomains = ['gmail-security', 'verify-account', 'secure-update']
    const hasSuspiciousLinks = email.includes('http://') || email.match(/bit\.ly|tinyurl|short\.link/i)
    const hasAttachments = email.includes('attachment') || email.includes('download')
    
    const suspiciousCount = suspiciousKeywords.filter(keyword => emailText.includes(keyword)).length
    const hasSuspiciousDomain = suspiciousDomains.some(domain => emailText.includes(domain))
    
    const riskScore = Math.min(100, 
      (suspiciousCount * 15) + 
      (hasSuspiciousLinks ? 25 : 0) + 
      (hasSuspiciousDomain ? 30 : 0) + 
      (hasAttachments ? 20 : 0)
    )

    const isPhishing = riskScore >= 50
    const confidence = Math.max(60, Math.min(99, riskScore + Math.random() * 10))

    const indicators = []
    if (suspiciousCount > 0) indicators.push(`${suspiciousCount} suspicious keyword(s) detected`)
    if (hasSuspiciousLinks) indicators.push('Suspicious shortened URLs found')
    if (hasSuspiciousDomain) indicators.push('Suspicious sender domain detected')
    if (hasAttachments) indicators.push('Unexpected attachments mentioned')
    if (email.match(/[A-Z]{3,}/)) indicators.push('Excessive use of capital letters')
    if (!email.includes('@') || !email.includes('.')) indicators.push('Invalid email format')

    setResult({
      isPhishing,
      confidence: Math.round(confidence),
      riskScore: Math.round(riskScore),
      indicators: indicators.length > 0 ? indicators : ['No obvious red flags detected'],
      timestamp: new Date().toLocaleString()
    })

    setIsAnalyzing(false)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      analyzeEmail()
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-4xl space-y-6 animate-fade-in">
        {/* Header */}
        <div className="text-center space-y-4 animate-slide-up">
          <div className="flex items-center justify-center gap-3">
            <ShieldCheck className="w-12 h-12 text-purple-400" />
            <h1 className="text-4xl md:text-5xl font-bold text-gradient">
              AI Email Phishing Detector
            </h1>
          </div>
          <p className="text-gray-300 text-lg">
            Advanced AI-powered email security analysis
          </p>
        </div>

        {/* Main Card */}
        <div className="glass-effect rounded-2xl p-6 md:p-8 shadow-2xl animate-slide-up">
          {/* Email Input Section */}
          <div className="space-y-4 mb-6">
            <label className="flex items-center gap-2 text-white font-semibold text-lg">
              <Mail className="w-5 h-5 text-purple-400" />
              Email Content
            </label>
            <textarea
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Paste the email content here to analyze for phishing attempts..."
              className="w-full h-48 md:h-64 bg-white/5 border border-white/20 rounded-xl p-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none transition-all"
            />
            <div className="flex items-center justify-between text-sm text-gray-400">
              <span>Press Ctrl+Enter to analyze</span>
              <span>{email.length} characters</span>
            </div>
          </div>

          {/* Analyze Button */}
          <button
            onClick={analyzeEmail}
            disabled={isAnalyzing || !email.trim()}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-600 disabled:to-gray-600 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-xl shadow-lg transform transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing Email...
              </>
            ) : (
              <>
                <ShieldCheck className="w-5 h-5" />
                Analyze Email
              </>
            )}
          </button>

          {/* Results Section */}
          {result && (
            <div className="mt-8 space-y-4 animate-fade-in">
              <div className="h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent"></div>
              
              {/* Result Card */}
              <div className={`glass-effect rounded-xl p-6 border-2 ${
                result.isPhishing 
                  ? 'border-red-500/50 bg-red-500/10' 
                  : 'border-green-500/50 bg-green-500/10'
              }`}>
                <div className="flex items-start gap-4">
                  {result.isPhishing ? (
                    <ShieldAlert className="w-12 h-12 text-red-400 flex-shrink-0" />
                  ) : (
                    <ShieldCheck className="w-12 h-12 text-green-400 flex-shrink-0" />
                  )}
                  <div className="flex-1">
                    <h2 className={`text-2xl font-bold mb-2 ${
                      result.isPhishing ? 'text-red-400' : 'text-green-400'
                    }`}>
                      {result.isPhishing ? '⚠️ Phishing Detected' : '✅ Email Appears Safe'}
                    </h2>
                    <p className="text-gray-300 mb-4">
                      {result.isPhishing 
                        ? 'This email shows characteristics of a phishing attempt. Exercise caution and do not click any links or provide personal information.'
                        : 'This email appears to be legitimate. However, always verify sender identity and be cautious with unexpected requests.'}
                    </p>
                    
                    {/* Confidence Score */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-300 font-semibold">Confidence Score</span>
                        <span className={`font-bold text-lg ${
                          result.isPhishing ? 'text-red-400' : 'text-green-400'
                        }`}>
                          {result.confidence}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                        <div
                          className={`h-full transition-all duration-1000 ${
                            result.isPhishing 
                              ? 'bg-gradient-to-r from-red-500 to-red-600' 
                              : 'bg-gradient-to-r from-green-500 to-green-600'
                          }`}
                          style={{ width: `${result.confidence}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Risk Score */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-300 font-semibold">Risk Score</span>
                        <span className={`font-bold ${
                          result.riskScore >= 70 ? 'text-red-400' : 
                          result.riskScore >= 40 ? 'text-yellow-400' : 
                          'text-green-400'
                        }`}>
                          {result.riskScore}/100
                        </span>
                      </div>
                    </div>

                    {/* Indicators */}
                    <div className="mt-6">
                      <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                        <Info className="w-5 h-5 text-purple-400" />
                        Analysis Indicators
                      </h3>
                      <div className="space-y-2">
                        {result.indicators.map((indicator, index) => (
                          <div
                            key={index}
                            className="flex items-start gap-2 p-3 bg-white/5 rounded-lg"
                          >
                            {result.isPhishing ? (
                              <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                            ) : (
                              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                            )}
                            <span className="text-gray-300 text-sm">{indicator}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Timestamp */}
                    <div className="mt-4 pt-4 border-t border-white/10">
                      <p className="text-gray-400 text-xs">
                        Analyzed at: {result.timestamp}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Info Section */}
          {!result && !isAnalyzing && (
            <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-gray-300">
                  <p className="font-semibold text-blue-400 mb-1">How it works:</p>
                  <p>Our AI analyzes email content for suspicious patterns, keywords, links, and sender information to detect potential phishing attempts.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center text-gray-400 text-sm animate-fade-in">
          <p>Powered by Advanced AI Security Analysis</p>
          <p className="mt-1">Team 01 - Semester Project</p>
        </div>
      </div>
    </div>
  )
}

export default App
