"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { jasmine, rose, type Sprite } from "./flowerSprites";

/**
 * The furniture of the entrance scene: wall lamps and golden vases with palms, drawn as svg, plus a few light effects.
 * Everything is sized in the scene's own units (the scene is a container, so cqw/cqh are percentages of the screen).
 */

/** A brass wall lamp with a warm glass shade, and the pool of light it throws on the wall. */
export function Lamp({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <div className={`pointer-events-none absolute ${className}`} style={style} aria-hidden>
      <div className="absolute left-1/2 top-1/2 h-[230%] w-[330%] -translate-x-1/2 -translate-y-[44%] rounded-full [background:radial-gradient(closest-side,rgba(255,196,110,.62),rgba(255,170,80,.22)_55%,transparent)]" />
      <svg viewBox="0 0 40 78" className="relative block h-auto w-full drop-shadow-[0_2px_4px_rgba(0,0,0,.55)]">
        <defs>
          <linearGradient id="lamp-brass" x1="0" x2="1"><stop offset="0" stopColor="#6e4a12" /><stop offset=".35" stopColor="#f3d489" /><stop offset=".6" stopColor="#c9983a" /><stop offset="1" stopColor="#6e4a12" /></linearGradient>
          <linearGradient id="lamp-glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3cf" /><stop offset=".5" stopColor="#ffd98a" /><stop offset="1" stopColor="#f0a53c" /></linearGradient>
        </defs>
        <path d="M12 3h16l-2 6H14z" fill="url(#lamp-brass)" />
        <rect x="10" y="8" width="20" height="4" rx="1.5" fill="url(#lamp-brass)" />
        <path d="M11 12h18c1 12 1.5 30 3 40H8c1.5-10 2-28 3-40z" fill="url(#lamp-glass)" stroke="#a9772a" strokeWidth="1.1" />
        <path d="M15 14c-.4 12-.8 26-1.8 36" stroke="#fffbe9" strokeWidth="2.2" strokeLinecap="round" opacity=".7" />
        <path d="M13 22h14M12.4 34h15.2" stroke="#b3822f" strokeWidth=".7" opacity=".55" />
        <rect x="7" y="51" width="26" height="4.5" rx="1.5" fill="url(#lamp-brass)" />
        <path d="M14 55h12l-1.5 8h-9z" fill="url(#lamp-brass)" />
        <rect x="16" y="62" width="8" height="12" rx="1.5" fill="url(#lamp-brass)" />
      </svg>
    </div>
  );
}

const BW = 130, BH = 282, BS = 4; // arrangement canvas: design units and pixels per unit

type Rng = () => number;
const lcg = (seed: number): Rng => { let a = seed; return () => (a = (a * 16807) % 2147483647) / 2147483647; };

