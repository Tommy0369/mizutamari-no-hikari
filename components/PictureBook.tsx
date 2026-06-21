"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BookPage } from "@/components/BookPage";
import { cover, pages } from "@/lib/bookPages";
import { useImagePreloader } from "@/lib/useImagePreloader";

type Direction = 1 | -1;

export function PictureBook() {
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<Direction>(1);
  const [muted, setMuted] = useState(true);
  const audioRef = useRef<AudioContext | null>(null);
  const windRef = useRef<GainNode | null>(null);
  const pianoTimerRef = useRef<number | null>(null);

  const currentPage = pages[index];
  const imageSrcs = useMemo<string[]>(() => {
    if (!started) return [cover.image, pages[0]?.image].filter(Boolean);
    return [currentPage.image, pages[index + 1]?.image].filter(Boolean);
  }, [currentPage.image, index, started]);
  const ready = useImagePreloader(imageSrcs);
  const pageNumber = started ? index + 2 : 1;
  const pageTotal = pages.length + 1;

  const goNext = useCallback(() => {
    if (!started) {
      setDirection(1);
      setStarted(true);
      return;
    }
    setDirection(1);
    setIndex((value) => Math.min(value + 1, pages.length - 1));
  }, [started]);

  const goPrev = useCallback(() => {
    if (!started) return;
    if (index === 0) {
      setStarted(false);
      return;
    }
    setDirection(-1);
    setIndex((value) => Math.max(value - 1, 0));
  }, [index, started]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === " " || event.key === "Enter") {
        event.preventDefault();
        goNext();
      }
      if (event.key === "ArrowLeft" || event.key === "Backspace") {
        event.preventDefault();
        goPrev();
      }
      if (event.key.toLowerCase() === "m") {
        setMuted((value) => !value);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev]);

  useEffect(() => {
    if (muted) {
      if (windRef.current) windRef.current.gain.setTargetAtTime(0, audioRef.current?.currentTime ?? 0, 0.08);
      if (pianoTimerRef.current) window.clearInterval(pianoTimerRef.current);
      pianoTimerRef.current = null;
      return;
    }

    const AudioCtx = window.AudioContext || (window as typeof window & { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = audioRef.current ?? new AudioCtx();
    audioRef.current = ctx;
    void ctx.resume();

    const windOsc = ctx.createOscillator();
    const windGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    windOsc.type = "sine";
    windOsc.frequency.value = 94;
    filter.type = "lowpass";
    filter.frequency.value = 380;
    windGain.gain.value = 0.012;
    windOsc.connect(filter);
    filter.connect(windGain);
    windGain.connect(ctx.destination);
    windOsc.start();
    windRef.current = windGain;

    const playTone = () => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const notes = [261.63, 329.63, 392, 523.25];
      osc.type = "sine";
      osc.frequency.value = notes[Math.floor(Math.random() * notes.length)];
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.025, ctx.currentTime + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.8);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 3);
    };

    playTone();
    pianoTimerRef.current = window.setInterval(playTone, 9000);

    return () => {
      windOsc.stop();
      windOsc.disconnect();
      windGain.disconnect();
      if (pianoTimerRef.current) window.clearInterval(pianoTimerRef.current);
      pianoTimerRef.current = null;
    };
  }, [muted]);

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-[#1a1a1a] px-3 py-[52px] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[#1a1a1a]" />

      <button
        aria-label="表紙へ戻る"
        onClick={() => {
          setStarted(false);
          setIndex(0);
        }}
        className="absolute left-4 top-3 z-30 grid h-9 w-9 place-items-center text-3xl leading-none text-white/86 transition hover:text-white"
      >
        ×
      </button>

      <div className="absolute left-1/2 top-4 z-30 -translate-x-1/2 text-sm tracking-[0.08em] text-white/82">
        {pageNumber} / {pageTotal}
      </div>

      <section
        className={[
          "book-perspective relative z-10",
          started
            ? "aspect-[5/4] w-[min(94vw,calc((100dvh-104px)*1.25),1320px)]"
            : "aspect-[5/8] w-[min(86vw,calc((100dvh-104px)*0.625),560px)]"
        ].join(" ")}
      >
        <AnimatePresence mode="wait" custom={direction}>
          {!started ? (
            <motion.button
              key="cover"
              type="button"
              aria-label="本を開く"
              onClick={goNext}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: ready ? 1 : 0.35, scale: 1 }}
              exit={{ opacity: 0, x: -70 }}
              transition={{ duration: 0.72, ease: [0.2, 0.7, 0.2, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -42 || info.velocity.x < -350) goNext();
              }}
              className="relative mx-auto block h-full w-full overflow-hidden bg-[#f5ecd8] text-left shadow-[0_18px_42px_rgba(0,0,0,0.55)] outline-none"
            >
              <Image src={cover.image} alt={cover.alt} fill priority sizes="520px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-b from-[#fff7df26] via-transparent to-[#3f2c181f]" />
              <div className="absolute inset-x-0 top-[12%] text-center text-[#31291f] drop-shadow-[0_1px_10px_rgba(255,250,230,0.9)]">
                <h1 className="text-[clamp(2.4rem,7vw,4.9rem)] font-normal tracking-[0.18em]">みずたまりの</h1>
                <p className="mt-2 text-[clamp(2.8rem,8vw,5.6rem)] tracking-[0.2em]">ひかり</p>
              </div>
            </motion.button>
          ) : (
            <motion.div
              key={currentPage.id}
              custom={direction}
              initial={{
                opacity: 0,
                x: direction === 1 ? 84 : -84
              }}
              animate={{ opacity: 1, x: 0 }}
              exit={{
                opacity: 0,
                x: direction === 1 ? -84 : 84
              }}
              transition={{ duration: 0.72, ease: [0.2, 0.7, 0.2, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -48 || info.velocity.x < -420) goNext();
                if (info.offset.x > 48 || info.velocity.x > 420) goPrev();
              }}
              className="page-shell relative h-full w-full origin-center overflow-hidden bg-[#f6edda] shadow-[0_18px_42px_rgba(0,0,0,0.55)] outline-none"
            >
              <BookPage page={currentPage} isOpen />
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <button
        type="button"
        aria-label="前のページ"
        onClick={goPrev}
        disabled={!started}
        className="absolute left-4 top-1/2 z-20 grid h-14 w-10 -translate-y-1/2 place-items-center text-5xl font-light leading-none text-white/76 transition hover:text-white disabled:cursor-default disabled:opacity-20 max-sm:left-0"
      >
        ‹
      </button>
      <button
        type="button"
        aria-label="次のページ"
        onClick={goNext}
        disabled={started && index === pages.length - 1}
        className="absolute right-4 top-1/2 z-20 grid h-14 w-10 -translate-y-1/2 place-items-center text-5xl font-light leading-none text-white/76 transition hover:text-white disabled:cursor-default disabled:opacity-20 max-sm:right-0"
      >
        ›
      </button>
    </main>
  );
}
