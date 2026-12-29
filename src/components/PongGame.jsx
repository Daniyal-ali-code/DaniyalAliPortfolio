"use client";
import { useEffect, useRef, useState } from "react";
import { playSfx } from "@/lib/audio";

const W = 480;
const H = 320;
const PADDLE_W = 82;
const PADDLE_H = 10;
const HIGH_KEY = "daniyal-pong-high";
const fresh = () => ({
  x: W / 2, y: H / 2, vx: 3.2, vy: 2.8,
  paddle: W / 2, cpu: W / 2, player: 0, opponent: 0,
  running: false, paused: false, last: 0,
});

export default function PongGame() {
  const canvas = useRef(null);
  const game = useRef(fresh());
  const [score, setScore] = useState("0 : 0");
  const [high, setHigh] = useState(0);
  const [status, setStatus] = useState("ready");
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    try { setHigh(Number(localStorage.getItem(HIGH_KEY)) || 0); } catch { /* ignore */ }
  }, []);

  const reset = () => {
    game.current = fresh();
    setScore("0 : 0");
    setStatus("ready");
    setFrame((value) => value + 1);
  };

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;
    let raf = 0;
    const loop = (now) => {
      const current = game.current;
      if (current.running && now - current.last > 16) {
        current.last = now;
        current.x += current.vx;
        current.y += current.vy;
        if (current.x < 7 || current.x > W - 7) current.vx *= -1;
        if (current.y > H - 24 && current.y < H - 8 && current.vy > 0 &&
            current.x > current.paddle - PADDLE_W / 2 - 6 && current.x < current.paddle + PADDLE_W / 2 + 6) {
          current.vy = -Math.abs(current.vy);
          current.vx += (current.x - current.paddle) * 0.025;
          playSfx("hit");
        }
        if (current.y < 24 && current.y > 8 && current.vy < 0 &&
            current.x > current.cpu - PADDLE_W / 2 - 6 && current.x < current.cpu + PADDLE_W / 2 + 6) {
          current.vy = Math.abs(current.vy);
        }
        current.cpu += (current.x - current.cpu) * 0.055;
        if (current.y < 0 || current.y > H) {
          if (current.y < 0) {
            current.player += 1;
            setHigh((previous) => {
              const next = Math.max(previous, current.player);
              try { localStorage.setItem(HIGH_KEY, String(next)); } catch { /* ignore */ }
              return next;
            });
          } else {
            current.opponent += 1;
          }
          setScore(current.player + " : " + current.opponent);
          playSfx("coin");
          const serveDown = current.y < 0;
          current.x = W / 2;
          current.y = H / 2;
          current.vx = (Math.random() > 0.5 ? 1 : -1) * 3.2;
          current.vy = serveDown ? 2.8 : -2.8;
        }
      }
      context.fillStyle = "#0b0c0a";
      context.fillRect(0, 0, W, H);
      context.strokeStyle = "rgba(198,255,61,.25)";
      context.setLineDash([7, 8]);
      context.beginPath(); context.moveTo(W / 2, 0); context.lineTo(W / 2, H); context.stroke();
      context.setLineDash([]);
      context.fillStyle = "#c6ff3d";
      context.fillRect(current.paddle - PADDLE_W / 2, H - 22, PADDLE_W, PADDLE_H);
      context.fillStyle = "#37e6f5";
      context.fillRect(current.cpu - PADDLE_W / 2, 12, PADDLE_W, PADDLE_H);
      context.fillStyle = "#f3f1ea";
      context.fillRect(current.x - 6, current.y - 6, 12, 12);
      if (!current.running) {
        context.fillStyle = "#f3f1ea";
        context.font = "bold 14px ui-monospace,monospace";
        context.textAlign = "center";
        context.fillText(current.paused ? "PAUSED" : "PRESS START TO PLAY", W / 2, H / 2 + 45);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [frame]);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const move = (event) => {
      const rect = element.getBoundingClientRect();
      game.current.paddle = Math.max(PADDLE_W / 2, Math.min(W - PADDLE_W / 2, (event.clientX - rect.left) * W / rect.width));
    };
    const key = (event) => {
      if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") {
        game.current.paddle = Math.max(PADDLE_W / 2, game.current.paddle - 22);
        event.preventDefault();
      }
      if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") {
        game.current.paddle = Math.min(W - PADDLE_W / 2, game.current.paddle + 22);
        event.preventDefault();
      }
    };
    element.addEventListener("pointermove", move);
    element.addEventListener("keydown", key);
    return () => {
      element.removeEventListener("pointermove", move);
      element.removeEventListener("keydown", key);
    };
  }, []);

  const start = () => {
    game.current.running = true;
    game.current.paused = false;
    setStatus("playing");
    canvas.current?.focus();
  };

  const pause = () => {
    if (status === "playing") {
      game.current.running = false;
      game.current.paused = true;
      setStatus("paused");
    } else if (status === "paused") {
      game.current.running = true;
      game.current.paused = false;
      setStatus("playing");
      canvas.current?.focus();
    }
  };

  return (
    <section aria-labelledby="pong-title" className="mx-auto max-w-6xl px-4 py-4">
      <p className="hud-label">Game 03 / Pong</p>
      <h2 id="pong-title" className="section-title mt-3">Pong</h2>
      <p className="mt-4 max-w-2xl text-muted">Keep the ball in play and beat the CPU. Move your paddle with the mouse or arrow keys / A and D.</p>
      <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,480px)_minmax(0,1fr)] lg:items-start">
        <div className="brut-card arcade-game-board p-3">
          <canvas ref={canvas} width={W} height={H} tabIndex={0} aria-label="Pong game. Focus the board and move your paddle with the mouse or arrow keys." className="arcade-game-canvas touch-none border-2 border-line outline-none focus-visible:border-cyan"/>
        </div>
        <aside className="brut-card space-y-5 p-6">
          <p className="hud-label">Player vs CPU / {status === "playing" ? "Running" : status === "paused" ? "Paused" : "Ready"}</p>
          <dl className="grid grid-cols-2 gap-4 font-mono sm:grid-cols-3">
            <div><dt className="hud-label">Match</dt><dd className="mt-1 text-2xl text-lime">{score}</dd></div>
            <div><dt className="hud-label">Best</dt><dd className="mt-1 text-2xl text-cyan">{high}</dd></div>
            <div className="col-span-2 sm:col-span-1"><dt className="hud-label">Opponent</dt><dd className="mt-1 text-2xl text-text">CPU</dd></div>
          </dl>
          <div className="flex flex-wrap gap-3">
            <button type="button" className="brut-btn brut-btn-primary" onClick={start}>{status === "playing" ? "Playing" : status === "paused" ? "Resume" : "Start game"}</button>
            <button type="button" className="brut-btn" onClick={pause} disabled={status !== "playing" && status !== "paused"}>{status === "paused" ? "Resume" : "Pause"}</button>
            <button type="button" className="brut-btn" onClick={reset}>Restart</button>
          </div>
                  </aside>
      </div>
    </section>
  );
}
