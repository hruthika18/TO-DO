# ✅ Tasks — Beautiful Todo App

A stunning, production-grade Todo Web Application built with React.

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react)
![CSS3](https://img.shields.io/badge/CSS3-Custom_Properties-1572B6?style=flat&logo=css3)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?style=flat&logo=javascript)

## ✨ Features

- **Add Tasks** with priority (High / Medium / Low) and category tagging
- **Complete / Uncomplete** tasks with animated checkboxes
- **Edit** tasks inline by double-clicking
- **Delete** tasks with smooth exit animation
- **Filter** by All / Active / Completed
- **Search** tasks in real-time
- **Sort** by Newest, Priority, or Alphabetical
- **Stats Dashboard** with progress bar
- **LocalStorage** persistence — tasks survive page reloads
- **Live Clock** and greeting in the header
- **Responsive** — works great on mobile

## 🎨 Design

- Dark, deep space aesthetic with purple/violet accent palette
- Custom `Syne` display font + `DM Mono` monospace font
- Smooth animations and micro-interactions throughout
- Priority color-coded task cards with side bar indicators
- Animated progress bar tracking overall completion

## 🛠 Tech Stack

- **React 18** — Hooks, functional components
- **CSS Custom Properties** — full design token system
- **LocalStorage API** — client-side persistence
- **Google Fonts** — Syne + DM Mono

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.js / Header.css       — Live clock & greeting
│   ├── Stats.js / Stats.css         — Completion stats & progress
│   ├── AddTodo.js / AddTodo.css     — Task input with options
│   ├── FilterBar.js / FilterBar.css — Filter, search & sort
│   ├── TodoList.js / TodoList.css   — Task list container
│   ├── TodoItem.js / TodoItem.css   — Individual task card
│   └── EmptyState.js / EmptyState.css
├── App.js / App.css
├── index.js
└── index.css
```

## 🚀 Getting Started

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/todo-app.git
cd todo-app

# Install dependencies
npm install

# Start dev server
npm start

# Build for production
npm run build
```

## 🌐 Deploy to GitHub Pages

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Update package.json homepage field to your GitHub Pages URL
# "homepage": "https://YOUR_USERNAME.github.io/todo-app"

# Deploy
npm run deploy
```

---

Built with ♥ as part of SkillCraft Technology Web Development Internship — Task 04
