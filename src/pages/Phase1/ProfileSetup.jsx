import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Clock, BookOpen, Headphones, Video, FileText, ArrowRight, User } from 'lucide-react'
import useStore from '../../store/useStore'

const ProfileSetup = () => {
  const navigate = useNavigate()
  const { user, setUser } = useStore()
  const [name, setName] = useState('')
  const [availability, setAvailability] = useState(30)
  const [preferredMedium, setPreferredMedium] = useState('text')

  const availabilityOptions = [
    { value: 10, label: '10 mins/day', icon: '⚡' },
    { value: 30, label: '30 mins/day', icon: '🎯' },
    { value: 60, label: '1 hour/day', icon: '🚀' },
  ]

  const mediumOptions = [
    {
      value: 'text',
      label: 'Text & Analogy',
      icon: FileText,
      description: 'Learn through written explanations and real-world analogies'
    },
    {
      value: 'video',
      label: 'Video & Diagram',
      icon: Video,
      description: 'Visual learning with diagrams and animated explanations'
    },
    {
      value: 'audio',
      label: 'Audio & Socratic',
      icon: Headphones,
      description: 'Voice-based learning with interactive conversations'
    },
  ]

  const handleContinue = () => {
    if (!name.trim()) {
      alert('Please enter your name')
      return
    }

    setUser({
      name,
      availability,
      preferredMedium
    })

    navigate('/baseline-challenge')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="card animate-slide-up">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <User className="w-12 h-12 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Let's Personalize Your Learning
            </h1>
            <p className="text-gray-600">
              Learning <span className="font-bold text-primary">{user.selectedSkill?.name}</span>
            </p>
          </div>

          {/* Name Input */}
          <div className="mb-8">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              What's your name?
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full px-4 py-3 rounded-lg border-2 border-gray-200
                       focus:border-primary focus:outline-none text-lg"
            />
          </div>

          {/* Availability Selection */}
          <div className="mb-8">
            <label className="block text-sm font-semibold text-gray-700 mb-4">
              <Clock className="inline w-5 h-5 mr-2" />
              How much time can you dedicate daily?
            </label>
            <div className="grid grid-cols-3 gap-4">
              {availabilityOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setAvailability(option.value)}
                  className={`p-4 rounded-lg border-2 transition-all transform hover:scale-105
                    ${availability === option.value
                      ? 'border-primary bg-primary/10 shadow-lg'
                      : 'border-gray-200 hover:border-primary/50'
                    }`}
                >
                  <div className="text-3xl mb-2">{option.icon}</div>
                  <div className="font-semibold text-gray-800">{option.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Learning Medium Selection */}
          <div className="mb-8">
            <label className="block text-sm font-semibold text-gray-700 mb-4">
              <BookOpen className="inline w-5 h-5 mr-2" />
              What's your preferred learning style?
            </label>
            <div className="space-y-4">
              {mediumOptions.map((option) => {
                const IconComponent = option.icon
                return (
                  <button
                    key={option.value}
                    onClick={() => setPreferredMedium(option.value)}
                    className={`w-full p-4 rounded-lg border-2 transition-all text-left
                      flex items-start space-x-4 hover:scale-102
                      ${preferredMedium === option.value
                        ? 'border-primary bg-primary/10 shadow-lg'
                        : 'border-gray-200 hover:border-primary/50'
                      }`}
                  >
                    <IconComponent className={`w-6 h-6 mt-1 ${
                      preferredMedium === option.value ? 'text-primary' : 'text-gray-400'
                    }`} />
                    <div>
                      <div className="font-semibold text-gray-800 mb-1">{option.label}</div>
                      <div className="text-sm text-gray-600">{option.description}</div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Continue Button */}
          <button
            onClick={handleContinue}
            className="btn-primary w-full flex items-center justify-center space-x-2"
          >
            <span>Continue to Diagnostic Test</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProfileSetup
