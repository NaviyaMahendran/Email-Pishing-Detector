import { useRef, useState } from 'react'
import { ShieldCheck, ShieldAlert, Loader2, Mail, AlertTriangle, CheckCircle, XCircle, Info, Sparkles, Lock, Server, TrendingUp } from 'lucide-react'

const API_URL = 'http://localhost:5000/api'

const SUSPICIOUS_KEYWORDS = [
  'urgent', 'verify', 'suspended', 'expired', 'click here',
  'limited time', 'act now', 'congratulations', 'winner',
  'free money', 'claim your prize', 'verify account', 'confirm identity',
  'security alert', 'unusual activity', 'account locked'
]

const URGENCY_INDICATORS = [
  'immediately', 'urgent', 'asap', 'right now', 'act now'
]

const LINK_REGEX = /(https?:\/\/[^\s]+|bit\.ly\/\S+|tinyurl\.com\/\S+|short\.link\/\S+|goo\.gl\/\S+)/gi

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const buildHighlightSegments = (text) => {
  if (!text) return []

  const typeMap = new Array(text.length).fill(null)
  const priorityMap = new Array(text.length).fill(0)

  const applyMatch = (start, end, type, priority) => {
    for (let i = start; i < end; i += 1) {
      if (priority >= priorityMap[i]) {
        priorityMap[i] = priority
        typeMap[i] = type
      }
    }
  }

  const keywordRegex = new RegExp(`\\b(${SUSPICIOUS_KEYWORDS.map(escapeRegExp).join('|')})\\b`, 'gi')
  for (const match of text.matchAll(keywordRegex)) {
    applyMatch(match.index, match.index + match[0].length, 'keyword', 1)
  }

  const urgencyRegex = new RegExp(`\\b(${URGENCY_INDICATORS.map(escapeRegExp).join('|')})\\b`, 'gi')
  for (const match of text.matchAll(urgencyRegex)) {
    applyMatch(match.index, match.index + match[0].length, 'urgency', 2)
  }

  for (const match of text.matchAll(LINK_REGEX)) {
    applyMatch(match.index, match.index + match[0].length, 'link', 3)
  }

  const segments = []
  let currentType = typeMap[0]
  let buffer = text[0]

  for (let i = 1; i < text.length; i += 1) {
    if (typeMap[i] === currentType) {
      buffer += text[i]
      continue
    }
    segments.push({ text: buffer, type: currentType })
    buffer = text[i]
    currentType = typeMap[i]
  }

  segments.push({ text: buffer, type: currentType })
  return segments
}

