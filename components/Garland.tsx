"use client";

import { useEffect, useRef } from "react";
import { jasmine, leaf, rose, type Sprite } from "./flowerSprites";

/**
 * A jasmine-and-rose toran, painted on a canvas from the same shaded flower artwork as the falling flowers: thick strings of
 * jasmine blooms packed along each swag, roses over mango leaves at the ties, and short jasmine drops ending in a rosebud.
 *   - "hero"  : the large garland at the top of the first screen
 *   - "slide" : the slim, shallow one at the top of every other slide (so it never covers a heading)
 */
const LOOK = {
  hero: { w: 390, h: 78, ties: [0, 130, 260, 390], top: 11, sag: 23, bloom: 11.5, rows: 3, tieRose: 27, midRose: 21, leaf: 32, drop: 46, dropRose: 16 },
  slide: { w: 362, h: 34, ties: [9, 77.8, 146.6, 215.4, 284.2, 353], top: 9, sag: 7, bloom: 7.8, rows: 2, tieRose: 17, midRose: 0, leaf: 17, drop: 11, dropRose: 9 },
};
const SCALE = 3; // canvas pixels per design unit, so it stays sharp on phone screens

let art: { jasmine: Sprite[]; rose: Sprite[]; leaf: Sprite[] } | null = null;
const flowers = () =>
  (art ??= { jasmine: [jasmine(3), jasmine(8), jasmine(13)], rose: [rose(5, 352, 40), rose(18, 355, 36), rose(9, 348, 44)], leaf: [leaf(21, 112), leaf(33, 100)] });

function paint(ctx: CanvasRenderingContext2D, v: (typeof LOOK)["hero"]) {
  const f = flowers();
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647); // same garland every time

  const place = (s: Sprite, x: number, y: number, size: number, turn = rnd() * Math.PI * 2, shadow = 0.34) => {
    ctx.save();
    ctx.shadowColor = `rgba(55,45,10,${shadow})`;
    ctx.shadowBlur = size * 0.22 * SCALE;
    ctx.shadowOffsetY = size * 0.1 * SCALE;
    ctx.translate(x, y);
    ctx.rotate(turn);
    ctx.drawImage(s.canvas, -size / 2, -size / 2, size, size);
    ctx.restore();
  };
  const pick = (list: Sprite[]) => list[Math.floor(rnd() * list.length)];
  // a leaf hanging from (x, y), tilted by `deg` from straight down
  const hangLeaf = (x: number, y: number, deg: number, size: number) => {
    const a = (deg * Math.PI) / 180;
    place(pick(f.leaf), x - Math.sin(a) * size * 0.38, y + Math.cos(a) * size * 0.38, size, Math.PI + a);
  };

  ctx.scale(SCALE, SCALE);
  const swags = v.ties.slice(1).map((x1, i) => [v.ties[i], x1]);

  for (const x of v.ties) for (const deg of [-52, 0, 52]) hangLeaf(x, v.top, deg, v.leaf);

  // the jasmine strings: several rows of overlapping blooms around the curve of each swag
  for (const [x0, x1] of swags) {
    const n = Math.ceil((x1 - x0) / (v.bloom * 0.34));
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      for (let r = 0; r < v.rows; r++) {
        const off = (r - (v.rows - 1) / 2) * v.bloom * 0.4;
        place(pick(f.jasmine), x0 + (x1 - x0) * t + (rnd() - 0.5) * 2, v.top + 4 * v.sag * t * (1 - t) + off + (rnd() - 0.5) * 1.6, v.bloom * (0.85 + rnd() * 0.3));
      }
    }
    if (v.midRose) {
      const x = (x0 + x1) / 2;
      hangLeaf(x, v.top + v.sag, -70, v.leaf * 0.6);
      hangLeaf(x, v.top + v.sag, 70, v.leaf * 0.6);
      place(pick(f.rose), x, v.top + v.sag, v.midRose, undefined, 0.45);
    }
  }

  // drops under the inner ties: a short jasmine string finished with a rosebud
  for (const x of v.ties.slice(1, -1)) {
    for (let y = v.top + v.bloom * 0.6; y < v.drop + v.top - v.dropRose * 0.3; y += v.bloom * 0.34) {
      place(pick(f.jasmine), x + (rnd() - 0.5) * 2, y, v.bloom * (0.8 + rnd() * 0.2));
    }
    place(pick(f.rose), x, v.top + v.drop - v.dropRose * 0.15, v.dropRose, undefined, 0.45);
  }

  for (const x of v.ties) place(pick(f.rose), x, v.top, v.tieRose, undefined, 0.5);
}

export default function Garland({ variant = "hero", className = "inset-x-0 top-0 w-full" }: { variant?: keyof typeof LOOK; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const v = LOOK[variant];

  useEffect(() => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, v.w * SCALE, v.h * SCALE);
    paint(ctx, v);
  }, [v]);

  return <canvas ref={ref} width={v.w * SCALE} height={v.h * SCALE} aria-hidden className={`pointer-events-none absolute z-0 h-auto ${className}`} />;
}
