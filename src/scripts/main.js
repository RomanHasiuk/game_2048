/**
 * 2048 Game - OOP Architecture (Smooth Animation Edition)
 */

class GameLogic {
  constructor() {
    this.size = 4;
    this.grid = [];
    this.tileIdCounter = 0;
    this.score = 0;
    this.bestScore = parseInt(localStorage.getItem("bestScore")) || 0;
    this.maxTile = 0;
    this.undoStack = [];
    this.undoLimit = 5;
    this.movesCount = 0;
    this.isGameOver = false;
    this.isWon = false;
    this.gameStarted = false;
  }

  init() {
    const saved = localStorage.getItem("gameState");
    if (saved) {
      const state = JSON.parse(saved);
      this.grid = state.grid;
      this.score = state.score;
      this.maxTile = state.maxTile;
      this.undoLimit = state.undoLimit;
      this.movesCount = state.movesCount || 0;
      this.tileIdCounter = state.tileIdCounter || 100;
      this.gameStarted = true;
      return true;
    }

    this.grid = Array(this.size)
      .fill()
      .map(() => Array(this.size).fill(0));
    this.gameStarted = false;
    return false;
  }

  reset() {
    this.grid = Array(this.size)
      .fill()
      .map(() => Array(this.size).fill(0));
    this.score = 0;
    this.maxTile = 0;
    this.undoLimit = 5;
    this.movesCount = 0;
    this.undoStack = [];
    this.isGameOver = false;
    this.isWon = false;
    this.gameStarted = true;
    this.addRandomTile();
    this.addRandomTile();
    this.save();
  }

  save() {
    localStorage.setItem(
      "gameState",
      JSON.stringify({
        grid: this.grid,
        score: this.score,
        maxTile: this.maxTile,
        undoLimit: this.undoLimit,
        movesCount: this.movesCount,
        tileIdCounter: this.tileIdCounter,
      }),
    );
    localStorage.setItem("bestScore", this.bestScore);
  }

  pushUndo() {
    const snapshot = JSON.stringify({
      grid: this.grid,
      score: this.score,
      maxTile: this.maxTile,
      movesCount: this.movesCount,
      tileIdCounter: this.tileIdCounter,
    });
    this.undoStack.push(snapshot);
    if (this.undoStack.length > 5) this.undoStack.shift();
  }

  undo() {
    if (this.undoStack.length > 0 && this.undoLimit > 0) {
      const state = JSON.parse(this.undoStack.pop());
      this.grid = state.grid;
      this.score = state.score;
      this.maxTile = state.maxTile;
      this.movesCount = state.movesCount;
      this.tileIdCounter = state.tileIdCounter;
      this.undoLimit--;
      this.isGameOver = false;
      this.save();
      return true;
    }
    return false;
  }

  addRandomTile() {
    const emptyCells = [];
    for (let r = 0; r < this.size; r++) {
      for (let c = 0; c < this.size; c++) {
        if (this.grid[r][c] === 0) emptyCells.push({ r, c });
      }
    }
    if (emptyCells.length > 0) {
      const { r, c } =
        emptyCells[Math.floor(Math.random() * emptyCells.length)];
      this.tileIdCounter++;
      this.grid[r][c] = {
        id: this.tileIdCounter,
        value: Math.random() < 0.9 ? 2 : 4,
        isNew: true,
      };
      this.updateMaxTile();
      return this.grid[r][c];
    }
    return null;
  }

  updateMaxTile() {
    let currentMax = 0;
    for (let r = 0; r < this.size; r++) {
      for (let c = 0; c < this.size; c++) {
        if (this.grid[r][c] !== 0 && this.grid[r][c].value > currentMax) {
          currentMax = this.grid[r][c].value;
        }
      }
    }
    if (currentMax > this.maxTile) {
      this.maxTile = currentMax;
      return true;
    }
    return false;
  }

