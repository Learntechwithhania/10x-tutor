import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Brain, ChevronRight } from 'lucide-react'
import useStore from '../../store/useStore'
import { skillsDatabase } from '../../data/skills'

const SkillPicker = () => {
  const navigate = useNavigate()
  const setUser = useStore((state) => state.setUser)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', ...new Set(skillsDatabase.map(skill => skill.category))]

  const filteredSkills = skillsDatabase.filter(skill => {
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         skill.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || skill.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleSkillSelect = (skill) => {
    setUser({ selectedSkill: skill })
    navigate('/profile-setup')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="flex justify-center mb-4">
            <Brain className="w-16 h-16 text-primary animate-pulse" />
          </div>
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Welcome to <span className="text-primary">10xTutor</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            AI-powered personalized learning that adapts to your cognitive style
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8 animate-slide-up">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for skills... (e.g., Python, Machine Learning)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200
                       focus:border-primary focus:outline-none text-lg shadow-lg"
            />
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center mb-8 flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all transform hover:scale-105
                ${selectedCategory === category
                  ? 'bg-primary text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill) => (
            <div
              key={skill.id}
              onClick={() => handleSkillSelect(skill)}
              className="card cursor-pointer group hover:scale-105 transition-all duration-300
                       border-2 border-transparent hover:border-primary animate-slide-up"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="text-5xl">{skill.icon}</div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold
                  ${skill.difficulty === 'Beginner' ? 'bg-green-100 text-green-700' :
                    skill.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'}`}
                >
                  {skill.difficulty}
                </span>
              </div>

              <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-primary">
                {skill.name}
              </h3>

              <p className="text-gray-600 text-sm mb-4">
                {skill.description}
              </p>

              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>📅 {skill.estimatedTime}</span>
                <ChevronRight className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {filteredSkills.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No skills found matching your search</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default SkillPicker
