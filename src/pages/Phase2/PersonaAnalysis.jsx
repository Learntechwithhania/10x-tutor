import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Brain, Target, Zap, BookOpen, ArrowRight, CheckCircle } from 'lucide-react'
import useStore from '../../store/useStore'

const PersonaAnalysis = () => {
  const navigate = useNavigate()
  const { user } = useStore()
  const [analyzing, setAnalyzing] = useState(true)

  useEffect(() => {
    // Simulate AI analysis
    const timer = setTimeout(() => {
      setAnalyzing(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  const personaDetails = {
    'Intuitive Learner': {
      icon: '🎨',
      color: 'from-pink-500 to-purple-500',
      description: 'You learn best through examples, analogies, and real-world connections',
      strengths: [
        'Quick pattern recognition',
        'Strong creative thinking',
        'Excellent at connecting concepts'
      ],
      approach: 'We\'ll use lots of analogies and visual examples to help you grasp concepts quickly'
    },
    'Practical Explorer': {
      icon: '🔧',
      color: 'from-blue-500 to-cyan-500',
      description: 'You prefer hands-on experimentation and learning by doing',
      strengths: [
        'Strong problem-solving skills',
        'Learns through experimentation',
        'Good at practical applications'
      ],
      approach: 'We\'ll provide interactive exercises and real-world projects to solidify your learning'
    },
    'Analytical Thinker': {
      icon: '🧠',
      color: 'from-indigo-500 to-blue-500',
      description: 'You excel at understanding complex systems and logical reasoning',
      strengths: [
        'Excellent logical reasoning',
        'Deep understanding of theory',
        'Strong systematic thinking'
      ],
      approach: 'We\'ll dive deep into the fundamentals and explore the "why" behind each concept'
    }
  }

  const details = personaDetails[user.cognitivePersona] || personaDetails['Intuitive Learner']

  if (analyzing) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <Brain className="w-20 h-20 text-primary mx-auto mb-6 animate-pulse" />
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Analyzing Your Learning Style...
          </h2>
          <div className="flex items-center justify-center space-x-2">
            <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="card animate-slide-up">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">{details.icon}</div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              You're {user.cognitivePersona === 'Intuitive Learner' ? 'an' : 'a'} <span className="text-primary">{user.cognitivePersona}</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {details.description}
            </p>
          </div>

          {/* Cognitive Level Badge */}
          <div className="flex justify-center mb-8">
            <div className={`bg-gradient-to-r ${details.color} text-white px-8 py-3 rounded-full
                          font-semibold text-lg shadow-lg`}>
              Current Level: {user.cognitiveLevel?.charAt(0).toUpperCase() + user.cognitiveLevel?.slice(1)}
            </div>
          </div>

          {/* Strengths */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <Zap className="w-6 h-6 text-yellow-500 mr-2" />
              Your Strengths
            </h3>
            <div className="space-y-3">
              {details.strengths.map((strength, index) => (
                <div key={index} className="flex items-start space-x-3 bg-green-50 p-4 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{strength}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Personalized Approach */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <Target className="w-6 h-6 text-primary mr-2" />
              Your Personalized Learning Path
            </h3>
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-6 rounded-xl">
              <p className="text-gray-700 leading-relaxed">
                {details.approach}
              </p>
            </div>
          </div>

          {/* Learning Plan */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <BookOpen className="w-6 h-6 text-primary mr-2" />
              Your Customized Plan
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white border-2 border-primary/20 rounded-lg p-4 text-center">
                <div className="text-3xl mb-2">📚</div>
                <div className="font-semibold text-gray-800">Learning Style</div>
                <div className="text-sm text-gray-600 mt-1">
                  {user.preferredMedium === 'text' ? 'Text & Analogy' :
                   user.preferredMedium === 'video' ? 'Video & Diagrams' :
                   'Audio & Socratic'}
                </div>
              </div>
              <div className="bg-white border-2 border-primary/20 rounded-lg p-4 text-center">
                <div className="text-3xl mb-2">⏱️</div>
                <div className="font-semibold text-gray-800">Daily Time</div>
                <div className="text-sm text-gray-600 mt-1">
                  {user.availability} mins/day
                </div>
              </div>
              <div className="bg-white border-2 border-primary/20 rounded-lg p-4 text-center">
                <div className="text-3xl mb-2">🎯</div>
                <div className="font-semibold text-gray-800">Target Skill</div>
                <div className="text-sm text-gray-600 mt-1">
                  {user.selectedSkill?.name}
                </div>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <button
            onClick={() => navigate('/learning')}
            className="btn-primary w-full flex items-center justify-center space-x-2 text-lg py-4"
          >
            <span>Start Your Personalized Journey</span>
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default PersonaAnalysis
