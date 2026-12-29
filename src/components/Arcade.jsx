"use client";
import { useEffect, useRef, useState } from "react";
import { playSfx } from "@/lib/audio";
import SnakeGame from "./SnakeGame";
import PongGame from "./PongGame";
const W = 480;
const H = 320;
const PAD_W = 84;
const PAD_H = 10;
const PAD_Y = H - 24;
const R = 6;
const COLS = 8;
const ROWS = 5;
const BW = 52;
const BH = 14;
const GAP = 6;
const TOP = 44;
const HIGH_KEY = "daniyal-arcade-high";
const ROW_COLORS = ["#c6ff3d", "#37e6f5", "#ff3db4", "#f3f1ea", "#c6ff3d"];
function makeBricks() {
    const left = (W - (COLS * BW + (COLS - 1) * GAP)) / 2;
    const out = [];
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            out.push({ x: left + c * (BW + GAP), y: TOP + r * (BH + GAP), alive: true, color: ROW_COLORS[r] });
        }
    }
    return out;
}
function BreakoutGame() {
    const canvasRef = useRef(null);
    const game = useRef({
        ball: { x: 0, y: 0, vx: 0, vy: 0 },
        paddle: (W - PAD_W) / 2,
        bricks: makeBricks(),
        lives: 3,
        score: 0,
        status: "ready",
        keys: { left: false, right: false },
    });
    const [status, setStatus] = useState("ready");
    const [score, setScore] = useState(0);
    const [lives, setLives] = useState(3);
    const [high, setHigh] = useState(0);
    const primaryRef = useRef(() => { });
    const restartRef = useRef(() => { });
    useEffect(() => {
        setHigh(Number(localStorage.getItem(HIGH_KEY)) || 0);
    }, []);
    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx)
            return;
        const g = game.current;
        const setBoth = (s) => {
            g.status = s;
            setStatus(s);
        };
        const saveHigh = () => {
            setHigh((prev) => {
                const next = Math.max(prev, g.score);
                try {
                    localStorage.setItem(HIGH_KEY, String(next));
                }
                catch { /* ignore */ }
                return next;
            });
        };
        const serve = () => {
            g.ball.vx = (Math.random() < 0.5 ? -1 : 1) * 3;
            g.ball.vy = -4.2;
            setBoth("playing");
        };
        const restart = () => {
            g.bricks = makeBricks();
            g.lives = 3;
            g.score = 0;
            setScore(0);
            setLives(3);
            g.ball = { x: g.paddle + PAD_W / 2, y: PAD_Y - R - 1, vx: 0, vy: 0 };
            setBoth("ready");
        };
        const primary = () => {
            if (g.status === "playing")
                setBoth("paused");
            else if (g.status === "paused")
                setBoth("playing");
            else if (g.status === "ready")
                serve();
            else {
                restart();
                serve();
            }
        };
        primaryRef.current = primary;
        restartRef.current = restart;
        const update = () => {
            g.paddle = Math.max(0, Math.min(W - PAD_W, g.paddle + (g.keys.left ? -7 : 0) + (g.keys.right ? 7 : 0)));
            const b = g.ball;
            if (g.status === "ready") {
                b.x = g.paddle + PAD_W / 2;
                b.y = PAD_Y - R - 1;
                return;
            }
            if (g.status !== "playing")
                return;
            b.x += b.vx;
            b.y += b.vy;
            if (b.x - R < 0) {
                b.x = R;
                b.vx = Math.abs(b.vx);
            }
            if (b.x + R > W) {
                b.x = W - R;
                b.vx = -Math.abs(b.vx);
            }
            if (b.y - R < 0) {
                b.y = R;
                b.vy = Math.abs(b.vy);
            }
            if (b.vy > 0 && b.y + R >= PAD_Y && b.y + R <= PAD_Y + PAD_H + 6 && b.x >= g.paddle - R && b.x <= g.paddle + PAD_W + R) {
                b.y = PAD_Y - R;
                b.vy = -Math.abs(b.vy);
                b.vx = ((b.x - (g.paddle + PAD_W / 2)) / (PAD_W / 2)) * 4.5;
                playSfx("toggle");
            }
            for (const br of g.bricks) {
                if (!br.alive)
                    continue;
                if (b.x + R < br.x || b.x - R > br.x + BW || b.y + R < br.y || b.y - R > br.y + BH)
                    continue;
                br.alive = false;
                const overlapX = Math.min(b.x + R - br.x, br.x + BW - (b.x - R));
                const overlapY = Math.min(b.y + R - br.y, br.y + BH - (b.y - R));
                if (overlapX < overlapY)
                    b.vx = -b.vx;
                else
                    b.vy = -b.vy;
                g.score += 10;
                setScore(g.score);
                playSfx("hit");
                break;
            }
            if (g.bricks.every((x) => !x.alive)) {
                setBoth("won");
                playSfx("success");
                saveHigh();
                return;
            }
            if (b.y - R > H) {
                g.lives -= 1;
                setLives(g.lives);
                if (g.lives <= 0) {
                    setBoth("over");
                    playSfx("gameover");
                    saveHigh();
                }
                else {
                    playSfx("error");
                    g.ball = { x: g.paddle + PAD_W / 2, y: PAD_Y - R - 1, vx: 0, vy: 0 };
                    setBoth("ready");
                }
            }
        };
        const draw = () => {
            ctx.fillStyle = "#0b0c0a";
            ctx.fillRect(0, 0, W, H);
            ctx.strokeStyle = "rgba(198,255,61,0.06)";
            ctx.lineWidth = 1;
            for (let x = 0; x < W; x += 24) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, H);
                ctx.stroke();
            }
            for (let y = 0; y < H; y += 24) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(W, y);
                ctx.stroke();
            }
            for (const br of g.bricks) {
                if (!br.alive)
                    continue;
                ctx.fillStyle = br.color;
                ctx.fillRect(br.x, br.y, BW, BH);
            }
            ctx.fillStyle = "#c6ff3d";
            ctx.fillRect(g.paddle, PAD_Y, PAD_W, PAD_H);
            ctx.fillStyle = "#f3f1ea";
            ctx.beginPath();
            ctx.arc(g.ball.x, g.ball.y, R, 0, Math.PI * 2);
            ctx.fill();
            const message = {
                ready: "PRESS SPACE OR CLICK TO LAUNCH",
                playing: "",
                paused: "PAUSED — PRESS SPACE",
                over: "GAME OVER — PRESS SPACE TO RETRY",
                won: "SECTOR CLEARED — PRESS SPACE",
            };
            if (message[g.status]) {
                ctx.fillStyle = "#37e6f5";
                ctx.font = "14px ui-monospace, Menlo, Consolas, monospace";
                ctx.textAlign = "center";
                ctx.fillText(message[g.status], W / 2, H / 2 + 40);
            }
        };
        let raf = 0;
        const frame = () => {
            update();
            draw();
            raf = requestAnimationFrame(frame);
        };
        raf = requestAnimationFrame(frame);
        const toCanvasX = (clientX) => {
            const rect = canvas.getBoundingClientRect();
            return (clientX - rect.left) * (W / rect.width);
        };
        const onMove = (e) => { g.paddle = toCanvasX(e.clientX) - PAD_W / 2; };
        const onDown = () => primary();
        const onKeyDown = (e) => {
            if (e.key === "ArrowLeft") {
                g.keys.left = true;
                e.preventDefault();
            }
            else if (e.key === "ArrowRight") {
                g.keys.right = true;
                e.preventDefault();
            }
            else if (e.key === " " || e.key.toLowerCase() === "p") {
                e.preventDefault();
                if (!e.repeat)
                    primary();
            }
        };
        const onKeyUp = (e) => {
            if (e.key === "ArrowLeft")
                g.keys.left = false;
            if (e.key === "ArrowRight")
                g.keys.right = false;
        };
        const onBlur = () => { g.keys.left = false; g.keys.right = false; if (g.status === "playing")
            setBoth("paused"); };
        const onVisibility = () => { if (document.hidden && g.status === "playing")
            setBoth("paused"); };
        canvas.addEventListener("pointermove", onMove);
        canvas.addEventListener("pointerdown", onDown);
        canvas.addEventListener("keydown", onKeyDown);
        canvas.addEventListener("keyup", onKeyUp);
        canvas.addEventListener("blur", onBlur);
        document.addEventListener("visibilitychange", onVisibility);
        return () => {
            cancelAnimationFrame(raf);
            canvas.removeEventListener("pointermove", onMove);
            canvas.removeEventListener("pointerdown", onDown);
            canvas.removeEventListener("keydown", onKeyDown);
            canvas.removeEventListener("keyup", onKeyUp);
            canvas.removeEventListener("blur", onBlur);
            document.removeEventListener("visibilitychange", onVisibility);
        };
    }, []);
    const label = {
        ready: "Ready",
        playing: "Running",
        paused: "Paused",
        over: "Game over",
        won: "Sector cleared",
    };
    return (<section id="breakout-game" aria-labelledby="breakout-title" className="mx-auto max-w-6xl px-4 py-4">
      <p className="hud-label">Game 01 / Breakout</p>
      <h2 id="breakout-title" className="section-title mt-3">Breakout</h2>
      <p className="mt-4 max-w-2xl text-muted">Clear every brick. Move with the mouse, touch, or arrow keys. Space launches and pauses.</p>

      <div className="mt-10 grid gap-6 lg:grid-cols-[auto_1fr] lg:items-start">
        <div className="brut-card w-full max-w-[480px] p-3">
          <canvas ref={canvasRef} width={W} height={H} tabIndex={0} role="img" aria-label={`Breakout arcade game. Status: ${label[status]}. Score ${score}. Lives ${lives}.`} className="block h-auto w-full touch-none border-2 border-line outline-none focus-visible:border-cyan"/>
        </div>

        <div className="brut-card space-y-5 p-6">
          <dl className="grid grid-cols-3 gap-4 font-mono">
            <div><dt className="hud-label">Score</dt><dd className="mt-1 text-2xl text-lime">{score}</dd></div>
            <div><dt className="hud-label">Lives</dt><dd className="mt-1 text-2xl text-text">{lives}</dd></div>
            <div><dt className="hud-label">High</dt><dd className="mt-1 text-2xl text-cyan">{high}</dd></div>
          </dl>
          <p aria-live="polite" className="font-mono text-sm text-muted">Status: {label[status]}</p>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => primaryRef.current()} className="brut-btn brut-btn-primary">
              {status === "playing" ? "Pause" : status === "paused" ? "Resume" : status === "ready" ? "Start" : "Play again"}
            </button>
            <button type="button" onClick={() => restartRef.current()} className="brut-btn">Restart</button>
          </div>
          <p className="font-mono text-xs text-muted">The game pauses automatically when you leave the tab or the canvas loses focus.</p>
        </div>
      </div>
    </section>);
}


