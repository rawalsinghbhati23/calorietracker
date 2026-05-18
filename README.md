# Daily Calorie Tracker

A lightweight, self-contained daily nutrition and calorie tracking web application. Built using **React**, **Vite**, and **Vanilla CSS**, the app provides day-by-day food logging, localized profile-based calorie recommendations, and responsive data visualizations.

## 📋 Project Overview

The goal of this project was to build a highly responsive, zero-latency calorie tracking client that runs entirely in the browser. It helps users manage their daily dietary targets without relying on a heavy backend. It features personal recommendations based on age and gender standard tables, tracks actual meal-type splits (Breakfast, Lunch, Dinner, Snack), and persists all data locally.

---

## ✨ Core Features & Highlights

- **Day-by-Day Navigation**: Includes a date selector to log and view history for any specific day. Legacy logs without dates automatically fall back gracefully.
- **Personalized Targets**: A profile modal collects age and gender, calculating daily calorie ceilings against USDA and ICMR standard datasets.
- **Progress Tracking & Analytics**:
  - A custom inline SVG progress ring shows the daily percentage consumed.
  - Interactive **Recharts** doughnut chart breaks down calorie shares visually.
  - Recommended vs. Consumed benchmarks display a color-coded progress bar per meal type (based on a 25/35/30/10 split rule).
- **Smooth CRUD Workflow**: Add, edit, or delete items instantly. Editing auto-scrolls to the form and fills the details. Deletions have a custom slide-out CSS animation delay.
- **Dark/Light Theme Toggle**: Full system theme support driven entirely by CSS custom properties (variables) that adapt instantly and persist across sessions.
- **Toast Notifications**: Built-in, color-coded feedback notifications for additions, updates, deletions, and profile saves.
- **Complete Persistence**: Automatically syncs meals, theme preferences, and user profile data to `localStorage`.

---

## 🛠️ Tech Stack & Architecture Decisions

### 1. React + Vite
- **Why**: React allows for highly modular, state-driven components (like `StatsBar`, `Charts`, `MealCard`). Vite was chosen over Create React App (CRA) for near-instantaneous hot-module replacement (HMR) and fast build times using native ES modules.

### 2. Pure CSS Custom Properties (Vanilla CSS)
- **Why**: Instead of introducing Tailwind CSS or CSS-in-JS libraries which increase bundle sizes, I wrote custom CSS variables (`index.css` & `App.css`). This keeps the app extremely fast, allows for seamless light/dark mode transitions, and keeps the styling logic close to the DOM.

### 3. Data Visualization via Recharts
- **Why**: Recharts provides responsive, React-friendly SVG charts. I built a custom glassmorphism tooltip component to overlay meal data beautifully without breaking the visual design.

### 4. Modular Code Structure
- **Why**: Components are decoupled (e.g., `DaySelector` deals strictly with dates, `calorieStandards` handles guidelines calculation). This makes it easy to add new utility features (e.g., macro tracking or PDF exports) later.

---

## 📂 Directory Map

```text
src/
├── components/
│   ├── AddMealForm.jsx  # Form handling addition & editing states
│   ├── Charts.jsx       # Recharts-based doughnut breakdown
│   ├── DaySelector.jsx  # Calendar navigation
│   ├── FilterBar.jsx    # Live text search & meal category filters
│   ├── Header.jsx       # Branding, theme toggle, and profile triggers
│   ├── MealCard.jsx     # Individual meal logs with interactive edit/delete
│   ├── MealList.jsx     # Lists filtered/searched meals for the active day
│   ├── ProfileSetup.jsx # Setup for personalized guidelines
│   └── StatsBar.jsx     # Main indicators (SVG ring, progress lines)
├── utils/
│   └── calorieStandards.js # Database & engine for age/gender caloric recommendations
├── App.css              # Main layout styles, flexbox, and responsive grid rules
├── App.jsx              # Main app controller, orchestrates React states
├── index.css            # Style tokens, theme variables (dark/light), typography
└── main.jsx             # DOM mounting configuration
```

---

## ⚙️ How to Run Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v16+ recommended).

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run in Development Mode**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

3. **Build for Production**
   ```bash
   npm run build
   ```
   This generates an optimized `dist/` directory that can be served on any static host (Netlify, Vercel, etc.).

---

## 📈 Future Roadmap

If I were to expand this project further, here is what I would implement next:
1. **Macronutrient Tracking**: Extend the schema to log Proteins, Carbs, and Fats alongside Calories, with stacked bar chart breakdowns.
2. **Weekly / Monthly Analytics View**: Add a historical dashboard tab allowing users to see calorie trends over 7-day or 30-day periods.
3. **Data Export/Import**: Allow users to back up their data by exporting their local history as a JSON or CSV file, and importing it back on other devices.
4. **Backend Synchronization**: Add optional authentication (e.g., Firebase or Supabase) to sync data across devices.