  move(direction) {
    if (this.isGameOver) return false;

    for (let r = 0; r < this.size; r++) {
      for (let c = 0; c < this.size; c++) {
        if (this.grid[r][c] !== 0) {
          this.grid[r][c].isNew = false;
          this.grid[r][c].isMerged = false;
          this.grid[r][c].absorbed = null;
        }
      }
    }

    this.pushUndo();

    let moved = false;
    const rotate = (grid) =>
      grid[0].map((_, i) => grid.map((row) => row[i]).reverse());

    let rotations = 0;
    if (direction === "up") rotations = 3;
    if (direction === "right") rotations = 2;
    if (direction === "down") rotations = 1;

    for (let i = 0; i < rotations; i++) this.grid = rotate(this.grid);

    for (let r = 0; r < this.size; r++) {
      let row = this.grid[r].filter((v) => v !== 0);
      for (let c = 0; c < row.length - 1; c++) {
        if (row[c].value === row[c + 1].value) {
          row[c] = {
            id: row[c].id,
            value: row[c].value * 2,
            isMerged: true,
            absorbed: row[c + 1].id,
          };
          this.score += row[c].value;
          row.splice(c + 1, 1);
          moved = true;
        }
      }

      const newRow = row.concat(Array(this.size - row.length).fill(0));

      for (let c = 0; c < this.size; c++) {
        if (this.grid[r][c] !== newRow[c]) moved = true;
      }
      this.grid[r] = newRow;
    }

    for (let i = 0; i < (4 - rotations) % 4; i++) this.grid = rotate(this.grid);

    if (moved) {
      this.movesCount++;
      if (this.score > this.bestScore) this.bestScore = this.score;
      this.addRandomTile();
      this.checkStatus();
      this.save();
    } else {
      this.undoStack.pop();
    }

    return moved;
  }

  checkStatus() {
    let has2048 = false;
    for (let r = 0; r < this.size; r++) {
      for (let c = 0; c < this.size; c++) {
        if (this.grid[r][c] !== 0 && this.grid[r][c].value === 2048) {
          has2048 = true;
        }
      }
    }

    if (has2048 && !this.isWon) {
      this.isWon = true;
    }

    let canMove = false;
    for (let r = 0; r < this.size; r++) {
      for (let c = 0; c < this.size; c++) {
        if (this.grid[r][c] === 0) canMove = true;
        if (
          c < 3 &&
          this.grid[r][c] !== 0 &&
          this.grid[r][c + 1] !== 0 &&
          this.grid[r][c].value === this.grid[r][c + 1].value
        )
          canMove = true;
        if (
          r < 3 &&
          this.grid[r][c] !== 0 &&
          this.grid[r + 1][c] !== 0 &&
          this.grid[r][c].value === this.grid[r + 1][c].value
        )
          canMove = true;
      }
    }
    if (!canMove) this.isGameOver = true;
  }
}

class UIManager {
  constructor(game) {
    this.game = game;
    this.boardEl = document.getElementById("game-board");
    this.scoreEl = document.querySelector(".game__score-current");
    this.bestScoreEl = document.querySelector(".game__score-best");
    this.movesEl = document.getElementById("moves-count");
    this.undoBtn = document.getElementById("undo-btn");
    this.startBtn = document.getElementById("start-btn");

    this.msgContainer = document.querySelector(".game__message-container");
    this.msgStart = document.querySelector(".game__message--start");
    this.msgWin = document.querySelector(".game__message--win");
    this.msgLose = document.querySelector(".game__message--lose");

    this.watermark = document.getElementById("game__watermark");
    this.themeBtn = document.getElementById("theme-btn");
  }

