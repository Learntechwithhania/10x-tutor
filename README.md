# 10xTutor - AI-Powered Adaptive Learning Platform

> Transform learning through personalized AI tutoring, Socratic methodology, and cognitive science

[![Tech Stack](https://img.shields.io/badge/React-18.2-blue)](https://reactjs.org/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)
[![AI Powered](https://img.shields.io/badge/AI-Claude-purple)](https://www.anthropic.com/)

## Overview

**10xTutor** is an innovative adaptive learning platform that combines AI-powered personalization with proven learning methodologies like the Feynman Technique, Socratic questioning, and spaced repetition to deliver a truly **10x learning experience**.

### Why "10x"?

Traditional learning platforms offer generic content. 10xTutor provides:
- **10x Personalization**: AI analyzes your cognitive style and adapts content
- **10x Engagement**: Interactive split-screen workspace with live coding
- **10x Retention**: Spaced repetition based on the forgetting curve
- **10x Speed**: Learn faster through Socratic dialogue and immediate feedback

---

## Features

### Phase 1: Intelligent Onboarding
- **Dynamic Skill Picker**: Visual cards with 8+ skills across programming, science, arts, and business
- **Cognitive Profiling**: Personalized setup based on:
  - Daily time availability (10, 30, 60 mins)
  - Preferred learning medium (Text/Analogy, Video/Diagram, Audio/Socratic)

### Phase 2: Adaptive Diagnostic
- **Zero-Stress Baseline Quiz**: 3 Socratic questions to determine cognitive level
- **Persona Analysis**: AI categorizes learners as:
  - 🎨 Intuitive Learner (pattern recognition, creative thinking)
  - 🔧 Practical Explorer (hands-on, experimental)
  - 🧠 Analytical Thinker (systematic, theoretical)

### Phase 3: Interactive Learning Playground
**The Core Innovation**: Split-screen workspace

#### Left Half: Dynamic Concept Deck
- Feynman Technique-based explanations
- Real-world analogies
- High-contrast visual cards
- Progressive concept unlocking

#### Right Half: AI Conversation & Action Arena
- **Monaco Code Editor**: VS Code-like coding experience
- **Real-time Execution**: Instant feedback on code
- **Socratic AI Chat**: Voice/text input for questions
- **Contextual Guidance**: AI adapts to learning style

### Phase 4: Mastery Verification
- **Socratic Assessment**: Explain concepts in your own words
- **Knowledge Graph**: Visual progress with node-link structure
- **Spaced Repetition Engine**:
  - SM-2 algorithm implementation
  - Forgetting curve optimization
  - Automatic review scheduling

---

## Architecture

### Tech Stack

#### Frontend
```
React 18.2          → Component-based UI
TypeScript          → Type-safe development
Tailwind CSS        → Utility-first styling
Zustand            → Lightweight state management
React Router       → Navigation
```

#### Interactive Components
```
Monaco Editor      → Professional code editor
React Flow         → Interactive knowledge graphs
Web Speech API     → Voice input/output
Recharts          → Progress visualization
```

#### Backend
```
Node.js + Express  → API server
Claude API         → AI-powered tutoring
PostgreSQL         → User data & progress (future)
```

### System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     USER INTERFACE                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ Skill Picker │→ │Profile Setup │→ │   Baseline   │      │
│  └──────────────┘  └──────────────┘  │   Challenge  │      │
│                                       └──────┬───────┘      │
│                    ┌─────────────────────────┘              │
│                    ↓                                         │
│  ┌─────────────────────────────────────────────────┐        │
│  │     LEARNING PLAYGROUND (Split Screen)          │        │
│  │  ┌─────────────────┐ ┌─────────────────────┐   │        │
│  │  │ Concept Deck    │ │  Interactive Arena  │   │        │
│  │  │ - Analogies     │ │  - Code Editor      │   │        │
│  │  │ - Visual Cards  │ │  - AI Chat          │   │        │
│  │  │ - Feynman Style │ │  - Voice Input      │   │        │
│  │  └─────────────────┘ └─────────────────────┘   │        │
│  └─────────────────────────────────────────────────┘        │
│                    ↓                                         │
│  ┌──────────────────────┐  ┌──────────────────────┐        │
│  │ Socratic Feedback    │→ │  Knowledge Graph     │        │
│  │ - Concept Check      │  │  - Visual Progress   │        │
│  │ - Retention Score    │  │  - Spaced Repetition │        │
│  └──────────────────────┘  └──────────────────────┘        │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                    AI BACKEND LAYER                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │Persona       │  │  Socratic    │  │   Spaced     │      │
│  │Classification│  │  Dialogue    │  │  Repetition  │      │
│  │  Engine      │  │   Engine     │  │   Scheduler  │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
```

---

## Installation & Setup

### Prerequisites
```bash
Node.js >= 18.0.0
npm >= 9.0.0
```

### Quick Start

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/10x-tutor.git
cd 10x-tutor
```

2. **Install frontend dependencies**
```bash
npm install
```

3. **Install backend dependencies**
```bash
cd server
npm install
cd ..
```

4. **Set up environment variables**
```bash
cp .env.example .env
# Add your Claude API key to .env (optional for demo)
```

5. **Run the application**

**Terminal 1 - Frontend:**
```bash
npm run dev
```

**Terminal 2 - Backend (optional):**
```bash
npm run server
```

6. **Open in browser**
```
http://localhost:3000
```

---

## User Flow Walkthrough

### Step 1: Select Your Learning Goal
- Browse through 8+ skill categories
- Search for specific topics
- Filter by difficulty (Beginner/Intermediate/Advanced)

### Step 2: Personalize Your Profile
- Enter your name
- Choose daily time commitment
- Select preferred learning style

### Step 3: Complete Baseline Assessment
- Answer 3 Socratic questions
- No stress, no grades
- AI analyzes your responses

### Step 4: View Your Cognitive Persona
- Discover your learning type
- See your strengths
- Get personalized learning approach

### Step 5: Enter Learning Playground
**Left Panel**: Read concepts with analogies
**Right Panel**:
  - Write code in Monaco Editor
  - Ask AI tutor questions
  - Get instant feedback

### Step 6: Verify Understanding
- Explain concepts in your own words
- Get AI-powered feedback
- Identify areas for improvement

### Step 7: Track Progress
- View knowledge graph
- Check spaced repetition schedule
- See retention scores

---

## Innovation Highlights

### 🎯 Cognitive Persona Classification
```javascript
Algorithm:
1. Analyze baseline quiz answers
2. Extract keywords and patterns
3. Score based on:
   - Word count (detail level)
   - Keyword matches (concept understanding)
   - Response style (analytical vs intuitive)
4. Classify into persona category
5. Adapt all future content
```

### 🧠 Socratic Dialogue Engine
```javascript
Instead of:
"A variable stores a value"

10xTutor asks:
"Think of variables like labeled boxes.
If you had a box labeled 'age', what would you put in it?
Why is the label important?"
```

### 📊 Spaced Repetition System
```javascript
Based on Ebbinghaus Forgetting Curve:
- Review after 1 day (initial)
- Review after 3 days (if recalled)
- Review after 7 days (if recalled)
- Review after 14 days (if recalled)

Dynamic adjustment based on performance
```

### ⚡ Real-time Code Validation
```javascript
Validates:
- Syntax correctness
- Concept application
- Best practices
- Provides instant feedback
```

---

## Judges Presentation Template

### Slide 1: Problem Statement
**Current Learning Platforms:**
- Generic, one-size-fits-all content
- Low engagement, high dropout rates
- No personalization
- Poor retention (70% forgotten in 24 hours)

**Our Solution: 10xTutor**
- AI-powered cognitive profiling
- Socratic methodology
- Interactive split-screen workspace
- Spaced repetition for 10x retention

---

### Slide 2: Innovation Matrix

| Step | Platform UI/Screen | Algorithm Logic | 10x Innovation |
|------|-------------------|-----------------|----------------|
| 01 | Baseline Diagnostic | Text classification + keyword parsing | Identifies psychological cognitive level in 3 questions |
| 02 | Feynman Split Space | Structural prompt constraints + dual layouts | Simplifies complex concepts through analogies |
| 03 | Interactive Arena | Real-time code parser + Monaco Editor | Learn by doing with AI guidance |
| 04 | Knowledge Graph | Progressive path tracing + SM-2 algorithm | Spaced repetition reduces forgetting by 80% |

---

### Slide 3: Competitive Advantages

**vs Duolingo:**
- Deeper personalization (cognitive persona)
- Socratic dialogue (not just MCQs)
- Real-time coding (not just flashcards)

**vs Coursera:**
- Adaptive learning paths (not fixed courses)
- Interactive workspace (not just videos)
- Spaced repetition built-in

**vs Khan Academy:**
- AI tutor conversations (not just practice)
- Cognitive profiling (not generic)
- Split-screen workflow (not linear)

---

### Slide 4: Market Potential

**Target Users:**
- Students (K-12, college)
- Career switchers (learning new skills)
- Professionals (upskilling)

**Market Size:**
- Global e-learning: $375B by 2026
- Adaptive learning: $5.8B by 2025
- Our niche: Personalized AI tutoring

**Monetization:**
- Freemium model (basic free, premium paid)
- B2B (schools, companies)
- Skill-specific subscriptions

---

## Future Enhancements

### Phase 5: Advanced Features
- [ ] Multi-language support
- [ ] Video-based learning modules
- [ ] Peer collaboration rooms
- [ ] Gamification with leaderboards
- [ ] Mobile app (React Native)
- [ ] Offline mode support

### Phase 6: AI Improvements
- [ ] Real-time voice tutoring
- [ ] Computer vision for handwritten notes
- [ ] Emotion detection for engagement
- [ ] Multi-modal learning paths

### Phase 7: Platform Expansion
- [ ] Marketplace for custom courses
- [ ] Teacher/mentor dashboard
- [ ] Analytics for schools
- [ ] API for third-party integrations

---

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

### Development Workflow
```bash
1. Fork the repository
2. Create feature branch: git checkout -b feature/amazing-feature
3. Commit changes: git commit -m 'Add amazing feature'
4. Push to branch: git push origin feature/amazing-feature
5. Open Pull Request
```

---

## License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file.

---

## Acknowledgments

- **Feynman Technique**: Richard Feynman's learning methodology
- **Socratic Method**: Ancient Greek philosophical approach
- **Spaced Repetition**: Piotr Wozniak's SM-2 algorithm
- **Ebbinghaus Curve**: Hermann Ebbinghaus's forgetting research
- **Monaco Editor**: Microsoft's VS Code editor component
- **React Flow**: Node-based UI library

---

## Contact & Support

- **Email**: support@10xtutor.com
- **Twitter**: [@10xTutor](https://twitter.com/10xtutor)
- **Discord**: [Join our community](https://discord.gg/10xtutor)

---

## Demo Video

[🎥 Watch Full Demo](https://youtu.be/demo-link)

---

**Built with ❤️ for learners worldwide**

*Making education 10x more effective, one student at a time.*
