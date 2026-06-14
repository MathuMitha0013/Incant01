# 🪄 INCANT — Where Prompts Become Spells

> **Agents League Hackathon · Creative Apps Track · GitHub Copilot**

A gamified Prompt Engineering learning platform that feels like **Duolingo meets a magical academy**. Users progress through 16 challenge stages on a winding adventure map, writing AI prompts (incantations) that are evaluated in real-time by Google Gemini.

---

## ✨ Features

- **16 Challenge Stages** — From Beginner to Master, covering 15 prompt engineering skills
- **SVG Adventure Map** — Winding path with animated nodes (completed ✓, current 💫, locked 🔒)
- **Gemini AI Evaluation** — 5-dimension scoring: Clarity, Context, Constraints, Structure, Completeness
- **Foundry IQ Hints** — Grounded mentor hints (graceful fallback if not configured)
- **Celebration Screen** — Canvas confetti + XP count-up animation
- **XP & Leveling** — Every 500 XP = 1 level, streak tracking, skill mastery bars
- **Character Selection** — Wizard 🧙 or Witch 🧙‍♀️ + 9 Spirit Seals
- **Google OAuth** — Sign in with Google or email/password

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- Gemini API key (optional — demo mode active without it)

### 1. Clone and install

```bash
# Install client dependencies
cd client && npm install

# Install server dependencies
cd ../server && npm install
```

### 2. Configure environment

```bash
cd server
cp .env.example .env
# Edit .env with your values (see below)
```

### 3. Run development servers

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev
```

App runs at: http://localhost:5173

---

## 🔑 Environment Variables

Edit `server/.env`:

| Variable | Required | Description |
|---|---|---|
| `MONGODB_URI` | Yes | MongoDB Atlas URI or leave empty for local |
| `JWT_SECRET` | Yes | Random secret string (min 32 chars) |
| `GEMINI_API_KEY` | Recommended | Google AI Studio API key for real evaluation |
| `GOOGLE_CLIENT_ID` | Optional | For Google OAuth sign-in |
| `GOOGLE_CLIENT_SECRET` | Optional | For Google OAuth sign-in |
| `FOUNDRY_IQ_API_KEY` | Optional | Foundry IQ knowledge base (hints use fallback if absent) |

**Without Gemini API key:** The app runs in demo mode with randomized mock scores.

**Without MongoDB URI:** Connects to `mongodb://localhost:27017/incant` (local MongoDB).

---

## 🏗️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite + Tailwind CSS + Framer Motion |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + Passport.js (Google OAuth 2.0) |
| AI Evaluation | Google Gemini API |
| Knowledge Layer | Foundry IQ (hints, rubrics) |

---

## 📁 Project Structure

```
incant/
├── client/          # React frontend (Vite)
│   └── src/
│       ├── components/
│       │   ├── ui/          # ParticleBackground, ProgressBar, Badge, XPToast
│       │   ├── auth/        # LoginForm, SignupForm
│       │   ├── map/         # AdventureMap (SVG winding path)
│       │   ├── challenge/   # ChallengePanel, IncantConsole, EvaluationResult, CelebrationScreen, HintDrawer
│       │   └── dashboard/   # ProfileSidebar
│       ├── pages/           # WelcomePage, AuthPage, OnboardingPage, MapPage, ChallengePage
│       ├── context/         # AuthContext
│       ├── services/        # api.js, authService, challengeService, userService
│       └── data/            # stages.js (16 stages + 9 seals)
└── server/          # Express backend
    ├── config/      # db.js, passport.js
    ├── models/      # User.js (Mongoose schema)
    ├── routes/      # auth.js, challenge.js, user.js
    ├── controllers/ # authController, challengeController, userController
    ├── services/    # geminiService.js, foundryIQService.js
    ├── middleware/  # authMiddleware.js
    └── app.js       # Entry point
```

---

## 🎮 Demo Flow (Hackathon Judges)

1. **Welcome** → Particle background + "Where Prompts Become Spells"
2. **Sign Up** → Create account or use Google OAuth
3. **Onboarding** → Select Witch/Wizard, choose Spirit Seal (e.g. AI Dragon 🐉), enter mage name
4. **Tutorial** → 3-step walkthrough
5. **Adventure Map** → Winding SVG path, completed (green ✓), current (pulsing purple), locked (gray 🔒)
6. **Start Challenge** → Click Knowledge Grove (Stage 1)
7. **Type weak prompt** → Submit → Low score, Alchemical Corrections shown
8. **Request hint** → "Mentor Sage guidance from Foundry IQ"
9. **Type better prompt** → High score, Cosmic Strengths shown
10. **Celebration** → Canvas confetti + "+120 XP" count-up
11. **Back to map** → Stage now green with ✓

---

## 🚀 Deployment

**Frontend (Vercel):**
```bash
cd client && npm run build
# Deploy dist/ to Vercel
```

**Backend (Render):**
- Connect GitHub repo → Auto-deploy from `server/` directory
- Set environment variables in Render dashboard

---

Built with 🧙 Google Gemini · Foundry IQ · MERN Stack · GitHub Copilot