/** One banana leaf: a long blade arching out from (x, y) at `deg` from vertical, with a midrib, parallel side veins and a few natural splits. */
function bananaLeaf(ctx: CanvasRenderingContext2D, rnd: Rng, x: number, y: number, deg: number, len: number, shade: number, wf = 1) {
  const th = (deg * Math.PI) / 180, sx = Math.sin(th), cy = Math.cos(th), side = Math.abs(sx);
  const P0 = { x, y }, C = { x: x + sx * len * 0.55, y: y - cy * len * 0.78 }, E = { x: x + sx * len, y: y - cy * len * 0.3 + len * 0.52 * side };
  const at = (t: number) => ({ x: (1 - t) * (1 - t) * P0.x + 2 * (1 - t) * t * C.x + t * t * E.x, y: (1 - t) * (1 - t) * P0.y + 2 * (1 - t) * t * C.y + t * t * E.y });
  const tan = (t: number) => { const dx = 2 * (1 - t) * (C.x - P0.x) + 2 * t * (E.x - C.x), dy = 2 * (1 - t) * (C.y - P0.y) + 2 * t * (E.y - C.y), l = Math.hypot(dx, dy); return { x: dx / l, y: dy / l }; };
  const wmax = len * 0.235 * wf;
  const half = (t: number) => wmax * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.72)), 0.85) * (1 - 0.18 * t) + 0.4;
  const N = 46;
  const edge = (t: number, sd: number) => { const p = at(t), q = tan(t), w = half(t) * (sd < 0 ? 0.94 : 1.04); return { x: p.x - q.y * w * sd, y: p.y + q.x * w * sd }; };

  ctx.save();
  ctx.shadowColor = "rgba(0,35,0,.38)"; ctx.shadowBlur = 5 * BS; ctx.shadowOffsetY = 2 * BS;
  ctx.beginPath();
  for (let i = 0; i <= N; i++) { const e = edge(i / N, -1); i ? ctx.lineTo(e.x, e.y) : ctx.moveTo(e.x, e.y); }
  for (let i = N; i >= 0; i--) { const e = edge(i / N, 1); ctx.lineTo(e.x, e.y); }
  ctx.closePath();
  const g = ctx.createLinearGradient(P0.x, P0.y, E.x, E.y);
  g.addColorStop(0, `hsl(112 58% ${13 + shade}%)`); g.addColorStop(0.55, `hsl(104 54% ${22 + shade}%)`); g.addColorStop(1, `hsl(94 56% ${32 + shade}%)`);
  ctx.fillStyle = g; ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.clip();
  // lighter half-blade along the midrib, as banana leaves catch the light there
  ctx.beginPath();
  for (let i = 0; i <= N; i++) { const t = i / N, p = at(t), q = tan(t), w = half(t) * 0.55; const e = { x: p.x - q.y * w, y: p.y + q.x * w }; i ? ctx.lineTo(e.x, e.y) : ctx.moveTo(e.x, e.y); }
  for (let i = N; i >= 0; i--) { const t = i / N, p = at(t); ctx.lineTo(p.x, p.y); }
  ctx.fillStyle = "rgba(190,230,110,.16)"; ctx.fill();
  // parallel veins sweeping out and towards the tip
  for (let t = 0.03; t < 0.99; t += 0.012) {
    const p = at(t), q = tan(t), w = half(t);
    for (const sd of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - q.y * w * sd + q.x * w * 0.5, p.y + q.x * w * sd + q.y * w * 0.5);
      ctx.strokeStyle = (Math.round(t * 80) % 2) ? "rgba(10,55,10,.22)" : "rgba(205,238,140,.18)"; ctx.lineWidth = 0.45; ctx.stroke();
    }
  }
  // natural splits, where wind has torn the blade along a vein
  ctx.globalCompositeOperation = "destination-out";
  for (let k = 0; k < 9; k++) {
    const t = 0.18 + rnd() * 0.72, sd = rnd() < 0.5 ? -1 : 1, p = at(t), q = tan(t), w = half(t);
    ctx.beginPath(); ctx.moveTo(p.x - q.y * w * sd * 1.15 + q.x * w * 0.58, p.y + q.x * w * sd * 1.15 + q.y * w * 0.58);
    ctx.lineTo(p.x - q.y * w * sd * 0.5 + q.x * w * 0.25, p.y + q.x * w * sd * 0.5 + q.y * w * 0.25);
    ctx.lineWidth = 0.8 + rnd() * 0.5; ctx.stroke();
  }
  ctx.globalCompositeOperation = "source-over";
  ctx.restore();
  // the midrib: thick and pale at the base, thinning to the tip
  for (let i = 0; i < N; i++) {
    const a = at(i / N), b = at((i + 1) / N);
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
    ctx.strokeStyle = `hsl(88 45% ${56 + shade}%)`; ctx.lineWidth = 2.1 * (1 - i / N) + 0.5; ctx.lineCap = "round"; ctx.stroke();
  }
}

/** brass: dark at the edges, bright just left of centre, like a polished curved surface */
const gradCtx = () => document.createElement("canvas").getContext("2d")!;
function brass(x0: number, x1: number) {
  const g = gradCtx().createLinearGradient(x0, 0, x1, 0);
  g.addColorStop(0, "#4d3009"); g.addColorStop(0.16, "#a97a22"); g.addColorStop(0.34, "#f7de8c"); g.addColorStop(0.5, "#d9a843"); g.addColorStop(0.74, "#a8761c"); g.addColorStop(1, "#4a2e08");
  return g;
}

/** a solid of revolution seen from the side: `prof` lists [y, half-width] from top to bottom around the centre line x */
function turned(ctx: CanvasRenderingContext2D, x: number, prof: [number, number][], fill: CanvasGradient | string) {
  ctx.beginPath();
  prof.forEach(([y, w], i) => (i ? ctx.lineTo(x - w, y) : ctx.moveTo(x - w, y)));
  for (let i = prof.length - 1; i >= 0; i--) ctx.lineTo(x + prof[i][1], prof[i][0]);
  ctx.closePath();
  ctx.fillStyle = fill; ctx.fill();
  ctx.strokeStyle = "rgba(60,36,6,.7)"; ctx.lineWidth = 0.4; ctx.stroke();
}

