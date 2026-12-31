"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import poseData from "@/data/portraitOriginalPoses.json";

interface PoseEntry {
  id: number;
  file: string;
  x: number;
  y: number;
}

const POSES = poseData.poses as PoseEntry[];
const WIDTH = poseData.width; // native 752
const HEIGHT = poseData.height; // native 480
const FALLBACK_VIDEO = "/videos/sparshi-vidfinal.mp4";
const FALLBACK_POSTER = "/videos/sparshi-vidfinal-original-poster.jpg";

// Small center deadzone so tiny tremors don't jitter when resting near center
const DEADZONE = 0.06;
// Exponential damping factor for natural, lifelike head turns
const DAMPING = 7.5;
// Smooth transition duration (ms) when jumping across non-adjacent gaze sectors
const CROSSFADE_MS = 105;

type Mode = "cursor" | "touch" | "reduced";

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

function findNearestPoseIndex(nx: number, ny: number): number {
  let bestIdx = 0;
  let bestDist = Infinity;
  for (let i = 0; i < POSES.length; i++) {
    const dx = POSES[i].x - nx;
    const dy = POSES[i].y - ny;
    const d = dx * dx + dy * dy;
    if (d < bestDist) {
      bestDist = d;
      bestIdx = i;
    }
  }
  return bestIdx;
}

function getCompassLabel(nx: number, ny: number): string {
  const ax = Math.abs(nx);
  const ay = Math.abs(ny);
  if (ax < DEADZONE && ay < DEADZONE) return "CENTER";
  const v = ny < -0.28 ? "UP" : ny > 0.28 ? "DOWN" : "";
  const h = nx < -0.28 ? "LEFT" : nx > 0.28 ? "RIGHT" : "";
  if (v && h) return `${v}-${h}`;
  return v || h || "CENTER";
}

/**
 * Unmodified full-resolution (752x480) cursor-responsive portrait built directly
 * from the original `vidfinal.mp4` frames — zero background removal, zero color
 * alteration, zero CSS rotation/mirroring.
 *
 * Blended seamlessly into the `#212626` background using only a gentle CSS outer
 * edge feather (`portrait-seamless-mask`) so there are no visible rectangular borders.
 */
