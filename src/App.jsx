import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import useStore from './store/useStore'

// Phase 1: Onboarding
import SkillPicker from './pages/Phase1/SkillPicker'
import ProfileSetup from './pages/Phase1/ProfileSetup'

// Phase 2: Diagnostic
import BaselineChallenge from './pages/Phase2/BaselineChallenge'
import PersonaAnalysis from './pages/Phase2/PersonaAnalysis'

// Phase 3: Learning
import LearningPlayground from './pages/Phase3/LearningPlayground'

// Phase 4: Assessment
import SocraticFeedback from './pages/Phase4/SocraticFeedback'
import KnowledgeGraph from './pages/Phase4/KnowledgeGraph'

// Layout
import Layout from './components/Layout'

function App() {
  const user = useStore((state) => state.user)

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          {/* Phase 1: Onboarding */}
          <Route index element={<SkillPicker />} />
          <Route path="profile-setup" element={<ProfileSetup />} />

          {/* Phase 2: Diagnostic */}
          <Route path="baseline-challenge" element={<BaselineChallenge />} />
          <Route path="persona-analysis" element={<PersonaAnalysis />} />

          {/* Phase 3: Learning Playground */}
          <Route path="learning" element={<LearningPlayground />} />

          {/* Phase 4: Assessment & Review */}
          <Route path="feedback" element={<SocraticFeedback />} />
          <Route path="knowledge-graph" element={<KnowledgeGraph />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
