# VibeCode — Learn AI Coding Through Play

A fun, gamified web platform where kids aged 10–15 learn **vibe coding**: describe what you want, AI builds it, and you remix and level up!

## Tech Stack

- **Next.js 16** (App Router)
- **React 19** + TypeScript
- **Tailwind CSS v4**
- **Framer Motion** for animations
- **Node.js API Routes**

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

| Route          | Description                                    |
| -------------- | ---------------------------------------------- |
| `/`            | Home — hero, features, trending projects       |
| `/playground`  | AI Playground — chat + live code preview        |
| `/challenges`  | Gamified coding missions with XP rewards       |
| `/create`      | Game Builder — pick a template, customize, play |
| `/remix`       | Browse and remix other kids' projects          |
| `/profile`     | User profile, badges, completed challenges     |
| `/leaderboard` | Weekly/monthly/all-time rankings               |

## API Routes

| Endpoint          | Methods    | Description                  |
| ----------------- | ---------- | ---------------------------- |
| `/api/ai`         | POST       | AI code generation (placeholder) |
| `/api/challenges` | GET, POST  | List/complete challenges     |
| `/api/projects`   | GET, POST  | List/create projects         |
| `/api/user`       | GET, POST  | User profile and XP          |

## Project Structure

```
src/
├── app/                   # Next.js App Router pages
│   ├── api/               # API routes
│   ├── challenges/        # Challenge missions page
│   ├── create/            # Game builder page
│   ├── leaderboard/       # Rankings page
│   ├── playground/        # AI playground page
│   ├── profile/           # User profile page
│   ├── remix/             # Browse & remix projects
│   ├── layout.tsx         # Root layout with navbar
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles & Tailwind
├── components/            # Shared React components
│   ├── BadgeDisplay.tsx   # Badge grid with tooltips
│   ├── CodeBuddy.tsx      # AI mascot character
│   ├── CodePreview.tsx    # Sandboxed iframe code runner
│   ├── Navbar.tsx         # Responsive navigation
│   ├── ProjectCard.tsx    # Project display card
│   ├── XPBar.tsx          # Animated XP progress bar
│   └── XPPopup.tsx        # XP award animation
└── lib/                   # Data & business logic
    ├── ai-helper.ts       # AI abstraction layer
    ├── gamification.ts    # XP, levels, badges logic
    ├── mock-data.ts       # Sample data & templates
    ├── store.ts           # Client-side state (localStorage)
    └── types.ts           # TypeScript type definitions
```

## Core Features

- **AI Playground** — Chat interface with prompt suggestions, code generation, live preview, "Explain", "Fix", and "Make Cooler" actions
- **Game Builder** — Template-based game creation (Snake, Flappy Bird, Clicker, etc.) with AI customization
- **Challenge System** — Beginner/Intermediate/Advanced missions with XP rewards and hint system
- **Remix Lab** — Browse, search, filter, and fork community projects
- **Gamification** — XP, 20 levels, 12 badges, daily streaks, leaderboard
- **CodeBuddy** — AI mascot that gives hints, celebrates success, and guides learning
- **Safety** — Sandboxed code preview, no public chat, filtered content

## Connecting a Real LLM

Replace the mock functions in `src/lib/ai-helper.ts` with actual API calls to your LLM provider (OpenAI, Anthropic, etc.). The interface is already abstracted:

```typescript
generateCode(prompt: string): Promise<{ code: string; explanation: string }>
explainCode(code: string): Promise<string>
fixCode(code: string): Promise<{ code: string; explanation: string }>
improveCode(code: string): Promise<{ code: string; explanation: string }>
```
