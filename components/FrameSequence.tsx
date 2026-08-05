"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";

export type FrameSequenceHandle = {
  draw: (progress: number) => void;
};

type Props = {
  frameCount: number;
  path: (i: number) => string;
  className?: string;
};

function drawContain(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  w: number,
  h: number
) {
  if (!img.naturalWidth) return;
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = w / h;
  let dw: number, dh: number;
  if (imgRatio > canvasRatio) {
    dw = w;
    dh = w / imgRatio;
  } else {
    dh = h;
    dw = h * imgRatio;
  }
  ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
}

/**
 * Preloads `frameCount` images and lets a parent (Hero.tsx) scrub through
 * them via the exposed `draw(progress)` handle — progress is 0..1, tied to
 * scroll. Adjacent frames are crossfaded so 20-30 stills read as motion
 * instead of a flip-book.
 */
const FrameSequence = forwardRef<FrameSequenceHandle, Props>(function FrameSequence(
  { frameCount, path, className = "" },
  ref
) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let loadedCount = 0;
    const imgs: HTMLImageElement[] = [];

    for (let i = 1; i <= frameCount; i++) {
      const img = new window.Image();
      img.onload = () => {
        loadedCount += 1;
        if (loadedCount === frameCount && !cancelled) setReady(true);
      };
      img.src = path(i);
      imgs.push(img);
    }
    imagesRef.current = imgs;

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frameCount]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  useImperativeHandle(ref, () => ({
    draw(progress: number) {
      const canvas = canvasRef.current;
      const imgs = imagesRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx || imgs.length === 0) return;

      const clamped = Math.min(1, Math.max(0, progress));
      const floatIndex = clamped * (frameCount - 1);
      const lower = Math.floor(floatIndex);
      const upper = Math.min(frameCount - 1, lower + 1);
      const frac = floatIndex - lower;

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const imgLower = imgs[lower];
      if (imgLower?.complete) {
        ctx.globalAlpha = 1;
        drawContain(ctx, imgLower, w, h);
      }
      const imgUpper = imgs[upper];
      if (imgUpper?.complete && frac > 0.01) {
        ctx.globalAlpha = frac;
        drawContain(ctx, imgUpper, w, h);
        ctx.globalAlpha = 1;
      }
    },
  }));

  useEffect(() => {
    if (ready && ref && typeof ref !== "function") {
      ref.current?.draw(0);
    }
  }, [ready, ref]);

  return <canvas ref={canvasRef} className={className} />;
});

export default FrameSequence;
