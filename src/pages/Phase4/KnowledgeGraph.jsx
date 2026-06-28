import React, { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
} from 'reactflow'
import 'reactflow/dist/style.css'
import { Home, Trophy, Target, TrendingUp, Calendar, RefreshCw } from 'lucide-react'
import useStore from '../../store/useStore'

const KnowledgeGraph = () => {
  const navigate = useNavigate()
  const { user, progress, spacedRepetition } = useStore()

  // Knowledge graph nodes (concepts learned)
  const initialNodes = [
    {
      id: '1',
      type: 'input',
      data: { label: '🎯 Python Basics' },
      position: { x: 250, y: 0 },
      style: { background: '#6366f1', color: 'white', fontWeight: 'bold', padding: 10 }
    },
    {
      id: '2',
      data: { label: '📦 Variables' },
      position: { x: 100, y: 100 },
      style: { background: '#10b981', color: 'white', fontWeight: 'bold' }
    },
    {
      id: '3',
      data: { label: '🔄 Loops' },
      position: { x: 250, y: 100 },
      style: { background: '#10b981', color: 'white', fontWeight: 'bold' }
    },
    {
      id: '4',
      data: { label: '⚙️ Functions' },
      position: { x: 400, y: 100 },
      style: { background: '#10b981', color: 'white', fontWeight: 'bold' }
    },
    {
      id: '5',
      data: { label: '📋 Lists (Next)' },
      position: { x: 100, y: 200 },
      style: { background: '#94a3b8', color: 'white', border: '2px dashed #64748b' }
    },
    {
      id: '6',
      data: { label: '📖 Dictionaries (Next)' },
      position: { x: 250, y: 200 },
      style: { background: '#94a3b8', color: 'white', border: '2px dashed #64748b' }
    },
    {
      id: '7',
      data: { label: '🎨 Classes (Locked)' },
      position: { x: 400, y: 200 },
      style: { background: '#e2e8f0', color: '#64748b', border: '2px dashed #cbd5e1' }
    },
  ]

  const initialEdges = [
    { id: 'e1-2', source: '1', target: '2', animated: true, style: { stroke: '#10b981' } },
    { id: 'e1-3', source: '1', target: '3', animated: true, style: { stroke: '#10b981' } },
    { id: 'e1-4', source: '1', target: '4', animated: true, style: { stroke: '#10b981' } },
    { id: 'e2-5', source: '2', target: '5', style: { stroke: '#94a3b8', strokeDasharray: '5' } },
    { id: 'e3-6', source: '3', target: '6', style: { stroke: '#94a3b8', strokeDasharray: '5' } },
    { id: 'e4-7', source: '4', target: '7', style: { stroke: '#cbd5e1', strokeDasharray: '5' } },
  ]

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)

  // Spaced repetition schedule
  const reviewSchedule = [
    { concept: 'Variables', nextReview: '2024-01-15', strength: 85, status: 'strong' },
    { concept: 'Loops', nextReview: '2024-01-14', strength: 70, status: 'good' },
    { concept: 'Functions', nextReview: '2024-01-13', strength: 55, status: 'review-needed' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50">
      {/* Header Stats */}
      <div className="bg-white shadow-md border-b-2 border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-1">
                Your Learning Journey
              </h1>
              <p className="text-gray-600">Track your progress and master concepts</p>
            </div>
            <button
              onClick={() => navigate('/')}
              className="btn-secondary flex items-center space-x-2"
            >
              <Home className="w-5 h-5" />
              <span>Home</span>
            </button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white p-4 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <Trophy className="w-8 h-8" />
                <span className="text-3xl font-bold">{progress.totalScore}</span>
              </div>
              <div className="text-sm opacity-90">Total Points</div>
            </div>

            <div className="bg-gradient-to-br from-green-500 to-green-600 text-white p-4 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <Target className="w-8 h-8" />
                <span className="text-3xl font-bold">{progress.completedModules?.length || 3}</span>
              </div>
              <div className="text-sm opacity-90">Concepts Mastered</div>
            </div>

            <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-4 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <TrendingUp className="w-8 h-8" />
                <span className="text-3xl font-bold">{user.cognitiveLevel === 'advanced' ? 'Advanced' : user.cognitiveLevel === 'intermediate' ? 'Inter.' : 'Beginner'}</span>
              </div>
              <div className="text-sm opacity-90">Current Level</div>
            </div>

            <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-4 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <Calendar className="w-8 h-8" />
                <span className="text-3xl font-bold">{user.availability}</span>
              </div>
              <div className="text-sm opacity-90">Mins/Day Goal</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Knowledge Graph Visualization */}
          <div className="lg:col-span-2">
            <div className="card h-[600px]">
              <div className="mb-4">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  Interactive Knowledge Map
                </h2>
                <div className="flex items-start space-x-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-green-500 rounded"></div>
                    <span className="text-gray-600">Mastered</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-gray-400 rounded border-2 border-dashed border-gray-600"></div>
                    <span className="text-gray-600">Available</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-gray-200 rounded border-2 border-dashed border-gray-400"></div>
                    <span className="text-gray-600">Locked</span>
                  </div>
                </div>
              </div>

              <div className="h-[500px] border-2 border-gray-200 rounded-lg overflow-hidden">
                <ReactFlow
                  nodes={nodes}
                  edges={edges}
                  onNodesChange={onNodesChange}
                  onEdgesChange={onEdgesChange}
                  fitView
                >
                  <Background />
                  <Controls />
                  <MiniMap />
                </ReactFlow>
              </div>
            </div>
          </div>

          {/* Spaced Repetition Dashboard */}
          <div className="lg:col-span-1">
            <div className="card mb-6">
              <div className="flex items-center space-x-2 mb-4">
                <RefreshCw className="w-6 h-6 text-primary" />
                <h2 className="text-xl font-bold text-gray-800">
                  Spaced Repetition
                </h2>
              </div>

              <p className="text-sm text-gray-600 mb-4">
                Review schedule based on the forgetting curve to maximize retention
              </p>

              <div className="space-y-3">
                {reviewSchedule.map((item, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border-2 ${
                      item.status === 'review-needed'
                        ? 'border-orange-300 bg-orange-50'
                        : item.status === 'good'
                        ? 'border-blue-300 bg-blue-50'
                        : 'border-green-300 bg-green-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-gray-800">{item.concept}</h3>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        item.status === 'review-needed'
                          ? 'bg-orange-200 text-orange-800'
                          : item.status === 'good'
                          ? 'bg-blue-200 text-blue-800'
                          : 'bg-green-200 text-green-800'
                      }`}>
                        {item.status === 'review-needed' ? '⚠️ Review' :
                         item.status === 'good' ? '👍 Good' : '✅ Strong'}
                      </span>
                    </div>

                    <div className="mb-2">
                      <div className="flex justify-between text-xs text-gray-600 mb-1">
                        <span>Retention</span>
                        <span>{item.strength}%</span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${
                            item.strength >= 70 ? 'bg-green-500' :
                            item.strength >= 50 ? 'bg-blue-500' : 'bg-orange-500'
                          }`}
                          style={{ width: `${item.strength}%` }}
                        />
                      </div>
                    </div>

                    <div className="text-xs text-gray-600">
                      📅 Next review: <span className="font-semibold">{item.nextReview}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weak Concepts Alert */}
            <div className="card bg-yellow-50 border-2 border-yellow-200">
              <h3 className="font-bold text-gray-800 mb-3 flex items-center space-x-2">
                <span>⚡</span>
                <span>Focus Areas</span>
              </h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start space-x-2">
                  <span>•</span>
                  <span>Review <strong>Functions</strong> - retention dropping</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span>•</span>
                  <span>Practice more <strong>Loop</strong> examples</span>
                </li>
              </ul>

              <button className="btn-primary w-full mt-4 text-sm py-2">
                Start Review Session
              </button>
            </div>
          </div>
        </div>

        {/* Continue Learning Button */}
        <div className="mt-8 text-center">
          <button
            onClick={() => navigate('/learning')}
            className="btn-primary px-8 py-4 text-lg"
          >
            Continue Learning Journey →
          </button>
        </div>
      </div>
    </div>
  )
}

export default KnowledgeGraph