function lotus(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number) {
  const rows = [
    { angles: [-64, -42, -21, 0, 21, 42, 64], len: 0.95, wid: 0.34, tone: 0 },
    { angles: [-48, -24, 0, 24, 48], len: 0.8, wid: 0.36, tone: 1 },
    { angles: [-26, 0, 26], len: 0.62, wid: 0.38, tone: 2 },
  ];
  for (const row of rows) {
    for (const a of row.angles) {
      ctx.save();
      ctx.translate(cx, cy); ctx.rotate((a * Math.PI) / 180);
      const L = size * row.len, W = size * row.wid;
      const g = ctx.createLinearGradient(0, 0, 0, -L);
      g.addColorStop(0, "#fde3ec"); g.addColorStop(0.45, `hsl(334 70% ${76 - row.tone * 3}%)`); g.addColorStop(1, `hsl(330 72% ${58 - row.tone * 4}%)`);
      ctx.shadowColor = "rgba(60,0,30,.35)"; ctx.shadowBlur = 1.2 * BS;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(W, -L * 0.2, W * 0.9, -L * 0.7, 0, -L); ctx.bezierCurveTo(-W * 0.9, -L * 0.7, -W, -L * 0.2, 0, 0); ctx.closePath();
      ctx.fillStyle = g; ctx.fill(); ctx.shadowColor = "transparent";
      ctx.strokeStyle = "rgba(150,30,80,.35)"; ctx.lineWidth = 0.25; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -L * 0.1); ctx.lineTo(0, -L * 0.85); ctx.strokeStyle = "rgba(255,255,255,.28)"; ctx.lineWidth = 0.35; ctx.stroke();
      ctx.restore();
    }
  }
  const c = ctx.createRadialGradient(cx, cy - size * 0.1, 0, cx, cy - size * 0.1, size * 0.18);
  c.addColorStop(0, "#ffe36a"); c.addColorStop(1, "#e49a1c");
  ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(cx, cy - size * 0.1, size * 0.16, size * 0.07, 0, 0, Math.PI * 2); ctx.fill();
}

function petal(ctx: CanvasRenderingContext2D, x: number, y: number, rot: number, size: number, hue = 338) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(rot); ctx.scale(1, 0.62);
  const g = ctx.createLinearGradient(0, 0, 0, -size);
  g.addColorStop(0, `hsl(${hue} 70% 48%)`); g.addColorStop(1, `hsl(${hue} 78% 72%)`);
  ctx.shadowColor = "rgba(40,10,0,.4)"; ctx.shadowBlur = 1.4 * BS; ctx.shadowOffsetY = 0.6 * BS;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(size * 0.55, -size * 0.1, size * 0.6, -size * 0.8, 0, -size); ctx.bezierCurveTo(-size * 0.6, -size * 0.8, -size * 0.55, -size * 0.1, 0, 0);
  ctx.fillStyle = g; ctx.fill();
  ctx.restore();
}

