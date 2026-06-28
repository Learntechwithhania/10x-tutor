import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle, XCircle, TrendingUp, Target, Brain, ArrowRight, Trophy } from 'lucide-react'
import useStore from '../../store/useStore'

const SocraticFeedback = () => {
  const navigate = useNavigate()
  const { user, progress, setProgress } = useStore()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [userAnswer, setUserAnswer] = useState('')
  const [showFeedback, setShowFeedback] = useState(false)
  const [feedback, setFeedback] = useState(null)

  // Socratic assessment questions
  const assessmentQuestions = [
    {
      id: 1,
      concept: 'Variables',
      question: "You've learned about variables. Now, in your own words, explain what a variable is to someone who has never programmed before.",
      expectedKeywords: ['store', 'value', 'name', 'container', 'hold'],
      followUp: "Why do you think programmers use variables instead of just writing values directly?"
    },
    {
      id: 2,
      concept: 'Loops',
      question: "Explain the difference between writing the same code 10 times versus using a loop. What's the advantage?",
      expectedKeywords: ['repeat', 'efficient', 'shorter', 'maintain', 'DRY'],
      followUp: "Can you think of a real-world scenario where you'd use a loop?"
    },
    {
      id: 3,
      concept: 'Functions',
      question: "What problem do functions solve in programming? Why not just write all code in one long file?",
      expectedKeywords: ['reuse', 'organize', 'modular', 'clean', 'maintainable'],
      followUp: "How would you decide when to create a new function?"
    }
  ]

  const question = assessmentQuestions[currentQuestion]

  const analyzeAnswer = () => {
    const lowerAnswer = userAnswer.toLowerCase()
    const matchedKeywords = question.expectedKeywords.filter(keyword =>
      lowerAnswer.includes(keyword.toLowerCase())
    )

    const score = Math.min(100, (matchedKeywords.length / question.expectedKeywords.length) * 100)
    const wordCount = userAnswer.split(/\s+/).length

    let quality = 'basic'
    let feedbackMessage = ''

    if (score >= 60 && wordCount >= 20) {
      quality = 'excellent'
      feedbackMessage = `🎉 Excellent explanation! You've clearly understood ${question.concept}. Your answer shows deep comprehension.`
    } else if (score >= 40 || wordCount >= 15) {
      quality = 'good'
      feedbackMessage = `👍 Good start! You're on the right track. Let me help you refine your understanding of ${question.concept}.`
    } else {
      quality = 'needs-work'
      feedbackMessage = `🤔 I can see you're thinking about it, but let's dig deeper into ${question.concept} together.`
    }

    setFeedback({
      quality,
      score,
      message: feedbackMessage,
      matchedKeywords,
      missingKeywords: question.expectedKeywords.filter(k => !matchedKeywords.includes(k))
    })
    setShowFeedback(true)

    // Update progress
    setProgress({
      totalScore: progress.totalScore + Math.round(score / assessmentQuestions.length)
    })
  }

  const handleNext = () => {
    if (currentQuestion < assessmentQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setUserAnswer('')
      setShowFeedback(false)
      setFeedback(null)
    } else {
      navigate('/knowledge-graph')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-gray-600">
              Conceptual Check {currentQuestion + 1} of {assessmentQuestions.length}
            </span>
            <span className="text-sm font-semibold text-primary flex items-center space-x-1">
              <Trophy className="w-4 h-4" />
              <span>{progress.totalScore} pts</span>
            </span>
          </div>
          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-green-500 to-blue-500 transition-all"
              style={{ width: `${((currentQuestion + 1) / assessmentQuestions.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="card animate-slide-up">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <Brain className="w-12 h-12 text-primary animate-pulse" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Socratic Assessment
            </h1>
            <p className="text-gray-600">
              Verify your understanding through the Feynman Technique
            </p>
          </div>

          {/* Question */}
          <div className="mb-8">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl mb-6 border-2 border-primary/20">
              <div className="flex items-start space-x-3 mb-4">
                <Target className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-bold text-gray-800 mb-2">Concept: {question.concept}</h3>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    {question.question}
                  </p>
                </div>
              </div>
            </div>

            {!showFeedback ? (
              <>
                <textarea
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  placeholder="Explain in your own words... (The simpler, the better!)"
                  rows={8}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200
                           focus:border-primary focus:outline-none text-lg resize-none mb-4"
                />

                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
                  <p className="text-sm text-yellow-800">
                    💡 <strong>Feynman Technique:</strong> Imagine you're explaining this to a 5-year-old.
                    Use simple language and analogies!
                  </p>
                </div>

                <button
                  onClick={analyzeAnswer}
                  disabled={userAnswer.trim().length < 10}
                  className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Submit Answer
                </button>
              </>
            ) : (
              <>
                {/* Feedback Section */}
                <div className={`p-6 rounded-xl mb-6 ${
                  feedback.quality === 'excellent' ? 'bg-green-50 border-2 border-green-200' :
                  feedback.quality === 'good' ? 'bg-blue-50 border-2 border-blue-200' :
                  'bg-yellow-50 border-2 border-yellow-200'
                }`}>
                  <div className="flex items-start space-x-3 mb-4">
                    {feedback.quality === 'excellent' ? (
                      <CheckCircle className="w-8 h-8 text-green-500" />
                    ) : feedback.quality === 'good' ? (
                      <TrendingUp className="w-8 h-8 text-blue-500" />
                    ) : (
                      <XCircle className="w-8 h-8 text-yellow-500" />
                    )}
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">
                        Your Understanding: {feedback.quality === 'excellent' ? 'Excellent' :
                                           feedback.quality === 'good' ? 'Good' : 'Growing'}
                      </h3>
                      <p className="text-gray-700">{feedback.message}</p>
                    </div>
                  </div>

                  {/* Score */}
                  <div className="flex items-center justify-center my-6">
                    <div className="text-center">
                      <div className="text-5xl font-bold text-primary mb-2">
                        {Math.round(feedback.score)}%
                      </div>
                      <div className="text-sm text-gray-600">Comprehension Score</div>
                    </div>
                  </div>

                  {/* Matched Keywords */}
                  {feedback.matchedKeywords.length > 0 && (
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-800 mb-2">✅ Key Concepts You Covered:</h4>
                      <div className="flex flex-wrap gap-2">
                        {feedback.matchedKeywords.map((keyword, index) => (
                          <span key={index} className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Missing Keywords */}
                  {feedback.missingKeywords.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">💡 Consider Including:</h4>
                      <div className="flex flex-wrap gap-2">
                        {feedback.missingKeywords.map((keyword, index) => (
                          <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Follow-up Question */}
                <div className="bg-purple-50 border-2 border-purple-200 p-6 rounded-xl mb-6">
                  <h4 className="font-bold text-gray-800 mb-2 flex items-center space-x-2">
                    <Brain className="w-5 h-5 text-purple-500" />
                    <span>Deeper Thinking:</span>
                  </h4>
                  <p className="text-gray-700 italic">{question.followUp}</p>
                </div>

                <button
                  onClick={handleNext}
                  className="btn-primary w-full flex items-center justify-center space-x-2"
                >
                  <span>{currentQuestion < assessmentQuestions.length - 1 ? 'Next Question' : 'View Knowledge Graph'}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SocraticFeedback
