import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Mic, Send, BookOpen, Code, Lightbulb, ChevronRight, Play, Check } from 'lucide-react'
import Editor from '@monaco-editor/react'
import useStore from '../../store/useStore'

// Sample learning modules
const learningModules = {
  'python-basics': [
    {
      id: 'variables',
      title: 'Variables: The Storage Boxes',
      concept: 'Variables',
      content: `Think of variables like labeled boxes in your room.

**The Analogy:**
Just like you might have a box labeled "Books" 📚 that holds your books, in Python, you create a variable (a box) with a name, and put a value (content) inside it.

**How it works:**
\`\`\`python
name = "Alice"  # Box labeled 'name' contains "Alice"
age = 25        # Box labeled 'age' contains 25
\`\`\`

**Key Points (Feynman Technique):**
1. Variable = Container with a name
2. Assignment (=) puts value into the container
3. You can change what's in the box anytime
4. Python remembers the value for you`,
      exercise: {
        prompt: "Create a variable called 'favorite_color' and assign it your favorite color",
        starterCode: "# Write your code here\n",
        solution: "favorite_color = 'blue'",
        validation: (code) => code.includes('favorite_color') && code.includes('=')
      }
    },
    {
      id: 'loops',
      title: 'Loops: The Repetition Machines',
      concept: 'For Loops',
      content: `Imagine you need to write "I will learn Python" 100 times. Would you write it 100 times manually? No! That's where loops come in.

**The Analogy:**
A loop is like a robot that repeats a task for you. You tell it:
- What to do (the task)
- How many times to repeat

**How it works:**
\`\`\`python
for i in range(3):
    print("Hello!")
# Output:
# Hello!
# Hello!
# Hello!
\`\`\`

**Key Points:**
1. \`for\` = Start the repetition machine
2. \`range(n)\` = Repeat n times
3. Indented code = The repeated task`,
      exercise: {
        prompt: "Write a loop that prints numbers from 1 to 5",
        starterCode: "# Use a for loop to print numbers 1 to 5\n",
        solution: "for i in range(1, 6):\n    print(i)",
        validation: (code) => code.includes('for') && code.includes('range') && code.includes('print')
      }
    },
    {
      id: 'functions',
      title: 'Functions: Reusable Recipes',
      concept: 'Functions',
      content: `Think of a function like a recipe card. Once you write the recipe, you can use it many times without rewriting all the steps.

**The Analogy:**
Recipe for "Make Coffee":
1. Boil water
2. Add coffee powder
3. Pour hot water
4. Stir

Instead of writing these 4 steps every time, you just say "Make Coffee!"

**How it works:**
\`\`\`python
def greet(name):
    return f"Hello, {name}!"

# Now you can use it anytime:
greet("Alice")  # Returns: "Hello, Alice!"
greet("Bob")    # Returns: "Hello, Bob!"
\`\`\`

**Key Points:**
1. \`def\` = Define a new function (recipe)
2. Parameters = Ingredients you can customize
3. \`return\` = What the function gives back
4. DRY principle: Don't Repeat Yourself!`,
      exercise: {
        prompt: "Create a function called 'square' that returns the square of a number",
        starterCode: "# Define a function that squares a number\n",
        solution: "def square(num):\n    return num * num",
        validation: (code) => code.includes('def square') && code.includes('return')
      }
    }
  ],
  'default': [
    {
      id: 'intro',
      title: 'Getting Started',
      concept: 'Introduction',
      content: `Welcome to your personalized learning journey!

We'll break down complex topics into simple, digestible pieces using:
- Real-world analogies
- Step-by-step explanations
- Interactive practice

Let's begin!`,
      exercise: {
        prompt: "Try writing your first code",
        starterCode: "# Your code here\n",
        solution: "print('Hello, World!')",
        validation: (code) => code.length > 0
      }
    }
  ]
}

