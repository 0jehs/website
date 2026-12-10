"use client";

import createGlobe, { type Arc, type COBEOptions } from "cobe";
import { useEffect, useRef } from "react";

type LatLng = [number, number];

const CITIES: Record<string, LatLng> = {
  lagos: [6.5244, 3.3792],
  london: [51.5072, -0.1276],
  newYork: [40.7128, -74.006],
  sanFrancisco: [37.7749, -122.4194],
  toronto: [43.6532, -79.3832],
  dubai: [25.2048, 55.2708],
  johannesburg: [-26.2041, 28.0473],
  nairobi: [-1.2921, 36.8219],
  singapore: [1.3521, 103.8198],
  saoPaulo: [-23.5558, -46.6396],
  berlin: [52.52, 13.405],
  tokyo: [35.6762, 139.6503],
};

const ROUTES: [keyof typeof CITIES, keyof typeof CITIES][] = [
  ["lagos", "london"],
  ["lagos", "newYork"],
  ["london", "sanFrancisco"],
  ["lagos", "dubai"],
  ["toronto", "london"],
  ["lagos", "johannesburg"],
  ["dubai", "singapore"],
  ["nairobi", "berlin"],
  ["saoPaulo", "lagos"],
  ["singapore", "tokyo"],
  ["newYork", "saoPaulo"],
];

// Brand colours, 0–1.
const RELAY: [number, number, number] = [1, 0.353, 0.122];

// Per-theme globe look. Light: white sphere, dark dots. Dark: charcoal sphere, light dots.
const THEMES = {
  light: {
    dark: 0,
    diffuse: 1.6,
    mapBrightness: 2.5,
    baseColor: [1, 1, 1],
    glowColor: [0.93, 0.93, 0.925],
    opacity: 0.75,
  },
  dark: {
    dark: 1,
    diffuse: 1.2,
    mapBrightness: 5,
    baseColor: [0.32, 0.32, 0.34],
    glowColor: [0.09, 0.09, 0.1],
    opacity: 0.85,
  },
} satisfies Record<string, Partial<COBEOptions>>;

// One arc pulse = a lit segment that runs from `from` to `to`.
const PULSE_LENGTH = 0.35; // fraction of the arc lit at once
const PULSE_SECONDS = 2.6; // time for one pulse to travel
const CYCLE_SECONDS = 5.5; // pulse + rest before it fires again

function arcProgress(t: number, phase: number): [number, number] {
  const local = (((t + phase) % CYCLE_SECONDS) + CYCLE_SECONDS) % CYCLE_SECONDS;
  const head = Math.min(local / PULSE_SECONDS, 1 + PULSE_LENGTH);
  const end = Math.min(head, 1);
  const start = Math.min(Math.max(head - PULSE_LENGTH, 0), 1);
  return [start, end];
}

export function Globe({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const theme = () => (darkQuery.matches ? THEMES.dark : THEMES.light);

    let width = canvas.offsetWidth;
    // cobe's phi for a given longitude is π − (lng − 90°). Start on West Africa.
    let phi = Math.PI - ((5 * Math.PI) / 180 - Math.PI / 2);
    let velocity = 0;
    let dragX: number | null = null;
    let raf = 0;
    const start = performance.now();
    const phases = ROUTES.map((_, i) => (i * CYCLE_SECONDS) / ROUTES.length);

    const arcs = (t: number): Arc[] =>
      ROUTES.map(([a, b], i) => ({
        from: CITIES[a],
        to: CITIES[b],
        progress: reduceMotion ? 1 : arcProgress(t, phases[i]),
      }));

    const globe = createGlobe(canvas, {
      devicePixelRatio: dpr,
      width: width * dpr,
      height: width * dpr,
      phi,
      theta: 0.25,
      mapSamples: 28000,
      mapBaseBrightness: 0,
      markerColor: RELAY,
      arcColor: RELAY,
      arcWidth: 0.6,
      arcHeight: 0.28,
      markerElevation: 0,
      markers: Object.values(CITIES).map((location) => ({
        location,
        size: 0.025,
      })),
      arcs: arcs(0),
      ...theme(),
    });

    // Follow system theme changes live.
    const onTheme = () => globe.update(theme());
    darkQuery.addEventListener("change", onTheme);

    const onResize = () => {
      width = canvas.offsetWidth;
      globe.update({ width: width * dpr, height: width * dpr });
    };
    window.addEventListener("resize", onResize);

    const onDown = (e: PointerEvent) => {
      dragX = e.clientX;
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => {
      if (dragX === null) return;
      const dx = e.clientX - dragX;
      dragX = e.clientX;
      velocity = dx / 200;
      phi += velocity;
    };
    const onUp = () => {
      dragX = null;
      canvas.style.cursor = "";
    };
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);

    const frame = (now: number) => {
      const t = (now - start) / 1000;
      if (dragX === null) {
        // Ease back to the idle spin after a flick.
        velocity *= 0.95;
        phi += (reduceMotion ? 0 : 0.0025) + velocity;
      }
      globe.update({ phi, arcs: arcs(t) });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    // Fade in once the first frame is drawn.
    requestAnimationFrame(() => (canvas.style.opacity = "1"));

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      darkQuery.removeEventListener("change", onTheme);
      globe.destroy();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`aspect-square cursor-grab touch-pan-y opacity-0 transition-opacity duration-1000 ease-out ${className}`}
    />
  );
}
