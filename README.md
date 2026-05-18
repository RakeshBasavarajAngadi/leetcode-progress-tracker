# 🚀 LeetTracker — Smart LeetCode Progress Dashboard

LeetTracker is a high-performance, premium SaaS-like progress dashboard engineered for competitive programmers and software engineers. It overhauls the experience of solved-problem logging into a beautifully responsive, gamified analytics station resembling top-tier developer tools like **Linear**, **GitHub**, and **Notion**.

Built on **React 19**, **Vite 8**, **Tailwind CSS v4**, and **Firebase 12**, LeetTracker offers an interactive analytical breakdown, gamified achievements, smart problem recommendations, and automated streak tracking with cloud synchronization.

---

## 🗺️ System Architecture

Our newly optimized codebase separates display layers, state context layers, custom hooks, utility structures, and backend data layers into clean modular partitions.

```mermaid
graph TD
    App([Vite/React App]) --> ProtectedRoute[Protected Route Shield]
    ProtectedRoute --> MainLayout[Glass Panel Sidebar Outer Layout]
    MainLayout --> Outlet[React Router V7 Outlet]
    
    Outlet --> Dashboard[Smart Dashboard Page]
    Outlet --> AddProblem[Form Add/Edit Problem]
    Outlet --> RevisionList[Revision Bookmarking Station]
    Outlet --> Profile[SaaS Settings Page]
    
    Dashboard --> StreakWidget[Streak Tracker Widget]
    Dashboard --> GoalProgress[Milestone Circular Progress]
    Dashboard --> DifficultyChart[Pie breakdown]
    Dashboard --> TopicChart[Bar breakdown]
    
    App --> AuthProvider[Auth State Context]
    App --> ProblemProvider[Problem CRUD State Context]
    
    ProblemProvider --> useAnalytics[useAnalytics Derived Stats Hook]
    ProblemProvider --> FirebaseService[Decoupled Firebase Service Layer]
    FirebaseService --> Firestore[(Firestore Database)]
```

---

## 💎 Premium Features

### 📊 Comprehensive Analytics & Insights
- **Difficulty Breakdown**: Color-coded, memoized SVG pie charts illustrating Easy, Medium, and Hard solve distributions.
- **Topic Analytics**: Auto-grouped bar graphs highlighting practicing domains (e.g., Arrays, Trees, Dynamic Programming).
- **Weekly Trend & Heatmaps**: Interactive area charts representing daily solve cycles, plus a GitHub-style 6-month calendar heatmap.

### 🔥 Smart Gamification & Streaks
- **Streak Tracker**: Real-time counter detailing your current streak, longest streak, and auto-generated alerts when a streak is in danger of being missed.
- **Achievement Badges**: Standardized gamification engine awarding Bronze, Silver, Gold, and Platinum badges based on difficulty counts, cumulative solves, and streak metrics.
- **Milestone Celebration**: Immersive visual celebratory overlays with animated screen-confetti bursts when crossing solve boundaries (10, 25, 50, 100, 200, 500).

### 🧠 Intelligent Problem Recommendations
- **AI-Powered Recommendation Engine**: Proposes specific, high-frequency LeetCode questions targeting unexplored topics, weak areas, or custom review questions dynamically derived from your solved profile.
- **Daily Challenge Tracker**: Generates a daily unsolved question to maintain steady practice consistency.

### 📅 Advanced Revision Bookmarking
- **Custom Revision List**: Bookmark questions directly from your dashboard or manual inputs for quick review.
- **Priority Classifiers**: Assign High, Medium, or Low priority states with customizable status switches and quick-action filters.

---

## 📂 Project Directory Structure

