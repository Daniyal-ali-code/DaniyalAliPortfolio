"use client";
import { useEffect, useRef, useState } from "react";
import { playSfx } from "@/lib/audio";
const W=480,H=320,PW=82,PH=10;
const fresh=()=>({x:W/2,y:H/2,vx:3.2,vy:2.8,paddle:W/2,cpu:W/2,player:0,opponent:0,running:false,last:0});
export default function PongGame(){
 const canvas=useRef(null),g=useRef(fresh()),[score,setScore]=useState("0 : 0"),[high,setHigh]=useState(0),[status,setStatus]=useState("ready"),[frame,setFrame]=useState(0);
 useEffect(()=>{try{setHigh(Number(localStorage.getItem("daniyal-pong-high"))||0)}catch{}},[]);
 const reset=()=>{g.current=fresh();setScore("0 : 0");setStatus("ready");setFrame(v=>v+1);};
 useEffect(()=>{
  const c=canvas.current,ctx=c?.getContext("2d");if(!c||!ctx)return;let raf=0;
  const loop=(now)=>{
   const s=g.current;
   if(s.running&&now-s.last>16){
    s.last=now;s.x+=s.vx;s.y+=s.vy;
    if(s.x<7||s.x>W-7)s.vx*=-1;
    if(s.y>H-24&&s.y<H-8&&s.vy>0&&s.x>s.paddle-PW/2-6&&s.x<s.paddle+PW/2+6){s.vy=-Math.abs(s.vy);s.vx+=(s.x-s.paddle)*.025;playSfx("hit")}
    if(s.y<24&&s.y>8&&s.vy<0&&s.x>s.cpu-PW/2-6&&s.x<s.cpu+PW/2+6)s.vy=Math.abs(s.vy);
    s.cpu+=(s.x-s.cpu)*.055;
    if(s.y<0||s.y>H){if(s.y<0){s.player++;setHigh((prev)=>{const next=Math.max(prev,s.player);try{localStorage.setItem("daniyal-pong-high",String(next))}catch{}return next})}else s.opponent++;setScore(s.player+" : "+s.opponent);playSfx("coin");s.x=W/2;s.y=H/2;s.vx=(Math.random()>.5?1:-1)*3.2;s.vy=s.y<0?2.8:-2.8;}
   }
   ctx.fillStyle="#0b0c0a";ctx.fillRect(0,0,W,H);ctx.strokeStyle="rgba(198,255,61,.25)";ctx.setLineDash([7,8]);ctx.beginPath();ctx.moveTo(W/2,0);ctx.lineTo(W/2,H);ctx.stroke();ctx.setLineDash([]);
   ctx.fillStyle="#c6ff3d";ctx.fillRect(s.paddle-PW/2,H-22,PW,PH);ctx.fillStyle="#37e6f5";ctx.fillRect(s.cpu-PW/2,12,PW,PH);ctx.fillStyle="#f3f1ea";ctx.fillRect(s.x-6,s.y-6,12,12);
   if(!s.running){ctx.fillStyle="#f3f1ea";ctx.font="bold 14px ui-monospace,monospace";ctx.textAlign="center";ctx.fillText("PRESS START TO PLAY",W/2,H/2+45)}
   raf=requestAnimationFrame(loop);
  };raf=requestAnimationFrame(loop);return()=>cancelAnimationFrame(raf);
 },[frame]);
 useEffect(()=>{
  const c=canvas.current;if(!c)return;
  const move=(e)=>{const r=c.getBoundingClientRect();g.current.paddle=Math.max(PW/2,Math.min(W-PW/2,(e.clientX-r.left)*W/r.width));};
  const key=(e)=>{if(e.key==="ArrowLeft"||e.key.toLowerCase()==="a")g.current.paddle=Math.max(PW/2,g.current.paddle-22);if(e.key==="ArrowRight"||e.key.toLowerCase()==="d")g.current.paddle=Math.min(W-PW/2,g.current.paddle+22);};
  c.addEventListener("pointermove",move);c.addEventListener("keydown",key);return()=>{c.removeEventListener("pointermove",move);c.removeEventListener("keydown",key)};
 },[]);
 return <div className="brut-card space-y-4 p-4">
  <div className="flex items-center justify-between"><p className="hud-label">Pong / You : CPU / Best {high}</p><p className="font-mono text-xl text-lime">{score}</p></div>
  <canvas ref={canvas} width={W} height={H} tabIndex={0} aria-label="Pong game. Move your paddle with mouse or arrow keys." className="block h-auto w-full touch-none border-2 border-line outline-none focus-visible:border-cyan"/>
  <div className="flex flex-wrap gap-3"><button className="brut-btn brut-btn-primary" onClick={()=>{g.current.running=true;setStatus("playing")}}>{status==="playing"?"Resume":"Start game"}</button><button className="brut-btn" onClick={reset}>Reset score</button></div>
  <p className="font-mono text-xs text-muted">Move your paddle with the mouse or arrow keys. The CPU controls the opposite side.</p>
 </div>;
}
