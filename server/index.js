import express from 'express'
import cors from 'cors'

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

// Mock AI response endpoint (replace with real Claude API integration)
app.post('/api/ai/chat', async (req, res) => {
  const { message, context, userProfile } = req.body

  try {
    // In production, integrate with Claude API:
    // const response = await anthropic.messages.create({
    //   model: "claude-3-5-sonnet-20241022",
    //   max_tokens: 1024,
    //   messages: [{ role: "user", content: message }]
    // })

    // Mock Socratic response
    const mockResponses = [
      `That's an interesting question! Let me guide you through this. ${context?.concept || 'This concept'} can be understood by thinking about it step by step. What do you think would happen if...?`,
      `Great thinking! You're on the right track. Let's break this down together. Can you explain why you think that?`,
      `I see where you're coming from. Let me ask you this: how does this relate to what we learned earlier about ${context?.previousConcept || 'the basics'}?`,
      `Excellent question! Instead of giving you the answer directly, let me help you discover it. If you were to explain this to a friend, how would you start?`
    ]

    const response = mockResponses[Math.floor(Math.random() * mockResponses.length)]

    res.json({
      success: true,
      response: response,
      confidence: Math.random() * 30 + 70 // 70-100%
    })
  } catch (error) {
    console.error('AI chat error:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to generate response'
    })
  }
})

// Analyze user answer endpoint
app.post('/api/ai/analyze', async (req, res) => {
  const { answer, concept, expectedKeywords } = req.body

  try {
    // Simple keyword-based analysis (replace with LLM-based analysis)
    const lowerAnswer = answer.toLowerCase()
    const matchedKeywords = expectedKeywords.filter(keyword =>
      lowerAnswer.includes(keyword.toLowerCase())
    )

    const score = Math.min(100, (matchedKeywords.length / expectedKeywords.length) * 100)
    const wordCount = answer.split(/\s+/).length

    let feedback = ''
    if (score >= 70 && wordCount >= 20) {
      feedback = 'Excellent understanding! You\'ve clearly grasped the concept.'
    } else if (score >= 40) {
      feedback = 'Good start! Let\'s refine your understanding a bit more.'
    } else {
      feedback = 'Let\'s work on this together to deepen your understanding.'
    }

    res.json({
      success: true,
      score,
      feedback,
      matchedKeywords,
      suggestions: expectedKeywords.filter(k => !matchedKeywords.includes(k))
    })
  } catch (error) {
    console.error('Analysis error:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to analyze answer'
    })
  }
})

// Generate personalized learning path
app.post('/api/ai/generate-path', async (req, res) => {
  const { userProfile, skill } = req.body

  try {
    // Mock personalized path generation
    const learningPath = {
      modules: [
        { id: 1, name: 'Fundamentals', estimatedTime: '1 week', difficulty: 'Easy' },
        { id: 2, name: 'Intermediate Concepts', estimatedTime: '2 weeks', difficulty: 'Medium' },
        { id: 3, name: 'Advanced Topics', estimatedTime: '3 weeks', difficulty: 'Hard' },
      ],
      dailyPlan: [
        { day: 1, topics: ['Introduction', 'Setup'], duration: userProfile.availability },
        { day: 2, topics: ['Core Concepts'], duration: userProfile.availability },
      ],
      adaptations: {
        style: userProfile.preferredMedium,
        pace: userProfile.cognitiveLevel
      }
    }

    res.json({
      success: true,
      path: learningPath
    })
  } catch (error) {
    console.error('Path generation error:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to generate learning path'
    })
  }
})

app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: '10xTutor API is running' })
})

app.listen(PORT, () => {
  console.log(`🚀 10xTutor server running on http://localhost:${PORT}`)
})