export default function Arcade() {
  const [game, setGame] = useState("breakout");
  const options = [
    { id: "breakout", label: "01 / Breakout", detail: "Brick breaker" },
    { id: "snake", label: "02 / Snake", detail: "Classic survival" },
    { id: "pong", label: "03 / Pong", detail: "Player vs CPU" },
  ];
  return (
    <section id="arcade" aria-labelledby="arcade-title" className="mx-auto max-w-6xl px-4 py-20">
      <p className="hud-label">08 / Arcade</p>
      <h2 id="arcade-title" className="section-title mt-3">Side quests</h2>
      <p className="mt-4 max-w-2xl text-muted">Three classic arcade games. Switch games at any time; each runs independently.</p>
      <div className="arcade-game-selector mt-8" aria-label="Arcade game selection">
        <div className="arcade-game-selector__heading">
          <span className="hud-label">Choose your game</span>
          <span className="arcade-game-selector__count">03 AVAILABLE</span>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-3" role="group" aria-label="Choose an arcade game">
        {options.map((option) => (
          <button key={option.id} type="button" aria-pressed={game === option.id} onClick={() => setGame(option.id)} className={`arcade-game-choice text-left ${game === option.id ? "arcade-game-choice--active" : ""}`}>
            <span className="block font-mono text-xs uppercase">{option.label}</span>
            <span className="mt-1 block text-xs text-muted">{option.detail}</span>
          </button>
        ))}
        </div>
      </div>
      <div className="mt-6">
        {game === "breakout" && <BreakoutGame />}
        {game === "snake" && <SnakeGame />}
        {game === "pong" && <PongGame />}
      </div>
    </section>
  );
}
