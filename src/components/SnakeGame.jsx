"use client";
import { useEffect, useRef, useState } from "react";
import { playSfx } from "@/lib/audio";
const W=480,H=320,CELL=16,COLS=W/CELL,ROWS=H/CELL;
const fresh=()=>({snake:[{x:8,y:10},{x:7,y:10},{x:6,y:10}],dir:{x:1,y:0},next:{x:1,y:0},food:{x:18,y:8},score:0,alive:true,started:false,last:0});
function foodFor(snake){let p;do{p={x:Math.floor(Math.random()*COLS),y:Math.floor(Math.random()*ROWS)}}while(snake.some(v=>v.x===p.x&&v.y===p.y));return p;}
export default function SnakeGame(){
 const canvas=useRef(null), game=useRef(fresh()), [score,setScore]=useState(0),[high,setHigh]=useState(0),[status,setStatus]=useState("ready"),[frame,setFrame]=useState(0);
 useEffect(()=>{try{setHigh(Number(localStorage.getItem("daniyal-snake-high"))||0)}catch{}},[]);
 const reset=()=>{game.current=fresh();setScore(0);setStatus("ready");setFrame(v=>v+1);};
 useEffect(()=>{
  const c=canvas.current,ctx=c?.getContext("2d");if(!c||!ctx)return;
  let raf=0;
  const draw=()=>{
   const g=game.current;ctx.fillStyle="#0b0c0a";ctx.fillRect(0,0,W,H);
   ctx.strokeStyle="rgba(198,255,61,.08)";for(let x=0;x<=W;x+=CELL){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke()}for(let y=0;y<=H;y+=CELL){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
   ctx.fillStyle="#ff3db4";ctx.fillRect(g.food.x*CELL+2,g.food.y*CELL+2,CELL-4,CELL-4);
   g.snake.forEach((p,i)=>{ctx.fillStyle=i===0?"#37e6f5":"#c6ff3d";ctx.fillRect(p.x*CELL+1,p.y*CELL+1,CELL-2,CELL-2)});
   if(!g.started||!g.alive){ctx.fillStyle="#f3f1ea";ctx.font="bold 14px ui-monospace,monospace";ctx.textAlign="center";ctx.fillText(g.alive?"PRESS START TO PLAY":"GAME OVER — RESTART",W/2,H/2+5)}
   raf=requestAnimationFrame(draw);
  };draw();return()=>cancelAnimationFrame(raf);
 },[frame]);
 useEffect(()=>{
  const c=canvas.current;if(!c)return;
  const key=(e)=>{const map={ArrowUp:{x:0,y:-1},w:{x:0,y:-1},ArrowDown:{x:0,y:1},s:{x:0,y:1},ArrowLeft:{x:-1,y:0},a:{x:-1,y:0},ArrowRight:{x:1,y:0},d:{x:1,y:0}};const d=map[e.key]||map[e.key.toLowerCase()];if(!d)return;e.preventDefault();const g=game.current;if(d.x!==-g.dir.x||d.y!==-g.dir.y)g.next=d;};
  c.addEventListener("keydown",key);return()=>c.removeEventListener("keydown",key);
 },[]);
 useEffect(()=>{
  if(status!=="playing")return;
  const timer=window.setInterval(()=>{
   const g=game.current;if(!g.alive)return;
   g.dir=g.next;const head={x:g.snake[0].x+g.dir.x,y:g.snake[0].y+g.dir.y};
   const eating=head.x===g.food.x&&head.y===g.food.y;
   const body=eating?g.snake:g.snake.slice(0,-1);
   if(head.x<0||head.x>=COLS||head.y<0||head.y>=ROWS||body.some(p=>p.x===head.x&&p.y===head.y)){g.alive=false;setStatus("over");playSfx("gameover");return;}
   g.snake=[head,...g.snake.slice(0,eating?g.snake.length:g.snake.length-1)];
   if(eating){g.score+=10;setScore(g.score);setHigh((prev)=>{const next=Math.max(prev,g.score);try{localStorage.setItem("daniyal-snake-high",String(next))}catch{}return next});g.food=foodFor(g.snake);playSfx("coin");}
  },125);
  return()=>clearInterval(timer);
 },[status]);
 const start=()=>{if(status==="over")reset();const g=game.current;g.started=true;setStatus("playing");};
 const steer=(x,y)=>{const g=game.current;if(x!==-g.dir.x||y!==-g.dir.y)g.next={x,y};};
 return <div className="brut-card space-y-4 p-4">
  <div className="flex items-center justify-between"><p className="hud-label">Snake / Score {score} / Best {high}</p><span className="tag">{status.toUpperCase()}</span></div>
  <canvas ref={canvas} width={W} height={H} tabIndex={0} aria-label="Snake arcade game. Use arrow keys or WASD." className="block h-auto w-full touch-none border-2 border-line outline-none focus-visible:border-cyan"/>
  <div className="flex flex-wrap gap-3"><button className="brut-btn brut-btn-primary" onClick={start}>{status==="playing"?"Playing":status==="over"?"Play again":"Start game"}</button><button className="brut-btn" onClick={reset}>Reset</button></div>
  <div className="mx-auto grid w-36 grid-cols-3 gap-1 sm:hidden" aria-label="Touch controls">
   <span/><button className="brut-btn justify-center" onClick={()=>steer(0,-1)}>↑</button><span/>
   <button className="brut-btn justify-center" onClick={()=>steer(-1,0)}>←</button><button className="brut-btn justify-center" onClick={()=>steer(0,1)}>↓</button><button className="brut-btn justify-center" onClick={()=>steer(1,0)}>→</button>
  </div>
  <p className="font-mono text-xs text-muted">Arrow keys or WASD. Eat the food, avoid walls and your own tail.</p>
 </div>;
}