export function InteractivePortrait() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [mode, setMode] = useState<Mode>("cursor");
  const [canvasReady, setCanvasReady] = useState(false);
  const [gazeLabel, setGazeLabel] = useState("CENTER");

  const imgsRef = useRef<(HTMLImageElement | null)[]>(
    new Array(POSES.length).fill(null)
  );
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const activeIdxRef = useRef(0);
  const prevIdxRef = useRef(0);
  const transitionStartRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef(0);

  // Sync backing canvas resolution to native frame × devicePixelRatio for Retina crispness
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(WIDTH * dpr);
    canvas.height = Math.round(HEIGHT * dpr);
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
    }
  }, [mode]);

  const drawCanvas = useCallback((now: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return false;
    const ctx = canvas.getContext("2d");
    if (!ctx) return false;

    const pool = imgsRef.current;
    const targetImg = pool[activeIdxRef.current];
    if (!targetImg) return false;

    const jumpDist = Math.abs(activeIdxRef.current - prevIdxRef.current);
    const shouldFade =
      jumpDist > 2 && prevIdxRef.current !== activeIdxRef.current;
    const elapsed = now - transitionStartRef.current;
    const prevImg = pool[prevIdxRef.current];

    if (shouldFade && prevImg && elapsed < CROSSFADE_MS) {
      const t = clamp(elapsed / CROSSFADE_MS, 0, 1);
      const eased = 1 - Math.pow(1 - t, 2);
      ctx.globalAlpha = 1;
      ctx.drawImage(prevImg, 0, 0, WIDTH, HEIGHT);
      ctx.globalAlpha = eased;
      ctx.drawImage(targetImg, 0, 0, WIDTH, HEIGHT);
      ctx.globalAlpha = 1;
      return true;
    }

    ctx.globalAlpha = 1;
    ctx.drawImage(targetImg, 0, 0, WIDTH, HEIGHT);
    prevIdxRef.current = activeIdxRef.current;
    return false;
  }, []);

  const findNearestLoaded = useCallback((idealIdx: number): number => {
    const pool = imgsRef.current;
    if (pool[idealIdx]) return idealIdx;

    const ideal = POSES[idealIdx];
    let best = -1;
    let bestDist = Infinity;
    for (let i = 0; i < POSES.length; i++) {
      if (!pool[i]) continue;
      const dx = POSES[i].x - ideal.x;
      const dy = POSES[i].y - ideal.y;
      const d = dx * dx + dy * dy;
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    }
    return best;
  }, []);

  const ensureLoop = useCallback(() => {
    if (rafRef.current !== null) return;
    lastTimeRef.current = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = now;

      const factor = 1 - Math.exp(-dt * DAMPING);
      const dx = targetRef.current.x - currentRef.current.x;
      const dy = targetRef.current.y - currentRef.current.y;

      currentRef.current.x += dx * factor;
      currentRef.current.y += dy * factor;

      let sx = currentRef.current.x;
      let sy = currentRef.current.y;
      if (Math.hypot(sx, sy) < DEADZONE) {
        sx = 0;
        sy = 0;
      }

      const idealIdx = findNearestPoseIndex(sx, sy);
      const chosenIdx = findNearestLoaded(idealIdx);

      if (chosenIdx !== -1 && chosenIdx !== activeIdxRef.current) {
        prevIdxRef.current = activeIdxRef.current;
        activeIdxRef.current = chosenIdx;
        transitionStartRef.current = now;
      }

      const stillFading = drawCanvas(now);
      const label = getCompassLabel(sx, sy);
      setGazeLabel((prev) => (prev === label ? prev : label));

      const stillMoving = Math.abs(dx) > 0.002 || Math.abs(dy) > 0.002;
      if (stillMoving || stillFading) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        currentRef.current.x = targetRef.current.x;
        currentRef.current.y = targetRef.current.y;
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [drawCanvas, findNearestLoaded]);

  useEffect(() => {
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarseMq = window.matchMedia("(hover: none), (pointer: coarse)");

    const update = () => {
      if (reducedMq.matches) setMode("reduced");
      else if (coarseMq.matches) setMode("touch");
      else setMode("cursor");
    };
    update();

    reducedMq.addEventListener("change", update);
    coarseMq.addEventListener("change", update);
    return () => {
      reducedMq.removeEventListener("change", update);
      coarseMq.removeEventListener("change", update);
    };
  }, []);

  // Priority preload: neutral -> 8 compass anchors -> stride-3 keyframes -> remaining
  useEffect(() => {
    if (mode !== "cursor") return;
    let cancelled = false;

    const compassTargets: [number, number][] = [
      [0, 0],
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
      [-0.75, -0.75],
      [0.75, -0.75],
      [-0.7, 0.7],
      [0.7, 0.7],
    ];

    const priority: number[] = [];
    for (const [cx, cy] of compassTargets) {
      const idx = findNearestPoseIndex(cx, cy);
      if (!priority.includes(idx)) priority.push(idx);
    }
    for (let i = 0; i < POSES.length; i += 3) {
      if (!priority.includes(i)) priority.push(i);
    }
    for (let i = 0; i < POSES.length; i++) {
      if (!priority.includes(i)) priority.push(i);
    }

    priority.forEach((idx) => {
      const img = new Image();
      img.decoding = "async";
      img.src = POSES[idx].file;
      img.onload = () => {
        if (cancelled) return;
        imgsRef.current[idx] = img;
        if (idx === 0) {
          activeIdxRef.current = 0;
          prevIdxRef.current = 0;
          setCanvasReady(true);
          drawCanvas(performance.now());
        } else {
          ensureLoop();
        }
      };
    });

    return () => {
      cancelled = true;
    };
  }, [mode, drawCanvas, ensureLoop]);

  useEffect(() => {
    if (mode !== "cursor") return;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;

      const el = stageRef.current;
      let originX = window.innerWidth / 2;
      let originY = window.innerHeight * 0.42;

      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < window.innerHeight) {
          originX = rect.left + rect.width * 0.5;
          originY = rect.top + rect.height * 0.36;
        }
      }

      const spanRight = Math.max(window.innerWidth - originX, 200) * 0.85;
      const spanLeft = Math.max(originX, 200) * 0.85;
      const spanDown = Math.max(window.innerHeight - originY, 200) * 0.82;
      const spanUp = Math.max(originY, 180) * 0.82;

      const nx =
        e.clientX >= originX
          ? (e.clientX - originX) / spanRight
          : (e.clientX - originX) / spanLeft;
      const ny =
        e.clientY >= originY
          ? (e.clientY - originY) / spanDown
          : (e.clientY - originY) / spanUp;

      targetRef.current = {
        x: clamp(nx, -1, 1),
        y: clamp(ny, -1, 1),
      };
      ensureLoop();
    };

    const onMouseLeave = () => {
      targetRef.current = { x: 0, y: 0 };
      ensureLoop();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [mode, ensureLoop]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (mode !== "cursor") return;
    const step = 0.55;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      targetRef.current = { x: clamp(targetRef.current.x + step, -1, 1), y: 0 };
      ensureLoop();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      targetRef.current = { x: clamp(targetRef.current.x - step, -1, 1), y: 0 };
      ensureLoop();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      targetRef.current = { x: 0, y: clamp(targetRef.current.y - step, -1, 1) };
      ensureLoop();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      targetRef.current = { x: 0, y: clamp(targetRef.current.y + step, -1, 1) };
      ensureLoop();
    } else if (e.key === "Escape" || e.key === "Home") {
      e.preventDefault();
      targetRef.current = { x: 0, y: 0 };
      ensureLoop();
    }
  };

  return (
    <div
      ref={stageRef}
      tabIndex={mode === "cursor" ? 0 : undefined}
      onKeyDown={handleKeyDown}
      role="region"
      aria-label="Interactive portrait of Sparshi Nirwan following cursor movement in all directions using original video frames. Use arrow keys or Escape when focused."
      className="relative mx-auto flex w-full max-w-[752px] flex-col items-center justify-end focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-accent"
    >
      <span className="sr-only" aria-live="polite">
        Portrait gaze: {gazeLabel}
      </span>

      {/* Exact native 752:480 aspect ratio — crisp on Retina displays, zero rectangular boundary */}
      <div
        className="portrait-seamless-mask relative w-full overflow-hidden border-b border-hairline lg:border-b-0"
        style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}
      >
        {/* Original untouched neutral frame underneath for instant zero-flash load */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={FALLBACK_POSTER}
          alt="Sparshi Nirwan looking forward in her studio portrait"
          draggable={false}
          className="block h-full w-full select-none object-contain object-bottom pointer-events-none"
        />

        {/* Desktop Retina-aware real-frame cursor canvas */}
        {mode === "cursor" && (
          <canvas
            ref={canvasRef}
            width={WIDTH}
            height={HEIGHT}
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full object-contain object-bottom pointer-events-none transition-opacity duration-200 ${
              canvasReady ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {/* Touch device fallback: untouched original looping video */}
        {mode === "touch" && (
          <video
            ref={videoRef}
            src={FALLBACK_VIDEO}
            poster={FALLBACK_POSTER}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label="Sparshi Nirwan studio portrait video"
            className="absolute inset-0 h-full w-full object-contain object-bottom"
          />
        )}
      </div>
    </div>
  );
}