function paintDeepa(ctx: CanvasRenderingContext2D, seed: number) {
  const rnd = lcg(seed);
  const jas = [jasmine(3), jasmine(8), jasmine(13)], ros = [rose(5, 352, 40), rose(18, 355, 36)];
  const bloom = (list: Sprite[], x: number, y: number, size: number) => {
    ctx.save();
    ctx.shadowColor = "rgba(40,20,0,.45)"; ctx.shadowBlur = size * 0.22 * BS; ctx.shadowOffsetY = size * 0.1 * BS;
    ctx.translate(x, y); ctx.rotate(rnd() * 6.28);
    ctx.drawImage(list[Math.floor(rnd() * list.length)].canvas, -size / 2, -size / 2, size, size);
    ctx.restore();
  };
  ctx.scale(BS, BS);
  const cx = 64;

  // banana leaves standing up behind everything
  for (const [deg, len, sh] of [[-78, 66, -4], [74, 74, -3], [-34, 104, -1], [26, 128, 1], [58, 96, 2], [-8, 112, 3]] as const) bananaLeaf(ctx, rnd, cx + 4, 228, deg, len, sh, 0.8);

  // the brass pot on the left, with a jasmine strand wound round its neck and belly
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.4)"; ctx.shadowBlur = 3 * BS;
  turned(ctx, 23, [[168, 9.5], [171, 7], [178, 5.6], [186, 8], [198, 15], [212, 20], [228, 18.5], [246, 12]], brass(3, 43));
  ctx.restore();
  ctx.beginPath(); ctx.ellipse(23, 168, 9.5, 2.4, 0, 0, Math.PI * 2); ctx.fillStyle = "#3a2406"; ctx.fill();
  for (let i = 0; i < 20; i++) {
    const t = i / 19;
    bloom(jas, 23 + Math.sin(t * 3.4 - 0.3) * 17 + 2, 184 + t * 56 + Math.sin(t * 9) * 2, 7.5);
  }

  // the tall standing lamp (deepa stambha), planted in the bowl
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.45)"; ctx.shadowBlur = 3 * BS;
  const stem = brass(cx - 9, cx + 9);
  turned(ctx, cx, [[88, 0.5], [94, 1.6], [100, 2.6], [104, 1.4], [108, 3.6], [113, 3.6], [117, 1.6], [122, 2.4], [130, 1.8]], stem);   // finial
  turned(ctx, cx, [[128, 2], [134, 5], [138, 2.2], [150, 2.1], [156, 5.6], [160, 6.6], [165, 5.4], [170, 2.3], [190, 2.3], [196, 6.6], [201, 8], [206, 6.4], [211, 2.6], [226, 2.8], [240, 11], [246, 13]], stem); // shaft with its knobs
  ctx.restore();
  // the oil plate and its five wicks
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.4)"; ctx.shadowBlur = 2 * BS;
  turned(ctx, cx, [[118, 26], [121, 28], [124, 25], [128, 12], [131, 3]], brass(cx - 28, cx + 28));
  ctx.beginPath(); ctx.ellipse(cx, 118.2, 26, 3.6, 0, 0, Math.PI * 2); ctx.fillStyle = brass(cx - 26, cx + 26); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx, 118.8, 22, 2.6, 0, 0, Math.PI * 2); ctx.fillStyle = "#6b4510"; ctx.fill();
  ctx.restore();
  for (const dx of [-21, -10.5, 0, 10.5, 21]) {
    const fx = cx + dx, tall = dx === 0 ? 1.15 : 1;
    ctx.fillStyle = "#c79a3a"; ctx.fillRect(fx - 1.2, 115.5, 2.4, 3);
    const fg = ctx.createRadialGradient(fx, 111, 0, fx, 111, 7 * tall);
    fg.addColorStop(0, "#fffbe0"); fg.addColorStop(0.35, "#ffd15a"); fg.addColorStop(0.75, "#f58a1c"); fg.addColorStop(1, "rgba(235,90,10,0)");
    ctx.save(); ctx.shadowColor = "rgba(255,170,40,.9)"; ctx.shadowBlur = 5 * BS;
    ctx.beginPath(); ctx.moveTo(fx, 117); ctx.bezierCurveTo(fx + 2.8, 114, fx + 1.8, 109.5, fx, 104.5 - tall * 2); ctx.bezierCurveTo(fx - 1.8, 109.5, fx - 2.8, 114, fx, 117);
    ctx.fillStyle = fg; ctx.fill(); ctx.restore();
  }

  // the wide brass bowl (urli): brass body, dark water, a lotus and floating jasmine
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.5)"; ctx.shadowBlur = 4 * BS; ctx.shadowOffsetY = 1.5 * BS;
  const body = brass(cx - 60, cx + 60);
  ctx.beginPath(); ctx.moveTo(cx - 60, 233); ctx.bezierCurveTo(cx - 59, 252, cx - 46, 264, cx - 30, 266); ctx.lineTo(cx + 30, 266); ctx.bezierCurveTo(cx + 46, 264, cx + 59, 252, cx + 60, 233); ctx.closePath();
  ctx.fillStyle = body; ctx.fill();
  ctx.restore();
  ctx.strokeStyle = "rgba(70,40,6,.55)"; ctx.lineWidth = 0.5;
  for (const [yy, k] of [[244, 1], [254, 0.86]] as const) { ctx.beginPath(); ctx.moveTo(cx - 59 * k, yy); ctx.quadraticCurveTo(cx, yy + 5, cx + 59 * k, yy); ctx.stroke(); }
  for (let i = 0; i < 16; i++) {                                   // engraved ornament band
    const t = (i + 0.5) / 16, x = cx - 52 + t * 104, y = 249 + Math.sin(t * Math.PI) * 2.5;
    ctx.beginPath(); ctx.arc(x, y, 1.1, 0, 6.28); ctx.fillStyle = "rgba(90,56,10,.55)"; ctx.fill();
  }
  ctx.beginPath(); ctx.ellipse(cx, 233, 60, 9.5, 0, 0, Math.PI * 2); ctx.fillStyle = brass(cx - 60, cx + 60); ctx.fill();
  const water = ctx.createLinearGradient(0, 226, 0, 240);
  water.addColorStop(0, "#5b3d10"); water.addColorStop(0.6, "#a8761f"); water.addColorStop(1, "#d6a846");
  ctx.beginPath(); ctx.ellipse(cx, 233.4, 55.5, 7.4, 0, 0, Math.PI * 2); ctx.fillStyle = water; ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx, 228, 34, 2, 0, 0, Math.PI * 2); ctx.fillStyle = "rgba(255,240,190,.18)"; ctx.fill();
  for (const [dx, dy, sz] of [[-36, 2, 8], [-22, 4.5, 8.5], [27, 3, 8], [38, 0.5, 7.5], [-12, -1, 7], [14, 5, 8.5], [46, 3.5, 6.5], [-45, 0.5, 6.5]] as const) bloom(jas, cx + dx, 233 + dy, sz);
  lotus(ctx, cx + 2, 232, 30);
  bloom(ros, cx - 30, 235.5, 8);

  // the small bowl of jasmine at the front left
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.45)"; ctx.shadowBlur = 3 * BS;
  ctx.beginPath(); ctx.moveTo(3, 262); ctx.bezierCurveTo(4, 273, 13, 279, 22, 279); ctx.bezierCurveTo(32, 279, 39, 273, 41, 262); ctx.closePath(); ctx.fillStyle = brass(3, 41); ctx.fill();
  ctx.restore();
  ctx.beginPath(); ctx.ellipse(22, 262, 19.5, 4.6, 0, 0, Math.PI * 2); ctx.fillStyle = brass(2, 42); ctx.fill();
  ctx.beginPath(); ctx.ellipse(22, 262.4, 16.5, 3.4, 0, 0, Math.PI * 2); ctx.fillStyle = "#6b4510"; ctx.fill();
  for (let i = 0; i < 16; i++) bloom(jas, 22 + (rnd() - 0.5) * 30, 258.5 + (rnd() - 0.5) * 5 - (i > 8 ? 2 : 0), 9 + rnd() * 2);

  // petals and blossoms fallen on the floor in front
  for (const [x, y, r, sz, hue] of [[52, 276, 0.4, 10, 338], [66, 274, -0.5, 9, 330], [96, 271, 1.2, 9, 340], [84, 279, -1.1, 8, 334], [118, 277, 0.2, 8, 338], [108, 270, 0.9, 7, 330]] as const) petal(ctx, x, y, r, sz, hue);
  for (const [x, y, z] of [[47, 277, 7], [75, 279, 7], [100, 276, 6.5], [122, 271, 6]] as const) bloom(jas, x, y, z);
}

