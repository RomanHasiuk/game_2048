# 2048 Game — Interactive Puzzle Challenge

A fully responsive, premium clone of the classic 2048 puzzle game. Built with a focus on Object-Oriented Architecture (OOP), highly performant CSS animations, and a modern, polished UI.

**[🕹️ Play the Demo Here](https://RomanHasiuk.github.io/game_2048/)**

**Design Reference:** [Original 2048 Game](https://play2048.co/)

## ✨ Features
- **Smooth Animations**: High-performance, differential DOM rendering using element tracking to achieve seamless tile sliding and merging effects without full grid re-renders.
- **Light & Dark Themes**: Fully implemented custom SCSS theming with dynamic background SVG icons and `localStorage` persistence.
- **Undo System**: Built-in state management allowing users to undo their last 5 moves, complete with move tracking.
- **Mobile Swipe Support**: Native feel touch controls optimized for mobile devices.
- **Gamer Controls**: Full support for both Arrow Keys and **W, A, S, D** inputs.
- **Score Tracking**: Keeps track of current score, number of moves, and saves the best score locally.
- **Dynamic UI States**: Real-time rendering of the game board, premium Glassmorphism overlay for Win/Lose states, and a dynamic watermark.

## 🛠️ Technologies Used

**Core**
- HTML5 (BEM methodology)
- SCSS (CSS Variables, keyframe animations, responsive design)
- JavaScript (Vanilla JS, OOP Architecture, DOM Manipulation, State Management)

**Development & Deployment**
- Parcel (Bundler)
- GitHub Pages

## ⚙️ How to Run Locally
```bash
git clone https://github.com/RomanHasiuk/game_2048.git
cd game_2048
npm install
npm start
```

---
*Developed by Roman Hasiuk as part of a professional portfolio.*