  render() {
    const currentIds = new Set();
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        const tileObj = this.game.grid[r][c];
        if (tileObj !== 0) {
          currentIds.add(tileObj.id);
        }
      }
    }

    const existingTiles = this.boardEl.querySelectorAll(".tile");
    existingTiles.forEach((el) => {
      const id = parseInt(el.dataset.id);
      if (!currentIds.has(id)) {
        el.style.zIndex = "1";
        setTimeout(() => el.remove(), 150);
      }
    });
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        const tileObj = this.game.grid[r][c];
        if (tileObj !== 0) {
          let tileEl = document.getElementById(`tile-${tileObj.id}`);
          if (tileObj.absorbed) {
            let absorbedEl = document.getElementById(
              `tile-${tileObj.absorbed}`,
            );
            if (absorbedEl) {
              this.setTilePosition(absorbedEl, r, c);
            }
          }

          if (!tileEl) {
            tileEl = document.createElement("div");
            tileEl.id = `tile-${tileObj.id}`;
            tileEl.dataset.id = tileObj.id;
            this.boardEl.appendChild(tileEl);
          }

          tileEl.className = `tile tile--${tileObj.value}`;
          if (tileObj.isNew) tileEl.classList.add("tile--new");
          if (tileObj.isMerged) tileEl.classList.add("tile--merged");
          tileEl.textContent = tileObj.value;
          this.setTilePosition(tileEl, r, c);
        }
      }
    }
    this.scoreEl.textContent = this.game.score;
    this.bestScoreEl.textContent = this.game.bestScore;
    this.movesEl.textContent = this.game.movesCount;

    this.undoBtn.textContent = `Undo (${this.game.undoLimit})`;
    this.undoBtn.disabled =
      this.game.undoLimit <= 0 || this.game.undoStack.length === 0;

    this.updateVisualEffects();
    this.updateMessages();
  }

  setTilePosition(el, r, c) {
    el.style.left = `calc(10px + ${c} * (25% - 2.5px))`;
    el.style.top = `calc(10px + ${r} * (25% - 2.5px))`;
  }

  updateVisualEffects() {
    const max = this.game.maxTile;

    this.watermark.textContent = max >= 2 ? max : "";

    this.boardEl.className = "field";
    if (max >= 2) {
      let glow = max > 2048 ? 2048 : max;
      this.boardEl.classList.add(`field--glow-${glow}`);
    }
  }

  updateMessages() {
    this.msgContainer.classList.add("hidden");
    this.msgStart.classList.add("hidden");
    this.msgWin.classList.add("hidden");
    this.msgLose.classList.add("hidden");

    if (!this.game.gameStarted) {
      this.msgContainer.classList.remove("hidden");
      this.msgStart.classList.remove("hidden");
      this.startBtn.textContent = "Start";
    } else if (this.game.isGameOver) {
      this.msgContainer.classList.remove("hidden");
      this.msgLose.classList.remove("hidden");
      this.startBtn.textContent = "Restart";
    } else if (this.game.isWon && !localStorage.getItem("wonAcknowledged")) {
      this.msgContainer.classList.remove("hidden");
      this.msgWin.classList.remove("hidden");
      this.startBtn.textContent = "Keep Going";
    } else {
      this.startBtn.textContent = "Restart";
    }
  }
}

class InputHandler {
  constructor(onMove) {
    this.onMove = onMove;
    this.touchStartX = 0;
    this.touchStartY = 0;

    window.addEventListener("keydown", (e) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
      }
      if (e.key === "ArrowUp" || e.code === "KeyW") onMove("up");
      if (e.key === "ArrowDown" || e.code === "KeyS") onMove("down");
      if (e.key === "ArrowLeft" || e.code === "KeyA") onMove("left");
      if (e.key === "ArrowRight" || e.code === "KeyD") onMove("right");
    });

    const board = document.getElementById("game-board");
    board.addEventListener(
      "touchstart",
      (e) => {
        this.touchStartX = e.touches[0].clientX;
        this.touchStartY = e.touches[0].clientY;
      },
      { passive: true },
    );

    board.addEventListener(
      "touchend",
      (e) => {
        const dx = e.changedTouches[0].clientX - this.touchStartX;
        const dy = e.changedTouches[0].clientY - this.touchStartY;
        const absX = Math.abs(dx);
        const absY = Math.abs(dy);

        if (Math.max(absX, absY) > 30) {
          if (absX > absY) {
            onMove(dx > 0 ? "right" : "left");
          } else {
            onMove(dy > 0 ? "down" : "up");
          }
        }
      },
      { passive: true },
    );

    board.addEventListener(
      "touchmove",
      (e) => {
        e.preventDefault();
      },
      { passive: false },
    );
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const game = new GameLogic();
  const ui = new UIManager(game);

  let isAnimating = false;

  const handleMove = (dir) => {
    if (isAnimating || game.isGameOver) return;

    if (game.move(dir)) {
      isAnimating = true;
      ui.render();
      setTimeout(() => (isAnimating = false), 150);
    }
  };

  new InputHandler(handleMove);

  document.getElementById("start-btn").onclick = () => {
    if (
      game.isWon &&
      !game.isGameOver &&
      !localStorage.getItem("wonAcknowledged")
    ) {
      localStorage.setItem("wonAcknowledged", "true");
    } else {
      // Якщо гра вже йде, запитуємо підтвердження
      if (game.gameStarted && !game.isGameOver && !game.isWon) {
        if (!confirm("Start a new game? All progress will be lost.")) {
          return;
        }
      }
      localStorage.removeItem("wonAcknowledged");
      game.reset();
    }
    ui.render();
  };

  document.getElementById("undo-btn").onclick = () => {
    if (game.undo()) ui.render();
  };

  document.getElementById("theme-btn").onclick = () => {
    document.body.classList.toggle("dark-mode");
    localStorage.setItem(
      "theme",
      document.body.classList.contains("dark-mode") ? "dark" : "light",
    );
    ui.render();
  };

  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
  }

  game.init();
  ui.render();
});

const yearElement = document.getElementById("current-year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
