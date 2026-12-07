import type { ReactNode } from "react";
import Garland from "./Garland";

type Tone = "ivory" | "sand" | "blush" | "hero";

/** A gold corner flourish: two fine lines turning the corner, a curl and small diamonds. Drawn for the top-left; mirrored for the rest. */
function Corner({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={`pointer-events-none absolute h-u54 w-u54 ${className}`} fill="none" stroke="#c9a227" strokeLinecap="round">
      <path d="M3 61V19C3 10 10 3 19 3H61" strokeWidth="1.6" />
      <path d="M11 61V26C11 17.5 17.5 11 26 11H61" strokeWidth=".8" opacity=".6" />
      <path d="M19 3C19 12.5 12.5 19 3 19" strokeWidth="1.2" />
      <path d="M26 11C26 17 22 22 16 24" strokeWidth=".9" opacity=".7" />
      <circle cx="3" cy="3" r="2.4" fill="#c62828" stroke="none" />
      <path d="M31 3l3 3-3 3-3-3zM3 31l3 3-3 3-3-3z" fill="#c9a227" stroke="none" />
    </svg>
  );
}

/** A faint lotus-mandala watermark behind the content of a slide. */
function Mandala() {
  return (
    <svg viewBox="-100 -100 200 200" aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-u560 w-u560 max-w-none -translate-x-1/2 -translate-y-1/2 opacity-[.09]" fill="none" stroke="#1f2a4d" strokeWidth=".6">
      {Array.from({ length: 16 }, (_, i) => <ellipse key={i} cx="0" cy="-62" rx="13" ry="34" transform={`rotate(${i * 22.5})`} />)}
      {Array.from({ length: 12 }, (_, i) => <path key={`p${i}`} d="M0 -34C8 -44 8 -54 0 -60 -8 -54 -8 -44 0 -34Z" transform={`rotate(${i * 30 + 15})`} />)}
      <circle r="96" /><circle r="30" /><circle r="22" strokeDasharray="2 3" />
    </svg>
  );
}

/** Bottom decoration: a slowly turning lotus rising from the frame, with twinkling sparkles either side. */
function Lotus() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-u120 overflow-hidden">
      <svg viewBox="-100 -100 200 200" className="orn-spin absolute left-1/2 top-u30 h-u210 w-u210 max-w-none -translate-x-1/2 opacity-[.34]" fill="none" stroke="#b8860b" strokeWidth=".8">
        {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx="0" cy="-62" rx="12" ry="32" transform={`rotate(${i * 30})`} fill="rgba(241,217,138,.25)" />)}
        {Array.from({ length: 12 }, (_, i) => <path key={`p${i}`} d="M0 -30C7 -40 7 -50 0 -56 -7 -50 -7 -40 0 -30Z" transform={`rotate(${i * 30 + 15})`} />)}
        <circle r="22" /><circle r="14" strokeDasharray="2 3" />
      </svg>
      {[["22%", 0], ["34%", 0.8], ["66%", 0.4], ["78%", 1.2]].map(([x, d], i) => (
        <span key={i} className="orn-twinkle absolute bottom-u40 text-u12 text-gold" style={{ left: x as string, animationDelay: `${d}s` }}>&#10022;</span>
      ))}
    </div>
  );
}

/**
 * One full-screen section of the invitation. It is exactly one screen tall (taller only if a phone is turned sideways), so when the
 * page rests on a slide nothing of the slides above or below is visible. Content sits in a 390-unit-wide column that scales to fit.
 *   - frame:  the gold double line with corner flourishes (turn off for the hero, whose picture fills the slide)
 *   - mandala: the faint lotus pattern behind the content
 *   - bare:   content spans the whole slide width instead of the 390u column
 */
export default function Slide({
  tone = "ivory", mandala = false, frame = true, bare = false, id, className = "", top, children,
}: { tone?: Tone; mandala?: boolean; frame?: boolean; bare?: boolean; id?: string; className?: string; top?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} data-slide className={`slide slide-${tone} relative flex w-full items-center justify-center overflow-hidden ${className}`}>
      {mandala && <Mandala />}
      {top}
      {frame && (
        <>
          <div aria-hidden className="pointer-events-none absolute inset-u10 rounded-u4 border-[1.5px] border-gold/60" />
          <div aria-hidden className="pointer-events-none absolute inset-u14 rounded-u2 border border-maroon-deep/15" />
          <Corner className="left-u10 top-u10" />
          <Corner className="right-u10 top-u10 -scale-x-100" />
          <Corner className="bottom-u10 left-u10 -scale-y-100" />
          <Corner className="bottom-u10 right-u10 -scale-100" />
          <Garland variant="slide" className="left-1/2 top-u12 w-u362 -translate-x-1/2" />
          <Lotus />
        </>
      )}
      <div className={`relative z-10 flex flex-col items-center ${bare ? "w-full" : "w-u390 max-w-full px-u20 py-u30"}`}>{children}</div>
    </section>
  );
}