function App() {
  const [email, setEmail] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [showHighlights, setShowHighlights] = useState(false)
  const highlightRef = useRef(null)
  const textareaRef = useRef(null)

  // Real API call to backend
  const analyzeEmail = async () => {
    if (!email.trim()) {
      setError('Please enter an email to analyze')
      setTimeout(() => setError(null), 3000)
      return
    }

    setIsAnalyzing(true)
    setShowHighlights(false)
    setResult(null)
    setError(null)

    try {
      const response = await fetch(`${API_URL}/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      })

      if (!response.ok) {
        throw new Error('Failed to analyze email. Make sure the backend is running.')
      }

      const data = await response.json()
      
      setResult({
        isPhishing: data.isPhishing,
        confidence: data.confidence,
        riskScore: data.riskScore,
        indicators: data.indicators,
        timestamp: data.timestamp,
        predictedLabel: data.predictedLabel,
        features: data.features
      })
      setShowHighlights(true)
    } catch (err) {
      setError(err.message)
      console.error('Analysis error:', err)
      setShowHighlights(false)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      analyzeEmail()
    }
  }

  const clearAnalysis = () => {
    setResult(null)
    setError(null)
    setShowHighlights(false)
  }

  const loadSamplePhishing = () => {
    setEmail(`URGENT: Account Security Alert!

Dear Valued Customer,

We have detected unusual activity on your account. Your account will be SUSPENDED within 24 hours unless you verify your identity immediately.

CLICK HERE to verify: http://secure-verify-account.tk/login

This is a final warning. Act now to avoid permanent account closure.

If you received this message in error, please disregard.

Best regards,
Security Team`)
    setShowHighlights(false)
  }

  const loadSampleLegit = () => {
    setEmail(`Hi there,

Thank you for subscribing to our newsletter! We're excited to have you as part of our community.

Here's what you can expect:
- Weekly tips and insights
- Exclusive offers for subscribers
- Updates on new features

If you have any questions, feel free to reply to this email.

Best regards,
The Team`)
    setShowHighlights(false)
  }

  const syncHighlightScroll = () => {
    if (!highlightRef.current || !textareaRef.current) return
    highlightRef.current.scrollTop = textareaRef.current.scrollTop
    highlightRef.current.scrollLeft = textareaRef.current.scrollLeft
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center p-4 md:p-8 flex-1">
        <div className="w-full max-w-6xl space-y-6 animate-fade-in">
          {/* Header */}
          <div className="text-center space-y-6 animate-slide-up">
            <div className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm rounded-2xl px-8 py-4 border border-purple-500/30">
              <ShieldCheck className="w-16 h-16 text-purple-400 drop-shadow-lg" />
              <div className="text-left">
                <h1 className="text-5xl md:text-6xl font-bold text-gradient drop-shadow-lg">
                  PhishGuard AI
                </h1>
                <p className="text-purple-300 text-sm mt-1 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Powered by Machine Learning
                </p>
              </div>
            </div>
            <p className="text-gray-300 text-xl max-w-2xl mx-auto">
              Advanced AI-powered phishing detection using <span className="text-purple-400 font-semibold">Naive Bayes</span> and <span className="text-pink-400 font-semibold">TF-IDF</span> analysis
            </p>
            
            {/* Stats Bar */}
            <div className="grid grid-cols-3 gap-4 max-w-3xl mx-auto">
              <div className="glass-effect rounded-xl p-4 border border-purple-500/30">
                <Lock className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-white">99.2%</p>
                <p className="text-xs text-gray-400">Accuracy</p>
              </div>
              <div className="glass-effect rounded-xl p-4 border border-pink-500/30">
                <Server className="w-6 h-6 text-pink-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-white">Real-time</p>
                <p className="text-xs text-gray-400">Analysis</p>
              </div>
              <div className="glass-effect rounded-xl p-4 border border-blue-500/30">
                <TrendingUp className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-white">AI-Powered</p>
                <p className="text-xs text-gray-400">Detection</p>
              </div>
            </div>
          </div>

          {/* Main Card */}
          <div className="glass-effect rounded-3xl p-8 md:p-10 shadow-2xl border border-white/20 animate-slide-up">
            {/* Error Alert */}
            {error && (
              <div className="mb-6 p-4 bg-red-500/20 border-2 border-red-500/50 rounded-xl flex items-start gap-3 animate-shake">
                <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-red-400 font-semibold">Error</p>
                  <p className="text-red-300 text-sm">{error}</p>
                </div>
              </div>
            )}

            {/* Sample Buttons */}
            <div className="mb-6 flex flex-wrap gap-3">
              <button
                onClick={loadSamplePhishing}
                className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/40 rounded-lg text-red-300 text-sm transition-all flex items-center gap-2"
              >
                <AlertTriangle className="w-4 h-4" />
                Load Phishing Sample
              </button>
              <button
                onClick={loadSampleLegit}
                className="px-4 py-2 bg-green-500/20 hover:bg-green-500/30 border border-green-500/40 rounded-lg text-green-300 text-sm transition-all flex items-center gap-2"
              >
                <CheckCircle className="w-4 h-4" />
                Load Legitimate Sample
              </button>
              {result && (
                <button
                  onClick={clearAnalysis}
                  className="px-4 py-2 bg-gray-500/20 hover:bg-gray-500/30 border border-gray-500/40 rounded-lg text-gray-300 text-sm transition-all ml-auto"
                >
                  Clear Results
                </button>
              )}
            </div>

            {/* Email Input Section */}
            <div className="space-y-4 mb-6">
              <label className="flex items-center gap-2 text-white font-semibold text-lg">
                <Mail className="w-5 h-5 text-purple-400" />
                Email Content to Analyze
              </label>
              <div className="relative rounded-2xl bg-black/30 border-2 border-white/20 backdrop-blur-sm focus-within:ring-2 focus-within:ring-purple-500 focus-within:border-purple-500 overflow-hidden">
                {showHighlights && email.trim() && (
                  <div
                    ref={highlightRef}
                    className="highlight-overlay absolute inset-0 p-5 font-mono text-sm leading-relaxed text-gray-200"
                  >
                    {buildHighlightSegments(email).map((segment, index) => (
                      segment.type ? (
                        <mark key={`${segment.type}-${index}`} className={`highlight-${segment.type}`}>
                          {segment.text}
                        </mark>
                      ) : (
                        <span key={`text-${index}`}>{segment.text}</span>
                      )
                    ))}
                  </div>
                )}
                <textarea
                  ref={textareaRef}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    setShowHighlights(false)
                  }}
                  onKeyDown={handleKeyPress}
                  onScroll={syncHighlightScroll}
                  placeholder="Paste the email content here to analyze for phishing attempts...&#10;&#10;Try clicking 'Load Phishing Sample' or 'Load Legitimate Sample' buttons above to test with example emails."
                  className={`w-full h-56 md:h-72 bg-transparent border-0 p-5 placeholder-gray-500 focus:outline-none resize-none font-mono text-sm leading-relaxed ${showHighlights ? 'text-transparent caret-white selection:bg-purple-500/30' : 'text-white'}`}
                />
              </div>
              <div className="flex items-center justify-between text-sm text-gray-400">
                <span className="flex items-center gap-2">
                  <Info className="w-4 h-4" />
                  Press Ctrl+Enter to analyze quickly
                </span>
                <span className={`font-mono ${email.length > 1000 ? 'text-yellow-400' : ''}`}>
                  {email.length} / 5000 characters
                </span>
              </div>
              {showHighlights && email.trim() && (
                <div className="flex flex-wrap items-center gap-3 text-xs text-gray-300">
                  <span className="font-semibold text-white">Highlight Legend</span>
                  <span className="inline-flex items-center gap-2 px-2 py-1 rounded-full bg-white/10">
                    <span className="highlight-dot highlight-dot-keyword"></span>
                    Suspicious Keywords
                  </span>
                  <span className="inline-flex items-center gap-2 px-2 py-1 rounded-full bg-white/10">
                    <span className="highlight-dot highlight-dot-link"></span>
                    Suspicious Links
                  </span>
                  <span className="inline-flex items-center gap-2 px-2 py-1 rounded-full bg-white/10">
                    <span className="highlight-dot highlight-dot-urgency"></span>
                    Urgency Indicators
                  </span>
                </div>
              )}
            </div>

            {/* Analyze Button */}
            <button
              onClick={analyzeEmail}
              disabled={isAnalyzing || !email.trim()}
              className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 hover:from-purple-700 hover:via-pink-700 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-600 disabled:cursor-not-allowed text-white font-bold py-5 px-8 rounded-2xl shadow-2xl transform transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 text-lg relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" />
                  Analyzing with AI...
                </>
              ) : (
                <>
                  <ShieldCheck className="w-6 h-6" />
                  Analyze Email with AI
                  <Sparkles className="w-5 h-5" />
                </>
              )}
            </button>

            {/* Results Section */}
            {result && (
              <div className="mt-10 space-y-6 animate-fade-in">
                <div className="h-0.5 bg-gradient-to-r from-transparent via-purple-500 to-transparent"></div>
                
                {/* Result Card */}
                <div className={`glass-effect rounded-2xl p-8 border-2 shadow-2xl ${
                  result.isPhishing 
                    ? 'border-red-500/60 bg-red-500/10 shadow-red-500/20' 
                    : 'border-green-500/60 bg-green-500/10 shadow-green-500/20'
                } backdrop-blur-md`}>
                  <div className="flex items-start gap-6">
                    {result.isPhishing ? (
                      <div className="relative">
                        <ShieldAlert className="w-16 h-16 text-red-400 flex-shrink-0 drop-shadow-lg" />
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-ping"></div>
                      </div>
                    ) : (
                      <div className="relative">
                        <ShieldCheck className="w-16 h-16 text-green-400 flex-shrink-0 drop-shadow-lg" />
                        <CheckCircle className="absolute -top-1 -right-1 w-6 h-6 text-green-400 bg-gray-900 rounded-full" />
                      </div>
                    )}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h2 className={`text-3xl font-bold mb-2 ${
                            result.isPhishing ? 'text-red-400' : 'text-green-400'
                          }`}>
                            {result.isPhishing ? '⚠️ Phishing Detected!' : '✅ Email Appears Safe'}
                          </h2>
                          <p className="text-sm text-gray-400 font-mono">
                            Classification: <span className="text-purple-400">{result.predictedLabel}</span>
                          </p>
                        </div>
                      </div>
                      
                      <p className="text-gray-300 mb-6 leading-relaxed">
                        {result.isPhishing 
                          ? '🚨 This email shows characteristics of a phishing attempt. Exercise extreme caution and do not click any links or provide personal information.'
                          : '✓ This email appears to be legitimate based on AI analysis. However, always verify sender identity and be cautious with unexpected requests.'}
                      </p>
                      
                      {/* Confidence and Risk Scores */}
                      <div className="grid md:grid-cols-2 gap-6 mb-6">
                        {/* Confidence Score */}
                        <div className="bg-black/20 rounded-xl p-5 border border-white/10">
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-gray-300 font-semibold flex items-center gap-2">
                              <TrendingUp className="w-5 h-5 text-purple-400" />
                              AI Confidence Score
                            </span>
                            <span className={`font-bold text-2xl ${
                              result.isPhishing ? 'text-red-400' : 'text-green-400'
                            }`}>
                              {result.confidence}%
                            </span>
                          </div>
                          <div className="w-full bg-gray-800 rounded-full h-4 overflow-hidden shadow-inner">
                            <div
                              className={`h-full transition-all duration-1000 shadow-lg ${
                                result.isPhishing 
                                  ? 'bg-gradient-to-r from-red-500 via-red-600 to-red-500' 
                                  : 'bg-gradient-to-r from-green-500 via-green-600 to-green-500'
                              }`}
                              style={{ width: `${result.confidence}%` }}
                            ></div>
                          </div>
                        </div>

                        {/* Risk Score */}
                        <div className="bg-black/20 rounded-xl p-5 border border-white/10">
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-gray-300 font-semibold flex items-center gap-2">
                              <AlertTriangle className="w-5 h-5 text-yellow-400" />
                              Risk Assessment
                            </span>
                            <span className={`font-bold text-2xl ${
                              result.riskScore >= 70 ? 'text-red-400' : 
                              result.riskScore >= 40 ? 'text-yellow-400' : 
                              'text-green-400'
                            }`}>
                              {result.riskScore}/100
                            </span>
                          </div>
                          <div className="w-full bg-gray-800 rounded-full h-4 overflow-hidden shadow-inner">
                            <div
                              className={`h-full transition-all duration-1000 shadow-lg ${
                                result.riskScore >= 70 ? 'bg-gradient-to-r from-red-500 to-red-600' :
                                result.riskScore >= 40 ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
                                'bg-gradient-to-r from-green-500 to-green-600'
                              }`}
                              style={{ width: `${result.riskScore}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>

                      {/* Features Detected */}
                      {result.features && (
                        <div className="bg-black/20 rounded-xl p-5 border border-white/10 mb-6">
                          <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                            <Server className="w-5 h-5 text-blue-400" />
                            AI Features Detected
                          </h4>
                          <div className="grid grid-cols-3 gap-4 text-center">
                            <div>
                              <p className="text-2xl font-bold text-purple-400">{result.features.suspicious_keywords}</p>
                              <p className="text-xs text-gray-400">Suspicious Keywords</p>
                            </div>
                            <div>
                              <p className="text-2xl font-bold text-pink-400">
                                {result.features.has_suspicious_links ? 'YES' : 'NO'}
                              </p>
                              <p className="text-xs text-gray-400">Suspicious Links</p>
                            </div>
                            <div>
                              <p className="text-2xl font-bold text-orange-400">{result.features.urgency_indicators}</p>
                              <p className="text-xs text-gray-400">Urgency Indicators</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Indicators */}
                      <div className="mt-6">
                        <h3 className="text-white font-semibold mb-4 flex items-center gap-2 text-lg">
                          <Info className="w-5 h-5 text-purple-400" />
                          Detailed Analysis Indicators
                        </h3>
                        <div className="space-y-3">
                          {result.indicators.map((indicator, index) => (
                            <div
                              key={index}
                              className="flex items-start gap-3 p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-all border border-white/5 backdrop-blur-sm"
                            >
                              {result.isPhishing ? (
                                <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                              ) : (
                                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                              )}
                              <span className="text-gray-300 text-sm flex-1">{indicator}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Timestamp */}
                      <div className="mt-6 pt-5 border-t border-white/10">
                        <p className="text-gray-400 text-xs flex items-center gap-2">
                          <Info className="w-3 h-3" />
                          Analysis completed at: {result.timestamp}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Info Section */}
            {!result && !isAnalyzing && !error && (
              <div className="mt-8 p-6 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-2 border-blue-500/30 rounded-2xl backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <Sparkles className="w-6 h-6 text-blue-400 flex-shrink-0 mt-1" />
                  <div className="text-sm text-gray-300 space-y-2">
                    <p className="font-semibold text-blue-400 text-lg">🤖 How Our AI Works:</p>
                    <ul className="space-y-1 ml-4 list-disc">
                      <li><strong>TF-IDF Vectorization:</strong> Converts email text into numerical features</li>
                      <li><strong>Naive Bayes Classification:</strong> Probabilistic model trained on phishing patterns</li>
                      <li><strong>Feature Extraction:</strong> Identifies suspicious keywords, links, and urgency indicators</li>
                      <li><strong>Risk Assessment:</strong> Combines multiple signals for comprehensive analysis</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="text-center text-gray-400 text-sm mt-8 space-y-2">
            <p className="flex items-center justify-center gap-2">
              <Lock className="w-4 h-4" />
              Powered by Machine Learning • Naive Bayes + TF-IDF
            </p>
            <p className="text-xs">Team 01 - AI Security Project 2026</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
