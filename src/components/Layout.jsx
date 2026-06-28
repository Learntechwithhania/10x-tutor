import React from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Brain, Trophy, Target } from 'lucide-react'
import useStore from '../store/useStore'

const Layout = () => {
  const location = useLocation()
  const user = useStore((state) => state.user)
  const progress = useStore((state) => state.progress)

  const isHomePage = location.pathname === '/'

  return (
    <div className="min-h-screen">
      {/* Header */}
      {!isHomePage && (
        <header className="bg-white shadow-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <Brain className="w-8 h-8 text-primary" />
                <h1 className="text-2xl font-bold text-gray-800">10xTutor</h1>
              </div>

              {user.selectedSkill && (
                <div className="flex items-center space-x-6">
                  <div className="flex items-center space-x-2">
                    <Target className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium">{user.selectedSkill.name}</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Trophy className="w-5 h-5 text-yellow-500" />
                    <span className="text-sm font-medium">{progress.totalScore} pts</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main className={isHomePage ? '' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'}>
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
