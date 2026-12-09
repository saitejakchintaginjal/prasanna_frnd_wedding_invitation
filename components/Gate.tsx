"use client";

import { useEffect, useRef, useState } from "react";
import { wedding } from "@/lib/config";
import { DeepaSet, HangingDiyas } from "./GateScene";

type Phase = "closed" | "card" | "open";

/** After the doors open, the camera pushes forward through the doorway straight onto the invitation (see .camera-in in
 *  globals.css). The gate is removed once that has finished, which is also the moment auto-scrolling may begin. */
const GATE_DONE_AT = 7000;

export default function Gate() {
  const [phase, setPhase] = useState<Phase>("closed");
  const started = useRef(false);

  useEffect(() => {
    if (phase === "open") return;
    window.scrollTo(0, 0);
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => { root.style.overflow = ""; };
  }, [phase]);

  const start = () => {
    if (started.current) return;
    started.current = true;
    window.dispatchEvent(new Event("invitation:open")); // this tap is the touch that lets the browser play the music
    setPhase("card"); // the doors swing
    document.documentElement.classList.add("revealed"); // the hero sequence plays behind the opening doors
    setTimeout(() => {
      setPhase("open");
      document.documentElement.classList.add("gate-done");
      window.dispatchEvent(new Event("invitation:ready")); // the page is now free to scroll
    }, GATE_DONE_AT);
  };

  if (phase === "open") return null;
  const cardOpen = phase !== "closed";
  const ease = "ease-[cubic-bezier(.65,.05,.25,1)]";

  // The entrance is a small room: a dark-wood wall, a teal panel with the carved doors in it, wall lamps, golden vases with palms and a
  // marble floor. --A is the width of the teal panel; the panel's bottom edge sits on the floor line. Positions of the doors are
  // percentages of the 800 x 1490 panel picture (the panel is 1.8625 times as tall as it is wide).
  const FLOOR = "78cqh";
  const PANEL_H = "calc(var(--A) * 1.8625)";
  const SIDE = "calc((100cqw - var(--A)) / 4)"; // centre of the wall strip on either side of the panel
  const leaf = (left: boolean, still = false) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={left ? "/door/leaf-left.webp" : "/door/leaf-right.webp"}
      alt=""
      draggable={false}
      className={`absolute z-[3] ${left ? "origin-left" : "origin-right"} transition-[transform,filter] duration-[4500ms] ${ease}`}
      style={{
        left: left ? "4.375%" : "49.75%", top: left ? "22.752%" : "22.819%", width: left ? "45.875%" : "45.75%", height: left ? "76.443%" : "76.309%",
        // hinged on the outer edge: the door swings away from the viewer like a door opening inward
        transform: cardOpen && !still ? `rotateY(${left ? 105 : -105}deg)` : "none",
        filter: cardOpen && !still ? "brightness(.6)" : "none",
        backfaceVisibility: "hidden",
      }}
    />
  );
  // eslint-disable-next-line @next/next/no-img-element
  const frame = <img src="/door/frame.webp" alt="" draggable={false} className="absolute inset-0 z-[4] h-full w-full" />;

  return (
    <div className="pointer-events-none fixed inset-y-0 left-1/2 z-50 w-full max-w-[640px] -translate-x-1/2 overflow-hidden [container-type:size]">
      <div className="absolute inset-0 [perspective:1200px]" style={{ pointerEvents: phase === "closed" ? "auto" : "none" }}>
        {/* the whole room: when the doors open the camera moves in and the room rushes past the edges of the screen */}
        <div
          className={`absolute inset-0 ${cardOpen ? "camera-in" : ""}`}
          style={{ ["--A" as string]: "min(76cqw, 38.5cqh)", transformOrigin: "50% 52%" }}
        >
          {/* the dark-wood wall: left side, right side and above the panel. The panel itself is left open, so the doorway shows what is behind it. */}
          {[
            { left: 0, top: 0, bottom: 0, width: "calc((100cqw - var(--A)) / 2)" },
            { right: 0, top: 0, bottom: 0, width: "calc((100cqw - var(--A)) / 2)" },
          ].map((pos, i) => (
            <div key={i} className="absolute bg-[#2a120a]" style={{ ...pos, backgroundImage: "url(/scene-wood.jpg)", backgroundSize: "cover" }} />
          ))}
          {/* light from the lamps and a soft shade at the very top of the wall */}
          <div className="absolute inset-0 [background:linear-gradient(180deg,rgba(20,8,3,.55),transparent_22%,transparent_70%,rgba(20,8,3,.35))]" />

          {/* marble floor: a polished surface with a faint mirror image of the door and a pool of light in front of it */}
          <div className="absolute inset-x-0 bottom-0 overflow-hidden" style={{ top: FLOOR, backgroundImage: "url(/scene-marble.jpg)", backgroundSize: "cover" }}>
            <div className="absolute inset-0 [background:linear-gradient(180deg,rgba(30,14,6,.35),transparent_18%,rgba(255,255,255,.12)_60%,rgba(60,40,20,.18))]" />
            <div
              className={`absolute left-1/2 top-0 -translate-x-1/2 overflow-hidden transition-opacity duration-700 ${cardOpen ? "opacity-0" : "opacity-100"}`}
              style={{ width: "var(--A)", height: "calc(var(--A) * .75)", WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,.42), transparent 88%)", maskImage: "linear-gradient(to bottom, rgba(0,0,0,.42), transparent 88%)" }}
            >
              <div className="absolute inset-x-0 top-0 aspect-[800/1490] [transform:scaleY(-1)]">{leaf(true, true)}{leaf(false, true)}{frame}</div>
            </div>
            <div className="absolute inset-x-0 top-0 h-[1.2cqh] [background:linear-gradient(180deg,#1b0b05,#4a2310)]" />
          </div>

          {/* the teal panel runs up to the top of the screen */}
          <div
            className="absolute z-[3] bg-[#116758] "
            style={{ width: "var(--A)", left: "50%", transform: "translateX(-50%)", top: 0, height: `calc(${FLOOR} - ${PANEL_H} + 1px)`, backgroundImage: "url(/scene-teal-tile.jpg)", backgroundSize: "calc(var(--A) * .75) calc(var(--A) * .5)", backgroundPosition: "left bottom", boxShadow: "2px 0 0 rgba(224,180,84,.9), -2px 0 0 rgba(224,180,84,.9), 5px 0 0 rgba(26,10,4,.75), -5px 0 0 rgba(26,10,4,.75)" }}
          />

          {/* the teal panel with the carved doors; its edge is trimmed in brass */}
          <div
            className="absolute aspect-[800/1490] shadow-[0_0_0_2px_rgba(224,180,84,.9),0_0_0_5px_rgba(26,10,4,.75),0_10px_30px_rgba(0,0,0,.55)]"
            style={{ width: "var(--A)", left: "50%", transform: "translateX(-50%)", top: `calc(${FLOOR} - ${PANEL_H})` }}
          >
            <div className="absolute inset-0 [perspective:1200px]">
              {leaf(true)}
              {leaf(false)}
              {frame}
              {/* text and lock sit above everything */}
              <div className="absolute inset-0 z-[5]">
          {/* names in gold, in the dark-brown band between the Ganesha emblem and the arch */}
          <div className={`absolute inset-x-0 top-[19.2%] text-center transition-opacity duration-500 ${cardOpen ? "opacity-0" : "opacity-100"}`}>
            <p className="whitespace-nowrap font-serif text-[15px] font-bold uppercase tracking-[.22em] text-[#f6e3a1] drop-shadow-[0_1px_3px_rgba(0,0,0,.8)]">
              {wedding.groom} <span className="mx-1 text-[#e8c872]">&amp;</span> {wedding.bride}
            </p>
          </div>

          {/* the whole door is the button: a tap anywhere opens it. The plaque below the handles tells guests so. */}
          <button
            type="button" onClick={start} aria-label="Tap to open the invitation"
            className={`absolute inset-0 ${cardOpen ? "pointer-events-none" : "pointer-events-auto"}`}
          >
            <span
              className="pointer-events-none absolute left-1/2 top-[57.5%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center transition-opacity duration-500"
              style={{ opacity: cardOpen ? 0 : 1 }}
            >
              {/* a finger that keeps tapping */}
              <svg viewBox="0 0 24 24" aria-hidden className="tap-bob mb-1 h-10 w-10 drop-shadow-[0_2px_3px_rgba(0,0,0,.7)]" fill="#fff1c4" stroke="#3d180a" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9.5 3.2a1.7 1.7 0 0 1 3.4 0v6.3h.4a1.8 1.8 0 0 1 2.3 1 1.8 1.8 0 0 1 2.4.9 1.8 1.8 0 0 1 2.2 1.7v3.2c0 3.6-2.5 6.4-6 6.4h-1.6c-2.2 0-3.7-.8-4.9-2.1l-3.3-3.5a1.7 1.7 0 0 1 2.4-2.4l1.8 1.5z" />
              </svg>
              <span className="relative">
                <span className="tap-ring absolute inset-0 rounded-full border-2 border-[#f1d98a]" />
                <span className="tap-ring absolute inset-0 rounded-full border-2 border-[#f1d98a]" style={{ animationDelay: "1.1s" }} />
                <span className="tap-glow relative flex items-center gap-2 rounded-full border-2 border-[#f1d98a] bg-[linear-gradient(180deg,#7a3b1b,#4c2210_55%,#2d1207)] px-4 py-2 shadow-[inset_0_0_0_3px_rgba(38,14,5,.9),inset_0_0_0_4px_rgba(241,217,138,.55)]">
                  <span aria-hidden className="text-[9px] text-[#f1d98a]">&#10022;</span>
                  <span className="whitespace-nowrap font-serif text-[12px] font-bold uppercase tracking-[.24em] text-[#fff3cf] [text-shadow:0_1px_2px_rgba(0,0,0,.8),0_0_10px_rgba(241,217,138,.55)]">Tap to open</span>
                  <span aria-hidden className="text-[9px] text-[#f1d98a]">&#10022;</span>
                </span>
              </span>
            </span>
          </button>
              </div>
            </div>
          </div>

          {/* wall lamps on either side, and a brass lamp with a lotus bowl, jasmine and banana leaves on the floor in front of each */}
          {[0, 1].map((side) => (
            <div key={side}>
              <HangingDiyas flip={side === 1} className="z-[6]" style={{ width: "calc(var(--A) * .2)", [side ? "right" : "left"]: SIDE, transform: "translateX(" + (side ? "50%" : "-50%") + ")", top: 0 }} />
              <DeepaSet
                flip={side === 1}
                seed={side ? 19 : 7}
                className="z-[7]"
                style={{ width: "calc(var(--A) * .47)", [side ? "right" : "left"]: 0, bottom: "1.2cqh" }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