/** A brass standing lamp with a lotus bowl, jasmine and banana leaves (a photo cutout), set on the floor. */
export function DeepaSet({ className = "", style, flip = false }: { className?: string; style?: CSSProperties; flip?: boolean; seed?: number }) {
  return (
    <div className={`pointer-events-none absolute ${className}`} style={{ ...style, ...(flip ? { transform: "scaleX(-1)" } : {}) }} aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/scene-deepa.png" alt="" className="block h-auto w-full [filter:drop-shadow(0_.6cqh_.8cqh_rgba(0,0,0,.45))]" />
      {/* the flames flicker and throw a warm light */}
      <div className="flame-glow absolute left-[28%] top-[30%] aspect-square w-[60%] rounded-full [background:radial-gradient(closest-side,rgba(255,196,96,.5),rgba(255,160,60,.15)_55%,transparent)]" />
    </div>
  );
}

/* ---------- hanging brass diyas on chains, with jasmine garlands ---------- */
const HW = 50, HH = 200, HS = 6;

function chain(ctx: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number) {
  const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 2.3));
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t, ang = Math.atan2(y1 - y0, x1 - x0);
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang + (i % 2 ? Math.PI / 2 : 0));
    ctx.beginPath(); ctx.ellipse(0, 0, 1.45, i % 2 ? 0.8 : 1.05, 0, 0, Math.PI * 2);
    ctx.strokeStyle = brass(-1.5, 1.5); ctx.lineWidth = 0.55; ctx.shadowColor = "rgba(0,0,0,.5)"; ctx.shadowBlur = 0.8 * HS; ctx.stroke();
    ctx.restore();
  }
}

