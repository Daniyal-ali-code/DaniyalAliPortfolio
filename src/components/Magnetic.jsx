"use client";
import { useRef } from "react";
import { useSettings } from "@/lib/settings";
// Pulls its child gently toward the cursor. Mouse only; disabled when motion is reduced or effects are off.
export default function Magnetic({ children, strength = 0.25 }) {
    const ref = useRef(null);
    const { settings, reduced } = useSettings();
    const enabled = !reduced && settings.effects !== "off";
    const k = settings.effects === "subtle" ? strength * 0.5 : strength;
    const onMove = (e) => {
        const el = ref.current;
        if (!enabled || !el || e.pointerType !== "mouse")
            return;
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${dx * k}px, ${dy * k}px)`;
    };
    const onLeave = () => {
        if (ref.current)
            ref.current.style.transform = "";
    };
    return (<span ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className="magnetic inline-block">
      {children}
    </span>);
}
