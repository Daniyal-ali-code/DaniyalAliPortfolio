"use client";

import { useEffect, useState } from "react";

const outfits = ["hoodie", "suit", "developer", "cyberpunk"] as const;
type Outfit = typeof outfits[number];
type Pose = "idle" | "wave" | "typing" | "celebrate";

const labels: Record<Outfit, string> = {
  hoodie: "Signature hoodie",
  suit: "Formal two-piece suit",
  developer: "Developer hoodie and headphones",
  cyberpunk: "Cyberpunk long coat",
};

export default function Avatar() {
  const [outfitIndex, setOutfitIndex] = useState(0);
  const [pose, setPose] = useState<Pose>("idle");
  const [hint, setHint] = useState("Click me to change outfit");
  const outfit = outfits[outfitIndex];

  useEffect(() => {
    const onFocus = (event: FocusEvent) => {
      const target = event.target;
      if (target instanceof HTMLElement && target.id === "term-input") setPose("typing");
    };
    const onBlur = (event: FocusEvent) => {
      const target = event.target;
      if (target instanceof HTMLElement && target.id === "term-input") setPose("idle");
    };
    window.addEventListener("focusin", onFocus);
    window.addEventListener("focusout", onBlur);
    return () => {
      window.removeEventListener("focusin", onFocus);
      window.removeEventListener("focusout", onBlur);
    };
  }, []);

  const changeOutfit = () => {
    setOutfitIndex((current) => (current + 1) % outfits.length);
    setPose("wave");
    setHint("New look unlocked · click to cycle");
    window.setTimeout(() => setPose("idle"), 1100);
  };

  return (
    <div className="avatar-stage w-full max-w-[15rem]">
      <button type="button" onClick={changeOutfit} className="group mx-auto flex w-full flex-col items-center rounded-xl p-2 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan" aria-label={`Change avatar outfit. Current outfit: ${labels[outfit]}`} title="Click to change outfit">
        <span className="hud-label mb-1 text-[0.62rem]">PLAYER_01 / DANIYAL</span>
        <svg viewBox="0 0 160 190" role="img" aria-label={`Pixel-art character wearing ${labels[outfit]}`} className={`avatar-character h-44 w-40 overflow-visible ${pose === "wave" ? "avatar-wave" : "avatar-idle"}`} shapeRendering="crispEdges">
          <ellipse cx="80" cy="181" rx="39" ry="5" fill="#c6ff3d" opacity=".22" />
          {/* legs and shoes */}
          <path d="M59 126h18v35H62zM84 126h18v35H87z" fill="#171b26" />
          <path d="M58 157h22v10H54v-5zM84 157h22v10H82v-5z" fill="#080a0e" />
          <path d="M55 164h25v5H53zM82 164h26v5H82z" fill="#c6ff3d" />
          {/* torso silhouette */}
          <path d="M55 78h50l10 48-13 9H59l-12-9z" fill={outfit === "suit" ? "#171923" : outfit === "developer" ? "#aeb8c4" : outfit === "cyberpunk" ? "#10151c" : "#171b26"} />
          {outfit === "suit" ? (
            <>
              <path d="M69 78h22l-3 49H72z" fill="#f1f1e9" />
              <path d="M76 83h9l-3 26-4 0z" fill="#c6ff3d" />
              <path d="M55 79l17 8-8 20-14-14zM105 79L88 87l8 20 14-14z" fill="#242a36" />
              <path d="M54 110h55v7H54z" fill="#303746" />
            </>
          ) : outfit === "developer" ? (
            <>
              <path d="M72 82h16v12H72z" fill="#8793a2" />
              <path d="M59 87l13 7-8 18-12-10zM101 87l-13 7 8 18 12-10z" fill="#8793a2" />
              <path d="M67 80h26v5H67z" fill="#37e6f5" />
            </>
          ) : (
            <>
              <path d="M73 79h14v12H73z" fill="#080a0e" />
              <path d="M55 88l16 8-8 19-14-12zM105 88l-16 8 8 19 14-12z" fill={outfit === "cyberpunk" ? "#242d37" : "#252b36"} />
              <path d="M59 114h8v4h-8zM94 114h8v4h-8z" fill="#c6ff3d" />
            </>
          )}
          {outfit === "cyberpunk" && <path d="M51 82h13l-4 67-12-13zM96 82h13l13 54-13 13z" fill="#111923" />}
          {/* neck and face */}
          <path d="M72 66h17v18H72z" fill="#c98769" />
          <path d="M57 36h47v35L94 82H68L57 69z" fill="#d99a79" />
          <path d="M56 45h6v22h-6zM99 45h6v19h-6z" fill="#b97961" />
          <path d="M65 53h7v4h-7zM88 53h7v4h-7z" fill="#15151a" />
          <path d="M77 66h12v4H77z" fill="#57352f" />
          <path d="M72 72h19v5H72z" fill="#34272a" />
          {/* hair */}
          <path d="M54 47V30h7V19h10V13h26v7h8v12h6v22h-8V42h-8V32H82v7H69v8H61v12h-7z" fill="#171923" />
          <path d="M62 23h9v-5h20v5h9v8H82v6H68v8h-7z" fill="#242936" />
          <path d="M70 19h8v5h-8zM92 20h8v5h-8z" fill="#343b4b" />
          {/* hairline and eyebrows */}
          <path d="M64 47h8v3h-8zM88 47h8v3h-8z" fill="#171923" />
          {outfit === "developer" && <><path d="M48 43h8v22h-8zM104 43h8v22h-8z" fill="#c6ff3d"/><path d="M45 46h5v16h-5zM112 46h5v16h-5z" fill="#37e6f5"/></>}
          {pose === "wave" && <path d="M110 89h8V72h6V61h7v18h-6v18h-9v8h-6z" fill="#d99a79" />}
          {pose === "typing" && <path d="M105 103h12v6h-12z" fill="#d99a79" />}
          {pose === "celebrate" && <path d="M110 91h8V75h6V62h7v20h-6v18h-9v8h-6z" fill="#d99a79" />}
        </svg>
        <span className="hud-label mt-1 text-[0.62rem]">{labels[outfit]}</span>
        <span className="mt-1 text-[0.65rem] text-muted">{hint}</span>
      </button>
    </div>
  );
}