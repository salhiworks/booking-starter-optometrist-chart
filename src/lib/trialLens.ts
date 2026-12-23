import { useCallback, useEffect, useRef } from 'react';

/**
 * The trial lens. Inside its rim the whole first screen is drawn a second time, sharp and slightly larger, and
 * pushed back by exactly as much as the lens has moved, so what is seen through it always lies where it belongs.
 *
 *   mouse     it follows the pointer with a little weight, and goes back to the street sign when the pointer
 *             leaves or reaches something that can be pressed (so it never covers a link);
 *   touch     press anywhere and it glides there, or take it by the rim. A swipe still scrolls the page;
 *   keyboard  it is a slider: line by line down the chart, the first stop being the sign.
 *
 * Only transforms are written. Nothing runs while it is at rest. With reduced motion it is placed, never moved.
 */
const POWER = 1.14; // how much larger things are inside it, at most. A small lens shows less, so the sign always fits
const STIFF = 0.075;
const DAMP = 0.7;

/** Where the sign is in the picture (also the pictures' object-position, so it lands on the same fraction of the screen). */
const SIGHT = { wide: { x: 0.818, y: 0.301, width: 0.174, ratio: 16 / 9 }, tall: { x: 0.5, y: 0.722, width: 0.271, ratio: 9 / 16 } };

export function useTrialLens(stops: number) {
  const stage = useRef<HTMLElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const go = useRef<(stop: number) => void>(() => {});

  useEffect(() => {
    const el = { stage: stage.current, lens: lens.current, world: world.current, ring: ring.current };
    if (!el.stage || !el.lens || !el.world || !el.ring) return;
    const { stage: box, lens: glass, world: inside, ring: rim } = el;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const tall = window.matchMedia('(orientation: portrait)');
    let size = { w: 1, h: 1, r: 1, power: 1 };
    let at = { x: 0, y: 0 };
    let speed = { x: 0, y: 0 };
    let to = { x: 0, y: 0 };
    let stop: number | null = 0; // which stop it rests on, or null while it is somewhere else
    let frame = 0;
    let touched = false;
    let held: { id: number; dx: number; dy: number } | null = null;

    const draw = () => {
      const { r, power } = size;
      glass.style.transform = `translate3d(${at.x - r}px, ${at.y - r}px, 0)`;
      inside.style.transform = `translate3d(${r - power * at.x}px, ${r - power * at.y}px, 0) scale(${power})`;
      rim.style.transform = `rotate(${Math.max(-9, Math.min(9, speed.x * 0.35))}deg)`;
    };
    const step = () => {
      speed = { x: (speed.x + (to.x - at.x) * STIFF) * DAMP, y: (speed.y + (to.y - at.y) * STIFF) * DAMP };
      at = { x: at.x + speed.x, y: at.y + speed.y };
      const rest = Math.abs(to.x - at.x) + Math.abs(to.y - at.y) < 0.2 && Math.abs(speed.x) + Math.abs(speed.y) < 0.2;
      if (rest) {
        at = { ...to };
        speed = { x: 0, y: 0 };
      }
      draw();
      frame = rest ? 0 : requestAnimationFrame(step);
    };
    const move = (x: number, y: number) => {
      to = { x: Math.max(0, Math.min(size.w, x)), y: Math.max(0, Math.min(size.h, y)) };
      if (still.matches) {
        at = { ...to };
        draw();
      } else if (!frame) frame = requestAnimationFrame(step);
    };
    const pointOf = (n: number) => {
      const line = n > 0 ? box.querySelectorAll<HTMLElement>(':scope > .chart [data-stop]')[n - 1] : null;
      if (!line) {
        const s = tall.matches ? SIGHT.tall : SIGHT.wide;
        return { x: s.x * size.w, y: s.y * size.h };
      }
      const a = line.getBoundingClientRect();
      const b = box.getBoundingClientRect();
      return { x: a.left - b.left + a.width / 2, y: a.top - b.top + a.height / 2 };
    };
    const rest = (n: number) => {
      stop = n;
      const p = pointOf(n);
      move(p.x, p.y);
    };
    go.current = (n) => {
      touched = true;
      rest(n);
    };

    const measure = () => {
      const w = box.clientWidth;
      const h = box.clientHeight;
      const r = glass.offsetWidth / 2;
      const { width, ratio } = tall.matches ? SIGHT.tall : SIGHT.wide;
      const sign = width * Math.max(w, h * ratio);
      size = { w, h, r, power: Math.max(0.7, Math.min(POWER, (r * 1.76) / sign)) };
      if (stop !== null) {
        const p = pointOf(stop);
        at = { ...p };
        to = { ...p };
      }
      draw();
    };
    const watch = new ResizeObserver(measure);
    watch.observe(box);
    watch.observe(glass); // its size comes from container units, which can settle after the stage has been reported
    measure();

    const place = (e: PointerEvent | MouseEvent) => {
      const b = box.getBoundingClientRect();
      return { x: e.clientX - b.left, y: e.clientY - b.top };
    };
    let seen = '';
    const onMove = (e: PointerEvent) => {
      // A page that scrolls under a still mouse also reports a "move": that is not the visitor's.
      const here = `${e.clientX},${e.clientY}`;
      if (here === seen) return;
      seen = here;
      if (e.pointerType === 'touch') {
        if (!held || held.id !== e.pointerId) return;
        const p = place(e);
        move(p.x - held.dx, p.y - held.dy);
        return;
      }
      touched = true;
      if ((e.target as Element).closest('a, button')) {
        if (stop !== 0) rest(0);
        return;
      }
      stop = null;
      const p = place(e);
      move(p.x, p.y);
    };
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType !== 'touch' && stop !== 0) rest(0);
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'touch' || !(e.target as Element).closest('.lens__grab')) return;
      touched = true;
      stop = null;
      const p = place(e);
      held = { id: e.pointerId, dx: p.x - at.x, dy: p.y - at.y };
    };
    const onUp = () => {
      held = null;
    };
    // A press anywhere on the street (touch): the lens glides there. A click, so a swipe never counts.
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element).closest('a, button, .lens__grab')) return;
      touched = true;
      stop = null;
      const p = place(e);
      move(p.x, p.y);
    };
    box.addEventListener('pointermove', onMove);
    box.addEventListener('pointerleave', onLeave);
    box.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    box.addEventListener('click', onClick);

    // Untouched, it reads one line of the chart by itself, once, to show that it can move.
    const timers = still.matches
      ? []
      : [
          window.setTimeout(() => {
            if (!touched && window.scrollY < 40) rest(3);
          }, 4200),
          window.setTimeout(() => {
            if (!touched) rest(0);
          }, 6000),
        ];
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      if (frame) cancelAnimationFrame(frame);
      watch.disconnect();
      box.removeEventListener('pointermove', onMove);
      box.removeEventListener('pointerleave', onLeave);
      box.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      box.removeEventListener('click', onClick);
    };
  }, [stops]);

  const toStop = useCallback((n: number) => go.current(n), []);
  return { stage, lens, world, ring, range, toStop };
}