function hangingDiya(ctx: CanvasRenderingContext2D, cx: number, ringY: number, bowlY: number, r: number) {
  const hw = r, depth = r * 0.42;
  chain(ctx, cx - hw * 0.92, bowlY, cx, ringY); chain(ctx, cx + hw * 0.92, bowlY, cx, ringY);
  // back half of the rim, the oil, the wick and the flame
  const body = brass(cx - hw, cx + hw);
  ctx.save(); ctx.shadowColor = "rgba(0,0,0,.5)"; ctx.shadowBlur = 2 * HS; ctx.shadowOffsetY = 1 * HS;
  ctx.beginPath(); ctx.moveTo(cx - hw, bowlY); ctx.bezierCurveTo(cx - hw * 0.95, bowlY + depth * 1.25, cx - hw * 0.45, bowlY + depth * 1.55, cx, bowlY + depth * 1.55); ctx.bezierCurveTo(cx + hw * 0.45, bowlY + depth * 1.55, cx + hw * 0.95, bowlY + depth * 1.25, cx + hw, bowlY); ctx.closePath();
  ctx.fillStyle = body; ctx.fill(); ctx.restore();
  ctx.beginPath(); ctx.ellipse(cx, bowlY, hw, depth * 0.55, 0, 0, Math.PI * 2); ctx.fillStyle = brass(cx - hw, cx + hw); ctx.fill();
  const oil = ctx.createLinearGradient(0, bowlY - depth * 0.4, 0, bowlY + depth * 0.4);
  oil.addColorStop(0, "#3d2607"); oil.addColorStop(1, "#c8942c");
  ctx.beginPath(); ctx.ellipse(cx, bowlY + 0.2, hw * 0.84, depth * 0.42, 0, 0, Math.PI * 2); ctx.fillStyle = oil; ctx.fill();
  ctx.strokeStyle = "rgba(255,236,170,.55)"; ctx.lineWidth = 0.35; ctx.beginPath(); ctx.ellipse(cx, bowlY, hw, depth * 0.55, 0, Math.PI * 1.05, Math.PI * 1.55); ctx.stroke();
  ctx.strokeStyle = "rgba(80,48,8,.5)"; ctx.lineWidth = 0.35;                                // engraved bands
  for (const k of [0.45, 0.8]) { ctx.beginPath(); ctx.ellipse(cx, bowlY + depth * k, hw * (1 - k * 0.38), depth * 0.3, 0, 0.1, Math.PI - 0.1); ctx.stroke(); }
  ctx.beginPath(); ctx.arc(cx, bowlY + depth * 1.75, r * 0.12, 0, 6.28); ctx.fillStyle = brass(cx - 2, cx + 2); ctx.fill();   // pendant bead
  const fy = bowlY - 1;
  ctx.fillStyle = "#2a1a06"; ctx.fillRect(cx - 0.45, fy - 1.6, 0.9, 2.2);
  const fg = ctx.createRadialGradient(cx, fy - 4.5, 0, cx, fy - 4.5, r * 0.62);
  fg.addColorStop(0, "#fffdf0"); fg.addColorStop(0.3, "#ffd96a"); fg.addColorStop(0.72, "#f68c1d"); fg.addColorStop(1, "rgba(235,90,10,0)");
  ctx.save(); ctx.shadowColor = "rgba(255,170,40,.95)"; ctx.shadowBlur = 5 * HS;
  ctx.beginPath(); ctx.moveTo(cx, fy - 1.3); ctx.bezierCurveTo(cx + r * 0.3, fy - 3.5, cx + r * 0.2, fy - 6.5, cx, fy - r * 0.95); ctx.bezierCurveTo(cx - r * 0.2, fy - 6.5, cx - r * 0.3, fy - 3.5, cx, fy - 1.3);
  ctx.fillStyle = fg; ctx.fill(); ctx.restore();
}