```text
├── public/                 # Static asset definitions (favicons, SVG badges)
├── src/
│   ├── components/         # Modular visual UI components
│   │   ├── charts/         # Memoized SVG Recharts (Difficulty, Topic, Activity)
│   │   ├── ui/             # Atomic, reusable UI primitives (Button, Input, Card, Badge, etc.)
│   │   ├── widgets/        # Premium panels (Streak, Goals, Recommendations, Contests)
│   │   ├── ErrorBoundary.jsx # Core safety wrappers mapping fallback frames
│   │   └── LazyWrapper.jsx  # Intersection-Observer powered widget lazy loaders
│   ├── context/            # Global context state controllers
│   │   ├── AuthContext.jsx # Handles Firebase Auth logic & profiles
│   │   ├── ProblemContext.jsx # Synchronizes problems state, statistics, and targets
│   │   ├── SettingsContext.jsx # LocalStorage Compact modes, animation, & notifications
│   │   └── ThemeContext.jsx # Real-time dark/light CSS variables appender
│   ├── hooks/              # Custom React logic hooks
│   │   ├── useAnalytics.js # Derived metrics & streak calculations
│   │   └── useUtilHooks.js # requestAnimationFrame counters & lazy load handles
│   ├── pages/              # Main route assemblies
│   │   ├── AddProblem.jsx  # Validation-controlled logging forms
│   │   ├── Dashboard.jsx   # Core analytic widget grid
│   │   ├── Profile.jsx     # High-fidelity tabbed settings panel
│   │   └── RevisionList.jsx# Bookmark prioritization queue
│   ├── services/           # Decoupled backend integrations
│   │   └── firebaseService.js # Firestore transaction methods
│   ├── utils/              # Pure computational helpers
│   │   ├── achievements.js # Unlock evaluations and tier mappings
│   │   ├── recommendations.js # Problem pool and recommendation selectors
│   │   └── storage.js      # Robust localStorage safety routines
│   ├── App.jsx             # React-Router setup & layout bindings
│   ├── firebase.js         # Firebase initialize configs
│   ├── index.css           # Tailwind v4 directives and theme variables
│   └── main.jsx            # Application mount binding
├── vercel.json             # Vercel client-side routing configs
├── vite.config.js          # Advanced Rollup chunking rules
└── .env                    # Environment key placeholders
```

---

## ⚙️ Local Development Setup

To initialize LeetTracker on your local system:

### 1. Clone the workspace and Install Dependencies
Ensure you have Node.js 18+ installed on your computer.
```bash
npm install
```

### 2. Configure Firebase Environment Variables
Create a `.env` file in the root directory (or use the pre-configured placeholders):
```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```
> 💡 *Note: If no Firebase credentials are provided, LeetTracker automatically falls back to an isolated LocalStorage mode, allowing fully featured local testing without cloud setup.*

### 3. Run Developer Environment
```bash
npm run dev
```

### 4. Build Production Bundle
```bash
npm run build
```

---

## 🗄️ Firestore Database Schema

When cloud integration is activated, LeetTracker sets up the following light and normalized document collections:

### 1. `users` Collection
- **Path**: `users/{userId}`
- **Properties**:
  ```json
  {
    "targetGoal": 150,
    "goals": {
      "daily": 3,
      "weekly": 15,
      "monthly": 50
    }
  }
  ```

### 2. `problems` Collection
- **Path**: `problems/{problemId}`
- **Properties**:
  ```json
  {
    "userId": "firebase_auth_user_uid",
    "name": "Two Sum",
    "difficulty": "Easy",
    "topic": "Arrays",
    "date": "2026-05-18"
  }
  ```

---

## ⚡ Production & Code-Splitting Optimizations

To ensure instant load times and lightweight network footprints, the application utilizes Rollup manual chunk configurations inside `vite.config.js`.

During compilation, Vite splits third-party packages into individual browser-cacheable chunks:
- **`vendor-core`**: React frameworks (`react`, `react-dom`, `react-router-dom`)
- **`vendor-charts`**: Layout graphics (`recharts`, `d3`)
- **`vendor-firebase`**: Database utilities (`firebase/auth`, `firebase/firestore`)
- **`vendor-icons`**: Graphic nodes (`lucide-react`)
- **`vendor-date`**: Chronological formatters (`date-fns`)

This eliminates massive, single-file bundle loads and yields **A+ loading performance** on major validation frameworks.

---

## 🚀 Deployment

LeetTracker is pre-configured for instant deployment on **Vercel**:
1. Push your refactored repository to GitHub.
2. Link the repository to your Vercel Dashboard.
3. Define the VITE_FIREBASE environment keys in the Vercel Settings panel.
4. Deploy! The pre-configured `vercel.json` rewrite directives will automatically handle React Router's single-page-application (SPA) client routes.