const LearningPlayground = () => {
  const navigate = useNavigate()
  const { user, progress, setProgress, addCompletedModule } = useStore()
  const [currentModuleIndex, setCurrentModuleIndex] = useState(0)
  const [code, setCode] = useState('')
  const [output, setOutput] = useState('')
  const [chatMessages, setChatMessages] = useState([])
  const [userMessage, setUserMessage] = useState('')
  const [isListening, setIsListening] = useState(false)

  const skillId = user.selectedSkill?.id || 'default'
  const modules = learningModules[skillId] || learningModules['default']
  const currentModule = modules[currentModuleIndex]

  useEffect(() => {
    setCode(currentModule.exercise.starterCode)
    setChatMessages([
      {
        role: 'ai',
        content: `Hi ${user.name}! 👋 I'm your AI tutor. I see you're learning about **${currentModule.concept}**. Let's explore this concept together using the Socratic method. Feel free to ask me anything!`
      }
    ])
  }, [currentModuleIndex])

  const runCode = () => {
    try {
      // Simulated code execution (in production, use a backend sandbox)
      const isValid = currentModule.exercise.validation(code)

      if (isValid) {
        setOutput('✅ Great job! Your code is correct!\n\n' + code)
        setChatMessages(prev => [...prev, {
          role: 'ai',
          content: '🎉 Excellent work! You\'ve grasped the concept. Ready for the next challenge?'
        }])
      } else {
        setOutput('⚠️ Almost there! Check the requirements again.')
      }
    } catch (error) {
      setOutput('❌ Error: ' + error.message)
    }
  }

  const sendMessage = () => {
    if (!userMessage.trim()) return

    const newMessages = [
      ...chatMessages,
      { role: 'user', content: userMessage }
    ]

    // Simulate AI response (in production, call LLM API)
    const aiResponse = generateSocraticResponse(userMessage, currentModule)
    newMessages.push({ role: 'ai', content: aiResponse })

    setChatMessages(newMessages)
    setUserMessage('')
  }

  const generateSocraticResponse = (question, module) => {
    // Simulated Socratic dialogue (replace with real LLM)
    const responses = [
      `Great question! Let me help you think through this. ${module.concept} is like ${getSampleAnalogy(module.concept)}. Does that help clarify?`,
      `Interesting! Before I answer, let me ask you: What do you think would happen if you tried that?`,
      `I can see you're thinking deeply! Let's break this down step by step...`,
      `That's a common confusion. Think of it this way: ${getSampleAnalogy(module.concept)}`
    ]
    return responses[Math.floor(Math.random() * responses.length)]
  }

  const getSampleAnalogy = (concept) => {
    const analogies = {
      'Variables': 'labeled storage boxes that hold values',
      'For Loops': 'a robot that repeats tasks automatically',
      'Functions': 'reusable recipe cards in a cookbook'
    }
    return analogies[concept] || 'a building block in your programming toolkit'
  }

  const handleNext = () => {
    addCompletedModule(currentModule.id)

    if (currentModuleIndex < modules.length - 1) {
      setCurrentModuleIndex(currentModuleIndex + 1)
    } else {
      setProgress({ totalScore: progress.totalScore + 100 })
      navigate('/feedback')
    }
  }

  const toggleVoiceInput = () => {
    setIsListening(!isListening)
    // In production, integrate Web Speech API here
    if (!isListening) {
      alert('🎤 Voice input feature (integrate Web Speech API in production)')
    }
  }

  return (
    <div className="h-[calc(100vh-80px)] flex">
      {/* LEFT HALF: Concept Deck */}
      <div className="w-1/2 bg-white border-r-2 border-gray-200 overflow-y-auto">
        <div className="p-6">
          {/* Module Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-primary">
                Module {currentModuleIndex + 1} of {modules.length}
              </span>
              <span className="text-sm text-gray-500">
                {Math.round(((currentModuleIndex + 1) / modules.length) * 100)}% Complete
              </span>
            </div>
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-secondary transition-all"
                style={{ width: `${((currentModuleIndex + 1) / modules.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Concept Card */}
          <div className="card mb-6 bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-primary/20">
            <div className="flex items-center space-x-3 mb-4">
              <BookOpen className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-bold text-gray-800">{currentModule.title}</h2>
            </div>

            <div className="prose prose-sm max-w-none">
              <div
                className="text-gray-700 leading-relaxed whitespace-pre-line"
                dangerouslySetInnerHTML={{ __html: currentModule.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}
              />
            </div>
          </div>

          {/* Exercise Prompt */}
          <div className="card bg-yellow-50 border-2 border-yellow-200">
            <div className="flex items-center space-x-2 mb-3">
              <Lightbulb className="w-5 h-5 text-yellow-600" />
              <h3 className="font-bold text-gray-800">Your Challenge:</h3>
            </div>
            <p className="text-gray-700">{currentModule.exercise.prompt}</p>
          </div>
        </div>
      </div>

      {/* RIGHT HALF: Interactive Arena */}
      <div className="w-1/2 flex flex-col bg-gray-50">
        {/* Code Editor Section */}
        <div className="flex-1 border-b-2 border-gray-200">
          <div className="bg-gray-800 text-white px-4 py-2 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Code className="w-5 h-5" />
              <span className="font-semibold">Code Editor</span>
            </div>
            <button
              onClick={runCode}
              className="bg-green-500 hover:bg-green-600 px-4 py-1 rounded flex items-center space-x-2"
            >
              <Play className="w-4 h-4" />
              <span>Run Code</span>
            </button>
          </div>

          <Editor
            height="50%"
            defaultLanguage="python"
            value={code}
            onChange={(value) => setCode(value || '')}
            theme="vs-dark"
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              lineNumbers: 'on',
              scrollBeyondLastLine: false,
            }}
          />

          {/* Output Panel */}
          <div className="bg-gray-900 text-gray-100 p-4 h-32 overflow-y-auto">
            <div className="text-sm font-mono whitespace-pre-wrap">
              {output || '// Output will appear here...'}
            </div>
          </div>
        </div>

        {/* AI Chat Section */}
        <div className="flex-1 flex flex-col">
          <div className="bg-primary text-white px-4 py-2 flex items-center space-x-2">
            <Mic className="w-5 h-5" />
            <span className="font-semibold">AI Socratic Tutor</span>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white">
            {chatMessages.map((msg, index) => (
              <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-lg ${
                  msg.role === 'user'
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  <div className="text-sm whitespace-pre-line"
                    dangerouslySetInnerHTML={{ __html: msg.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="border-t-2 border-gray-200 p-4 bg-white">
            <div className="flex space-x-2">
              <button
                onClick={toggleVoiceInput}
                className={`p-3 rounded-lg transition-all ${
                  isListening ? 'bg-red-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <Mic className="w-5 h-5" />
              </button>

              <input
                type="text"
                value={userMessage}
                onChange={(e) => setUserMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Ask me anything about this concept..."
                className="flex-1 px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary focus:outline-none"
              />

              <button
                onClick={sendMessage}
                className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition-all"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Next Button */}
          <div className="p-4 bg-gray-50 border-t-2 border-gray-200">
            <button
              onClick={handleNext}
              className="btn-primary w-full flex items-center justify-center space-x-2"
            >
              <span>{currentModuleIndex < modules.length - 1 ? 'Next Module' : 'Complete & Review'}</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LearningPlayground
