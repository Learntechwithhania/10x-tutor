import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Brain, CheckCircle, XCircle, ArrowRight } from 'lucide-react'
import useStore from '../../store/useStore'

// Diagnostic questions database (Socratic style)
const diagnosticQuestions = {
  'python-basics': [
    {
      id: 1,
      question: "Imagine you're organizing books on a shelf. How would you explain to a child what a 'variable' is in programming?",
      type: 'open-ended',
      placeholder: 'Type your explanation here...',
      keywords: ['store', 'hold', 'container', 'name', 'value', 'label']
    },
    {
      id: 2,
      question: "If I told you to repeat the same task 100 times, what programming concept would help you avoid writing the same code 100 times?",
      type: 'open-ended',
      placeholder: 'Type your answer here...',
      keywords: ['loop', 'iteration', 'for', 'while', 'repeat']
    },
    {
      id: 3,
      question: "Why do you think programmers use functions? What problem do they solve?",
      type: 'open-ended',
      placeholder: 'Share your thoughts...',
      keywords: ['reuse', 'organize', 'modular', 'clean', 'repeat', 'DRY']
    },
  ],
  'default': [
    {
      id: 1,
      question: "In your own words, explain what you already know about this subject.",
      type: 'open-ended',
      placeholder: 'Share your current understanding...',
      keywords: []
    },
    {
      id: 2,
      question: "What aspect of this topic interests you the most, and why?",
      type: 'open-ended',
      placeholder: 'Tell us what excites you...',
      keywords: []
    },
    {
      id: 3,
      question: "How do you usually approach learning something new?",
      type: 'open-ended',
      placeholder: 'Describe your learning process...',
      keywords: []
    },
  ]
}

const BaselineChallenge = () => {
  const navigate = useNavigate()
  const { user, setUser } = useStore()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState([])
  const [currentAnswer, setCurrentAnswer] = useState('')

  const skillId = user.selectedSkill?.id || 'default'
  const questions = diagnosticQuestions[skillId] || diagnosticQuestions['default']

  const analyzeAnswer = (answer, keywords) => {
    if (!answer.trim()) return 0

    const lowerAnswer = answer.toLowerCase()
    const wordCount = answer.split(/\s+/).length
    const keywordMatches = keywords.filter(keyword =>
      lowerAnswer.includes(keyword.toLowerCase())
    ).length

    // Simple scoring: word count + keyword matches
    const score = Math.min(100, (wordCount * 2) + (keywordMatches * 20))
    return score
  }

  const handleNext = () => {
    const score = analyzeAnswer(currentAnswer, questions[currentQuestion].keywords)
    const newAnswers = [...answers, {
      questionId: questions[currentQuestion].id,
      answer: currentAnswer,
      score
    }]
    setAnswers(newAnswers)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setCurrentAnswer('')
    } else {
      // Calculate cognitive level
      const avgScore = newAnswers.reduce((sum, a) => sum + a.score, 0) / newAnswers.length

      let cognitiveLevel = 'beginner'
      let cognitivePersona = 'Intuitive Learner'

      if (avgScore > 70) {
        cognitiveLevel = 'advanced'
        cognitivePersona = 'Analytical Thinker'
      } else if (avgScore > 40) {
        cognitiveLevel = 'intermediate'
        cognitivePersona = 'Practical Explorer'
      }

      setUser({ cognitiveLevel, cognitivePersona })
      navigate('/persona-analysis')
    }
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-gray-600">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <span className="text-sm font-semibold text-primary">
              {Math.round(progress)}% Complete
            </span>
          </div>
          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
              style={{ width: `${progress}%` }}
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
              Baseline Knowledge Check
            </h1>
            <p className="text-gray-600">
              No stress! This helps us understand your current level
            </p>
          </div>

          {/* Question */}
          <div className="mb-8">
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-6 rounded-xl mb-6">
              <p className="text-xl font-medium text-gray-800 leading-relaxed">
                {questions[currentQuestion].question}
              </p>
            </div>

            <textarea
              value={currentAnswer}
              onChange={(e) => setCurrentAnswer(e.target.value)}
              placeholder={questions[currentQuestion].placeholder}
              rows={6}
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200
                       focus:border-primary focus:outline-none text-lg resize-none"
            />

            <p className="text-sm text-gray-500 mt-2">
              💡 Tip: There are no wrong answers. Explain in your own words!
            </p>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <button
              onClick={() => {
                if (currentQuestion > 0) {
                  setCurrentQuestion(currentQuestion - 1)
                  setCurrentAnswer(answers[currentQuestion - 1]?.answer || '')
                }
              }}
              disabled={currentQuestion === 0}
              className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>

            <button
              onClick={handleNext}
              disabled={!currentAnswer.trim()}
              className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>{currentQuestion === questions.length - 1 ? 'Finish' : 'Next'}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BaselineChallenge