function paintHanging(ctx: CanvasRenderingContext2D, seed: number) {
  const rnd = lcg(seed);
  const jas = [jasmine(3), jasmine(8), jasmine(13)], ros = [rose(5, 352, 40), rose(18, 355, 36)];
  const bloom = (list: Sprite[], x: number, y: number, size: number) => {
    ctx.save();
    ctx.shadowColor = "rgba(30,15,0,.5)"; ctx.shadowBlur = size * 0.2 * HS; ctx.shadowOffsetY = size * 0.1 * HS;
    ctx.translate(x, y); ctx.rotate(rnd() * 6.28);
    ctx.drawImage(list[Math.floor(rnd() * list.length)].canvas, -size / 2, -size / 2, size, size);
    ctx.restore();
  };
  /** a strand of jasmine along a quadratic curve, on a thread */
  const strand = (x0: number, y0: number, cx: number, cy: number, x1: number, y1: number, n: number, size: number) => {
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(cx, cy, x1, y1);
    ctx.strokeStyle = "#6b5a2a"; ctx.lineWidth = 0.4; ctx.stroke();
    for (let i = 0; i <= n; i++) {
      const t = i / n, u = 1 - t;
      bloom(jas, u * u * x0 + 2 * u * t * cx + t * t * x1 + (rnd() - 0.5) * 1.2, u * u * y0 + 2 * u * t * cy + t * t * y1 + (rnd() - 0.5) * 1.2, size * (0.92 + rnd() * 0.2));
    }
  };
  ctx.scale(HS, HS);
  const A = 36, B = 15;
  // ceiling plate and the chains the two diyas hang from
  ctx.save(); ctx.shadowColor = "rgba(0,0,0,.5)"; ctx.shadowBlur = 2 * HS;
  for (const x of [A, B]) { ctx.beginPath(); ctx.ellipse(x, 1.2, 3.4, 1.4, 0, 0, 6.28); ctx.fillStyle = brass(x - 3.4, x + 3.4); ctx.fill(); }
  ctx.restore();
  chain(ctx, A, 2, A, 44); chain(ctx, B, 2, B, 108);
  for (const [x, y] of [[A, 44], [B, 108]] as const) { ctx.beginPath(); ctx.arc(x, y, 1.6, 0, 6.28); ctx.fillStyle = brass(x - 1.6, x + 1.6); ctx.fill(); }
  hangingDiya(ctx, A, 44, 68, 12.5);
  hangingDiya(ctx, B, 108, 133, 11);
  // jasmine garlands: a swag between the chains up high, a second beneath the first diya, and a long strand with a rose tassel
  strand(B, 20, 26, 40, A, 20, 14, 6.4);
  strand(B, 86, 26, 104, 46, 92, 16, 6.2);
  strand(45, 4, 49, 90, 44.5, 176, 34, 6);
  for (let i = 0; i < 4; i++) bloom(jas, 44.5 + (rnd() - 0.5) * 3, 177 + i * 4, 6.4);
  bloom(ros, 44.5, 188, 9.5);
  ctx.beginPath(); ctx.moveTo(44.5, 176); ctx.lineTo(44.5, 184); ctx.strokeStyle = "#6b5a2a"; ctx.lineWidth = 0.4; ctx.stroke();
}

/** Two brass diyas on chains from the ceiling, with jasmine garlands, hung beside the door. Flames flicker. */
export function HangingDiyas({ className = "", style, flip = false }: { className?: string; style?: CSSProperties; flip?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, HW * HS, HH * HS);
    paintHanging(ctx, 11);
  }, []);
  const glow = "absolute aspect-square w-[160%] rounded-full [background:radial-gradient(closest-side,rgba(255,196,110,.6),rgba(255,170,80,.2)_55%,transparent)]";
  return (
    <div className={`pointer-events-none absolute ${className}`} style={{ ...style, ...(flip ? { transform: `${style?.transform ?? ""} scaleX(-1)` } : {}) }} aria-hidden>
      <div className={`flame-glow ${glow}`} style={{ left: "72%", top: "30%" }} />
      <div className={`flame-glow ${glow}`} style={{ left: "30%", top: "63%", animationDelay: "-1.3s" }} />
      <canvas ref={ref} width={HW * HS} height={HH * HS} className="relative block h-auto w-full" />
    </div>
  );
}
