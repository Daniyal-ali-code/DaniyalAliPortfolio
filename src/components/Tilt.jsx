"use client";
import { useRef } from "react";
import { useSettings } from "@/lib/settings";
// 3D tilt that follows the mouse, with a light glare. Disabled for touch, reduced motion, or effects "off".
export default function Tilt({ children, className = "", max = 8 }) {
    const ref = useRef(null);
    const { settings, reduced } = useSettings();
    const enabled = !reduced && settings.effects !== "off";
    const strength = settings.effects === "subtle" ? max * 0.5 : max;
    const onMove = (e) => {
        const el = ref.current;
        if (!enabled || !el || e.pointerType !== "mouse")
            return;
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * strength}deg) rotateY(${(px - 0.5) * strength}deg) translateY(-3px)`;
        el.style.setProperty("--glare-x", `${px * 100}%`);
        el.style.setProperty("--glare-y", `${py * 100}%`);
    };
    const onLeave = () => {
        if (ref.current)
            ref.current.style.transform = "";
    };
    return (<div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className={`tilt ${className}`}>
      {children}
    </div>);
}
