"use client";
import { useEffect, useRef, useState } from "react";
import { playSfx } from "@/lib/audio";

const W = 480;
const H = 320;
const CELL = 16;
const COLS = W / CELL;
const ROWS = H / CELL;
const HIGH_KEY = "daniyal-snake-high";
const fresh = () => ({
  snake: [{ x: 8, y: 10 }, { x: 7, y: 10 }, { x: 6, y: 10 }],
  dir: { x: 1, y: 0 },
  next: { x: 1, y: 0 },
  food: { x: 18, y: 8 },
  score: 0,
  alive: true,
  started: false,
  paused: false,
});
function foodFor(snake) {
  let point;
  do {
    point = { x: Math.floor(Math.random() * COLS), y: Math.floor(Math.random() * ROWS) };
  } while (snake.some((part) => part.x === point.x && part.y === point.y));
  return point;
}

export default function SnakeGame() {
  const canvas = useRef(null);
  const game = useRef(fresh());
  const [score, setScore] = useState(0);
  const [high, setHigh] = useState(0);
  const [status, setStatus] = useState("ready");
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    try { setHigh(Number(localStorage.getItem(HIGH_KEY)) || 0); } catch { /* ignore */ }
  }, []);

  const reset = () => {
    game.current = fresh();
    setScore(0);
    setStatus("ready");
    setFrame((value) => value + 1);
  };

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;
    let raf = 0;
    const draw = () => {
      const current = game.current;
      context.fillStyle = "#0b0c0a";
      context.fillRect(0, 0, W, H);
      context.strokeStyle = "rgba(198,255,61,.08)";
      for (let x = 0; x <= W; x += CELL) {
        context.beginPath(); context.moveTo(x, 0); context.lineTo(x, H); context.stroke();
      }
      for (let y = 0; y <= H; y += CELL) {
        context.beginPath(); context.moveTo(0, y); context.lineTo(W, y); context.stroke();
      }
      context.fillStyle = "#ff3db4";
      context.fillRect(current.food.x * CELL + 2, current.food.y * CELL + 2, CELL - 4, CELL - 4);
      current.snake.forEach((part, index) => {
        context.fillStyle = index === 0 ? "#37e6f5" : "#c6ff3d";
        context.fillRect(part.x * CELL + 1, part.y * CELL + 1, CELL - 2, CELL - 2);
      });
      if (!current.started || !current.alive || current.paused) {
        context.fillStyle = "#f3f1ea";
        context.font = "bold 14px ui-monospace,monospace";
        context.textAlign = "center";
        const message = !current.alive ? "GAME OVER - PLAY AGAIN" : current.paused ? "PAUSED" : "PRESS START TO PLAY";
        context.fillText(message, W / 2, H / 2 + 5);
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [frame]);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const key = (event) => {
      const directions = {
        ArrowUp: { x: 0, y: -1 }, w: { x: 0, y: -1 },
        ArrowDown: { x: 0, y: 1 }, s: { x: 0, y: 1 },
        ArrowLeft: { x: -1, y: 0 }, a: { x: -1, y: 0 },
        ArrowRight: { x: 1, y: 0 }, d: { x: 1, y: 0 },
      };
      const direction = directions[event.key] || directions[event.key.toLowerCase()];
      if (!direction) return;
      event.preventDefault();
      const current = game.current;
      if (direction.x !== -current.dir.x || direction.y !== -current.dir.y) current.next = direction;
    };
    element.addEventListener("keydown", key);
    return () => element.removeEventListener("keydown", key);
  }, []);

  useEffect(() => {
    if (status !== "playing") return;
    const interval = window.setInterval(() => {
      const current = game.current;
      if (!current.alive) return;
      current.dir = current.next;
      const head = { x: current.snake[0].x + current.dir.x, y: current.snake[0].y + current.dir.y };
      const eating = head.x === current.food.x && head.y === current.food.y;
      const body = eating ? current.snake : current.snake.slice(0, -1);
      if (head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS || body.some((part) => part.x === head.x && part.y === head.y)) {
        current.alive = false;
        setStatus("over");
        playSfx("gameover");
        return;
      }
      current.snake = [head, ...current.snake.slice(0, eating ? current.snake.length : current.snake.length - 1)];
      if (eating) {
        current.score += 10;
        setScore(current.score);
        setHigh((previous) => {
          const next = Math.max(previous, current.score);
          try { localStorage.setItem(HIGH_KEY, String(next)); } catch { /* ignore */ }
          return next;
        });
        current.food = foodFor(current.snake);
        playSfx("coin");
      }
    }, 125);
    return () => clearInterval(interval);
  }, [status]);

  const start = () => {
    if (status === "over") {
      game.current = fresh();
      setScore(0);
    }
    game.current.started = true;
    game.current.paused = false;
    setStatus("playing");
    canvas.current?.focus();
  };
  const pause = () => {
    if (status === "playing") {
      game.current.paused = true;
      setStatus("paused");
    } else if (status === "paused") {
      game.current.paused = false;
      setStatus("playing");
      canvas.current?.focus();
    }
  };
  const steer = (x, y) => {
    const current = game.current;
    if (x !== -current.dir.x || y !== -current.dir.y) current.next = { x, y };
  };

  return (
    <section aria-labelledby="snake-title" className="mx-auto max-w-6xl px-4 py-4">
      <p className="hud-label">Game 02 / Snake</p>
      <h2 id="snake-title" className="section-title mt-3">Snake</h2>
      <p className="mt-4 max-w-2xl text-muted">Eat the food and avoid walls and your own tail. Move with arrow keys or WASD; use the direction pad on mobile.</p>
      <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,480px)_minmax(0,1fr)] lg:items-start">
        <div className="brut-card arcade-game-board p-3">
          <canvas ref={canvas} width={W} height={H} tabIndex={0} aria-label="Snake arcade game. Focus the board and use arrow keys or WASD." className="arcade-game-canvas touch-none border-2 border-line outline-none focus-visible:border-cyan"/>
        </div>
        <aside className="brut-card space-y-5 p-6">
          <p className="hud-label">Player / Status: {status === "over" ? "Game over" : status === "playing" ? "Running" : status === "paused" ? "Paused" : "Ready"}</p>
          <dl className="grid grid-cols-2 gap-4 font-mono sm:grid-cols-3">
            <div><dt className="hud-label">Score</dt><dd className="mt-1 text-2xl text-lime">{score}</dd></div>
            <div><dt className="hud-label">Best</dt><dd className="mt-1 text-2xl text-cyan">{high}</dd></div>
            <div className="col-span-2 sm:col-span-1"><dt className="hud-label">Length</dt><dd className="mt-1 text-2xl text-text">{game.current.snake.length}</dd></div>
          </dl>
          <div className="flex flex-wrap gap-3">
            <button type="button" className="brut-btn brut-btn-primary" onClick={start}>{status === "over" ? "Play again" : status === "paused" ? "Resume" : status === "playing" ? "Playing" : "Start game"}</button>
            <button type="button" className="brut-btn" onClick={pause} disabled={status !== "playing" && status !== "paused"}>{status === "paused" ? "Resume" : "Pause"}</button>
            <button type="button" className="brut-btn" onClick={reset}>Restart</button>
          </div>
          <div className="mx-auto grid w-36 grid-cols-3 gap-1 sm:hidden" aria-label="Touch controls">
            <span/><button type="button" className="brut-btn justify-center" onClick={() => steer(0, -1)}>↑</button><span/>
            <button type="button" className="brut-btn justify-center" onClick={() => steer(-1, 0)}>←</button>
            <button type="button" className="brut-btn justify-center" onClick={() => steer(0, 1)}>↓</button>
            <button type="button" className="brut-btn justify-center" onClick={() => steer(1, 0)}>→</button>
          </div>
                  </aside>
      </div>
    </section>
  );
}
