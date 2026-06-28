import { create } from 'zustand'

const useStore = create((set) => ({
  // User Profile
  user: {
    name: '',
    selectedSkill: null,
    availability: 30, // minutes per day
    preferredMedium: 'text', // text, video, audio
    cognitiveLevel: null,
    cognitivePersona: null,
  },

  // Learning Progress
  progress: {
    completedModules: [],
    currentModule: null,
    knowledgeGraph: [],
    weakConcepts: [],
    strengths: [],
    totalScore: 0,
  },

  // Spaced Repetition Data
  spacedRepetition: {
    nextReviewDate: null,
    reviewQueue: [],
  },

  // Actions
  setUser: (userData) => set((state) => ({
    user: { ...state.user, ...userData }
  })),

  setProgress: (progressData) => set((state) => ({
    progress: { ...state.progress, ...progressData }
  })),

  addCompletedModule: (moduleId) => set((state) => ({
    progress: {
      ...state.progress,
      completedModules: [...state.progress.completedModules, moduleId]
    }
  })),

  updateKnowledgeGraph: (node) => set((state) => ({
    progress: {
      ...state.progress,
      knowledgeGraph: [...state.progress.knowledgeGraph, node]
    }
  })),

  addToReviewQueue: (concept) => set((state) => ({
    spacedRepetition: {
      ...state.spacedRepetition,
      reviewQueue: [...state.spacedRepetition.reviewQueue, concept]
    }
  })),

  resetStore: () => set({
    user: {
      name: '',
      selectedSkill: null,
      availability: 30,
      preferredMedium: 'text',
      cognitiveLevel: null,
      cognitivePersona: null,
    },
    progress: {
      completedModules: [],
      currentModule: null,
      knowledgeGraph: [],
      weakConcepts: [],
      strengths: [],
      totalScore: 0,
    },
    spacedRepetition: {
      nextReviewDate: null,
      reviewQueue: [],
    },
  }),
}))

export default useStore
