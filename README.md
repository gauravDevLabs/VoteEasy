<p align="center">
  <img src="https://img.icons8.com/fluency/96/vote.png" alt="VoteEasy Logo" width="80"/>
</p>

<h1 align="center">VoteEasy</h1>
<p align="center">
  <strong>Your AI-powered guide to understanding the election process</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-blue?logo=react" alt="React 19"/>
  <img src="https://img.shields.io/badge/Vite-8-purple?logo=vite" alt="Vite 8"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-blue?logo=tailwindcss" alt="Tailwind"/>
  <img src="https://img.shields.io/badge/Groq_AI-LLaMA_3.3-orange?logo=meta" alt="Groq AI"/>
  <img src="https://img.shields.io/badge/Express-5-green?logo=express" alt="Express 5"/>
</p>

---

## 📌 Problem Statement

> **Election Process Education** — Create an assistant that helps users understand the election process, timelines, and steps in an interactive and easy-to-follow way.

## 💡 What is VoteEasy?

VoteEasy is an interactive web application that educates users about the election process through:

- **Step-by-Step Guide** — A visual walkthrough of the 4 key phases: Registration → Campaign → Voting → Results
- **AI-Powered Chat** — Ask any election-related question and get clear, simple answers powered by Groq's LLaMA 3.3 70B model
- **Interactive Quiz** — Test your knowledge with 10 multiple-choice questions and instant feedback
- **FAQ Section** — Quick answers to the most common voting questions
- **Timeline View** — Understand when each phase happens and what to expect

## 🎯 Target Users

- 🗳️ **First-time voters** who need guidance on how to participate
- 🎓 **Students** learning about democracy and civic engagement
- 🌍 **General public** seeking clear, non-partisan election information

## ✨ Key Features

| Feature | Description |
|---------|-------------|
| 🤖 **AI Chat Assistant** | Ask anything about elections — powered by Groq AI (LLaMA 3.3 70B) |
| 📋 **Step-by-Step Guide** | Interactive cards explaining each phase of the election process |
| ⏱️ **Timeline View** | Visual timeline showing when each phase occurs |
| 📝 **Interactive Quiz** | 10 MCQs with explanations to test your knowledge |
| ❓ **FAQ Section** | 8 frequently asked questions with accordion UI |
| 🌓 **Dark Neumorphism** | Premium dark neumorphic design with soft shadows and glows |
| 📱 **Responsive Design** | Works on desktop, tablet, and mobile |
| ✨ **Smooth Animations** | Framer Motion animations throughout |
| 🦴 **Loading Skeletons** | Shimmer skeleton screens for smooth page transitions |
| 💡 **Onboarding Tooltip** | First-visit tooltip guide showing how to use the app |

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19 + Vite 8 |
| **Styling** | Tailwind CSS 3.4 |
| **Animations** | Framer Motion |
| **Icons** | Lucide React |
| **Backend** | Node.js + Express 5 |
| **AI** | Groq API (LLaMA 3.3 70B Versatile) |
| **Routing** | React Router DOM 6 |

## 📁 Project Structure

```
VoteEasy/
├── index.html              # Entry HTML
├── vite.config.js          # Vite configuration with API proxy
├── tailwind.config.js      # Tailwind custom theme
├── package.json
├── .env                    # API keys (not committed)
├── .env.example            # Template for environment variables
├── server/
│   └── index.js            # Express backend with Groq AI integration
└── src/
    ├── main.jsx            # React entry point
    ├── App.jsx             # Router setup
    ├── index.css           # Global styles + Tailwind components
    ├── components/
    │   ├── Layout.jsx      # Page layout wrapper
    │   └── Navbar.jsx      # Navigation bar with neumorphic styling
    ├── context/
    │   └── ThemeContext.jsx # Dark mode state management
    ├── data/
    │   └── electionData.js # Election steps, FAQs, quiz questions
    └── pages/
        ├── LandingPage.jsx # Welcome page with hero section
        ├── HomePage.jsx    # Dashboard with search, timeline, FAQ
        ├── GuidePage.jsx   # Step-by-step election guide
        ├── ChatPage.jsx    # AI chat interface
        └── QuizPage.jsx    # Interactive quiz
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ installed
- **Groq API key** (get one free at [console.groq.com](https://console.groq.com))

### Installation

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd PromptWars-Project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your Groq API key:
   ```
   GROQ_API_KEY=your_groq_api_key_here
   ```

4. **Start the backend server**
   ```bash
   npm run server
   ```

5. **Start the frontend (in a new terminal)**
   ```bash
   npm run dev
   ```

6. **Open in browser**
   ```
   http://localhost:5173
   ```

> **Note:** The app works without an API key using intelligent static responses. Adding a Groq API key enables real AI-powered conversations.

## 📱 User Flow

```
Landing Page → Home Page → Guide / Chat / Quiz
     |              |
     |         Search bar (routes to Chat)
     |         Quick action cards
     |         Timeline overview
     |         FAQ accordion
     |
     └── "Get Started" button
```

## 📸 Pages Overview

1. **Landing Page** — Hero section with animated branding and CTA buttons
2. **Home Page** — Central hub with search, quick actions, timeline, and FAQs
3. **Guide Page** — Interactive step-by-step election process walkthrough
4. **Chat Page** — AI-powered conversational assistant with markdown rendering
5. **Quiz Page** — 10 MCQs with progress tracking and score summary

## 🤖 AI Integration

VoteEasy uses **Groq's LLaMA 3.3 70B Versatile** model through their OpenAI-compatible API:

- **Fast inference** — Groq provides ultra-fast AI responses
- **Non-partisan** — System prompt ensures neutral, educational responses
- **Graceful fallback** — If the API is unavailable, curated static responses cover key topics
- **Context-aware** — Maintains conversation history for follow-up questions

## 🎨 Design Highlights

- **Dark Neumorphism** — Soft raised/inset shadows creating a premium 3D "clay" aesthetic
- **Custom color palette** built around deep indigo `#1a1a2e` base with indigo/cyan accents
- **Inter font** from Google Fonts
- **Smooth animations** on page transitions and interactions (Framer Motion)
- **Gradient accents** and glow effects for visual hierarchy
- **Custom scrollbar** styling matching the dark theme
- **Responsive** layout with mobile navigation
- **Loading skeletons** for polished page transition UX
- **Onboarding tooltip** for first-time visitors
- **Neumorphic footer** with quick links and branding

## 📄 License

This project was built for a hackathon. Feel free to use and modify.

---

<p align="center">
  Built with ❤️ for democracy education — <strong>VoteEasy 2026</strong>
</p>
