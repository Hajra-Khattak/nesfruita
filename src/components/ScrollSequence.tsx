"use client";

import { useEffect, useRef } from "react";
import { Playfair_Display, Poppins } from "next/font/google";

const titleFont = Playfair_Display({
  subsets: ["latin"],
  weight: ["700", "800"],
});

const subFont = Poppins({
  subsets: ["latin"],
  weight: ["500"],
  style: ["italic"],
});
const TOTAL_FRAMES = 238;
const FRAME_PREFIX = "/frames/ezgif-frame-";
const FRAME_EXT = ".jpg";

function frameUrl(index: number): string {
  return `${FRAME_PREFIX}${String(index + 1).padStart(3, "0")}${FRAME_EXT}`;
}

export default function ScrollSequence() {
  const stageRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    const viewport = viewportRef.current;
    if (!canvas || !stage || !viewport) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const frames: Array<HTMLImageElement | undefined> = new Array(TOTAL_FRAMES);
    const loadedFlags: boolean[] = new Array(TOTAL_FRAMES).fill(false);

    let targetProgress = 0;
    let smoothProgress = 0;
    let lastRenderedIndex = -1;
    let rafId = 0;
    let cancelled = false;

    const drawCoverImage = (img: HTMLImageElement) => {
      const vw = viewport.clientWidth || window.innerWidth;
      const vh = viewport.clientHeight || window.innerHeight;
      const iw = img.naturalWidth || 1280;
      const ih = img.naturalHeight || 720;

      const scale = Math.max(vw / iw, vh / ih);
      const drawW = iw * scale;
      const drawH = ih * scale;
      const offsetX = (vw - drawW) * 0.5;
      const offsetY = (vh - drawH) * 0.5;

      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    };

    const findNearestLoadedFrame = (targetIndex: number): number => {
      if (loadedFlags[targetIndex]) return targetIndex;
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        if (targetIndex - offset >= 0 && loadedFlags[targetIndex - offset]) {
          return targetIndex - offset;
        }
        if (
          targetIndex + offset < TOTAL_FRAMES &&
          loadedFlags[targetIndex + offset]
        ) {
          return targetIndex + offset;
        }
      }
      return -1;
    };

    const drawFrameAtProgress = (progress: number) => {
      const clamped = Math.max(0, Math.min(1, progress));
      const exactIndex = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(clamped * (TOTAL_FRAMES - 1)))
      );

      const drawIndex = findNearestLoadedFrame(exactIndex);
      if (drawIndex !== -1 && drawIndex !== lastRenderedIndex) {
        const img = frames[drawIndex];
        if (img) {
          drawCoverImage(img);
          lastRenderedIndex = drawIndex;
        }
      }
    };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = viewport.clientWidth || window.innerWidth;
      const height = viewport.clientHeight || window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastRenderedIndex = -1;
      drawFrameAtProgress(smoothProgress);
    };

    const getScrollProgress = (): number => {
      const rect = stage.getBoundingClientRect();
      const scrollable = stage.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return 0;
      return Math.max(0, Math.min(1, -rect.top / scrollable));
    };

    const preloadFrames = () => {
      const queue: number[] = [];
      for (let i = 0; i < TOTAL_FRAMES; i += 4) queue.push(i);
      for (let i = 0; i < TOTAL_FRAMES; i++) {
        if (i % 4 !== 0) queue.push(i);
      }

      let cursor = 0;
      const CONCURRENCY = 8;

      const loadNext = () => {
        if (cancelled || cursor >= queue.length) return;
        const index = queue[cursor++];
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          if (cancelled) return;
          frames[index] = img;
          loadedFlags[index] = true;
          if (index === 0 || lastRenderedIndex === -1) {
            lastRenderedIndex = -1;
            drawFrameAtProgress(smoothProgress);
          }
          loadNext();
        };
        img.onerror = () => {
          if (!cancelled) loadNext();
        };
        img.src = frameUrl(index);
      };

      for (let c = 0; c < CONCURRENCY; c++) {
        loadNext();
      }
    };

    const updateOverlayFade = (progress: number) => {
      const overlay = overlayRef.current;
      if (!overlay) return;
      const holdUntil = 0.14;
      const fadeEnd = 0.32;
      let opacity = 1;
      if (progress > holdUntil) {
        opacity = Math.max(
          0,
          Math.min(1, 1 - (progress - holdUntil) / (fadeEnd - holdUntil))
        );
      }
      const translateY = -32 * (1 - opacity);
      overlay.style.opacity = opacity.toFixed(3);
      overlay.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`;
    };

    const tick = () => {
      targetProgress = getScrollProgress();
      const diff = targetProgress - smoothProgress;
      if (Math.abs(diff) > 0.0002) {
        smoothProgress += diff * 0.16;
      } else {
        smoothProgress = targetProgress;
      }
      drawFrameAtProgress(smoothProgress);
      updateOverlayFade(smoothProgress);
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("resize", resizeCanvas, { passive: true });
    resizeCanvas();
    preloadFrames();
    rafId = window.requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      window.removeEventListener("resize", resizeCanvas);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  // return (
  //   <section
  //     id="top"
  //     ref={stageRef}
  //     aria-label="Fruita Vitals Orange Gold Scroll Animation"
  //     className="relative w-full h-[500vh] bg-[#dd872c]"
  //   >
  //     <div className="sticky top-0 w-full h-screen overflow-hidden">
  //       <canvas ref={canvasRef} className="block w-full h-full" />
  //       <div
  //         ref={overlayRef}
  //         className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-margin text-center will-change-[opacity,transform]"
  //       >
  //         <div className="rounded-3xl bg-[#fff8f5]/40 backdrop-blur-xl border border-[#fff8f5]/60 px-8 py-7 sm:px-14 sm:py-10 shadow-[0_20px_50px_rgba(158,62,0,0.18)]">
  //           <h1 className="font-display-lg font-bold text-[3rem] sm:text-[4.5rem] lg:text-[5.75rem] leading-[1.02] tracking-[0.04em] bg-gradient-to-r from-[#7b2f00] via-[#9e3e00] to-[#c64f00] bg-clip-text text-transparent">
  //             FRUITA VITALS
  //           </h1>
  //           <div className="w-20 h-[1.5px] bg-[#9e3e00]/45 mx-auto my-space-sm rounded-full" />
  //           <p className="font-headline-md italic font-semibold text-[1.2rem] sm:text-[1.55rem] lg:text-[1.85rem] tracking-[0.04em] text-[#7b2f00]">
  //             Nesfruita Taste of Pakistan
  //           </p>
  //         </div>
  //       </div>
  //     </div>
  //   </section>
  // );
  return (
    <section
      id="top"
      ref={stageRef}
      aria-label="Fruita Vitals Orange Gold Scroll Animation"
      className="relative w-full h-[500vh] bg-[#dd872c]"
    >
      <div
        ref={viewportRef}
        className="sticky top-0 w-full h-screen overflow-hidden"
      >
        <canvas ref={canvasRef} className="block w-full h-full" />
        <div
          ref={overlayRef}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-margin text-center will-change-[opacity,transform]"
        >
          <h1
            style={{ fontFamily: titleFont.style.fontFamily }}
            className="font-bold text-[3rem] sm:text-[4.5rem] lg:text-[5.75rem] leading-[1.02] tracking-[0.04em] text-[#7b2f00] drop-shadow-[0_4px_16px_rgba(123,47,0,0.25)]"
          >
            FRUITA VITALS
          </h1>
          <div className="w-20 h-[1.5px] bg-[#7b2f00]/50 mx-auto my-space-sm rounded-full" />
          <p
            style={{ fontFamily: subFont.style.fontFamily }}
            className="italic font-medium text-[1.2rem] sm:text-[1.55rem] lg:text-[1.85rem] tracking-[0.04em] text-[#7b2f00]"
          >
            Nesfruita Taste of Pakistan
          </p>
        </div>
      </div>
    </section>
  );
}
