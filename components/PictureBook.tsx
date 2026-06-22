"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BookPage } from "@/components/BookPage";
import { cover, pages } from "@/lib/bookPages";
import { playPageTurn } from "@/lib/playPageTurn";
import { useImagePreloader } from "@/lib/useImagePreloader";
import { useReaderChrome } from "@/lib/useReaderChrome";

type Direction = 1 | -1;

export function PictureBook() {
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<Direction>(1);
  const [muted, setMuted] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [brightness, setBrightness] = useState(100);
  const audioRef = useRef<AudioContext | null>(null);
  const windRef = useRef<GainNode | null>(null);
  const pianoTimerRef = useRef<number | null>(null);

  const { chromeVisible, revealChrome, toggleChrome } = useReaderChrome(started);

  const currentPage = pages[index];
  const imageSrcs = useMemo<string[]>(() => {
    if (!started) return [cover.image, pages[0]?.image].filter(Boolean);
    return [currentPage.image, pages[index + 1]?.image].filter(Boolean);
  }, [currentPage.image, index, started]);
  const ready = useImagePreloader(imageSrcs);
  const pageNumber = started ? index + 2 : 1;
  const pageTotal = pages.length + 1;
  const progress = (pageNumber / pageTotal) * 100;
  const dimOpacity = ((100 - brightness) / 100) * 0.55;

  const goNext = useCallback(() => {
    if (!started) {
      setDirection(1);
      setStarted(true);
      playPageTurn(muted);
      return;
    }
    if (index >= pages.length - 1) return;
    setDirection(1);
    setIndex((value) => Math.min(value + 1, pages.length - 1));
    playPageTurn(muted);
    revealChrome();
  }, [index, muted, revealChrome, started]);

  const goPrev = useCallback(() => {
    if (!started) return;
    setDirection(-1);
    if (index === 0) {
      setStarted(false);
    } else {
      setIndex((value) => Math.max(value - 1, 0));
    }
    playPageTurn(muted);
    revealChrome();
  }, [index, muted, revealChrome, started]);

  const resetToCover = useCallback(() => {
    setStarted(false);
    setIndex(0);
    setSettingsOpen(false);
    revealChrome();
  }, [revealChrome]);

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
      if (event.key === "Escape") {
        setSettingsOpen(false);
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

  const chromeClass = chromeVisible || !started ? "reader-chrome-visible" : "reader-chrome-hidden";

  return (
    <main className={`reader-root relative flex min-h-dvh items-center justify-center overflow-hidden bg-[#0d0d0d] px-0 py-0 text-white ${chromeClass}`}>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,#1f1f1f_0%,#0a0a0a_72%)]" />
      <div className="reader-dim pointer-events-none absolute inset-0 z-[5] bg-black transition-opacity duration-500" style={{ opacity: dimOpacity }} />

      <header className="reader-top pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between px-[max(12px,env(safe-area-inset-left))] pb-3 pt-[max(10px,env(safe-area-inset-top))]">
        <button
          aria-label="表紙へ戻る"
          onClick={resetToCover}
          className="reader-chrome-item pointer-events-auto grid h-10 w-10 place-items-center rounded-full bg-black/35 text-2xl leading-none text-white/90 backdrop-blur-sm transition hover:bg-black/55"
        >
          ×
        </button>
        <div className="reader-chrome-item pointer-events-none text-sm tracking-[0.12em] text-white/88">
          {started ? (
            <span>
              {pageNumber} <span className="text-white/45">/</span> {pageTotal}
            </span>
          ) : (
            <span className="text-white/62">表紙</span>
          )}
        </div>
        <button
          type="button"
          aria-label="表示設定"
          aria-expanded={settingsOpen}
          onClick={() => {
            setSettingsOpen((value) => !value);
            revealChrome();
          }}
          className="reader-chrome-item pointer-events-auto grid h-10 w-10 place-items-center rounded-full bg-black/35 text-lg text-white/90 backdrop-blur-sm transition hover:bg-black/55"
        >
          ⚙
        </button>
      </header>

      <AnimatePresence>
        {settingsOpen && (
          <motion.aside
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="reader-settings absolute right-[max(12px,env(safe-area-inset-right))] top-[calc(max(10px,env(safe-area-inset-top))+52px)] z-40 w-[min(88vw,280px)] rounded-2xl border border-white/10 bg-[#1c1c1cee] p-4 shadow-[0_18px_48px_rgba(0,0,0,0.55)] backdrop-blur-md"
          >
            <p className="mb-3 text-xs tracking-[0.14em] text-white/55">表示設定</p>
            <label className="mb-4 block text-sm text-white/82">
              <span className="mb-2 flex items-center justify-between">
                <span>明るさ</span>
                <span className="text-white/45">{brightness}%</span>
              </span>
              <input
                type="range"
                min={55}
                max={100}
                value={brightness}
                onChange={(event) => setBrightness(Number(event.target.value))}
                className="reader-range w-full"
              />
            </label>
            <button
              type="button"
              onClick={() => setMuted((value) => !value)}
              className="flex w-full items-center justify-between rounded-xl bg-white/6 px-3 py-2.5 text-sm text-white/88 transition hover:bg-white/10"
            >
              <span>BGM</span>
              <span className="text-white/50">{muted ? "オフ" : "オン"}</span>
            </button>
            <p className="mt-3 text-[11px] leading-relaxed text-white/38">
              画面左右タップでページ送り。中央タップでメニュー表示。
            </p>
          </motion.aside>
        )}
      </AnimatePresence>

      <section
        className={[
          "book-perspective relative z-10",
          started
            ? "aspect-[5/4] w-[min(100vw,calc((100dvh-88px)*1.25),1320px)]"
            : "aspect-[5/8] w-[min(92vw,calc((100dvh-120px)*0.625),560px)]"
        ].join(" ")}
      >
        <AnimatePresence mode="wait" custom={direction}>
          {!started ? (
            <motion.div
              key="cover"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: ready ? 1 : 0.35, scale: 1 }}
              exit={{ opacity: 0, rotateY: -18, x: -80 }}
              transition={{ duration: 0.65, ease: [0.2, 0.7, 0.2, 1] }}
              className="relative mx-auto h-full w-full"
            >
              <button
                type="button"
                aria-label="本を開く"
                onClick={goNext}
                className="relative block h-full w-full overflow-hidden bg-[#f5ecd8] text-left shadow-[0_24px_56px_rgba(0,0,0,0.62)] outline-none"
              >
                <Image src={cover.image} alt={cover.alt} fill priority sizes="520px" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#fff7df26] via-transparent to-[#3f2c181f]" />
                <div className="absolute inset-x-0 top-[12%] text-center text-[#31291f] drop-shadow-[0_1px_10px_rgba(255,250,230,0.9)]">
                  <h1 className="text-[clamp(2.4rem,7vw,4.9rem)] font-normal tracking-[0.18em]">みずたまりの</h1>
                  <p className="mt-2 text-[clamp(2.8rem,8vw,5.6rem)] tracking-[0.2em]">ひかり</p>
                </div>
              </button>
              <motion.button
                type="button"
                onClick={goNext}
                whileTap={{ scale: 0.97 }}
                className="absolute bottom-[11%] left-1/2 z-20 -translate-x-1/2 rounded-full bg-white px-10 py-3.5 text-[15px] font-medium tracking-[0.16em] text-[#1a1a1a] shadow-[0_10px_28px_rgba(0,0,0,0.28)] transition hover:bg-[#f7f7f7]"
              >
                読みはじめる
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key={currentPage.id}
              custom={direction}
              initial={{
                opacity: 0.45,
                rotateY: direction === 1 ? -14 : 14,
                x: direction === 1 ? 72 : -72,
                scale: 0.985
              }}
              animate={{ opacity: 1, rotateY: 0, x: 0, scale: 1 }}
              exit={{
                opacity: 0.35,
                rotateY: direction === 1 ? 10 : -10,
                x: direction === 1 ? -56 : 56,
                scale: 0.99
              }}
              transition={{ duration: 0.58, ease: [0.22, 0.72, 0.18, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.08}
              onDragEnd={(_, info) => {
                if (info.offset.x < -48 || info.velocity.x < -420) goNext();
                if (info.offset.x > 48 || info.velocity.x > 420) goPrev();
              }}
              className="page-shell relative h-full w-full origin-center overflow-hidden bg-[#f6edda] shadow-[0_24px_56px_rgba(0,0,0,0.62)] outline-none"
              style={{ transformStyle: "preserve-3d" }}
            >
              <BookPage page={currentPage} isOpen />
            </motion.div>
          )}
        </AnimatePresence>

        {started && (
          <div className="absolute inset-0 z-20 flex">
            <button
              type="button"
              aria-label="前のページ"
              onClick={goPrev}
              className="h-full w-[30%] cursor-w-resize bg-transparent"
            />
            <button
              type="button"
              aria-label="メニューを表示"
              onClick={toggleChrome}
              className="h-full flex-1 bg-transparent"
            />
            <button
              type="button"
              aria-label="次のページ"
              onClick={goNext}
              disabled={index === pages.length - 1}
              className="h-full w-[30%] cursor-e-resize bg-transparent disabled:cursor-default"
            />
          </div>
        )}
      </section>

      <button
        type="button"
        aria-label="前のページ"
        onClick={goPrev}
        disabled={!started}
        className="reader-side-nav reader-side-prev absolute left-[max(4px,env(safe-area-inset-left))] top-1/2 z-20 grid h-16 w-12 -translate-y-1/2 place-items-center text-5xl font-light leading-none text-white/72 transition hover:text-white disabled:pointer-events-none"
      >
        ‹
      </button>
      <button
        type="button"
        aria-label="次のページ"
        onClick={goNext}
        disabled={started && index === pages.length - 1}
        className="reader-side-nav reader-side-next absolute right-[max(4px,env(safe-area-inset-right))] top-1/2 z-20 grid h-16 w-12 -translate-y-1/2 place-items-center text-5xl font-light leading-none text-white/72 transition hover:text-white disabled:pointer-events-none"
      >
        ›
      </button>

      <footer className="reader-bottom pointer-events-none absolute inset-x-0 bottom-0 z-30 px-[max(16px,env(safe-area-inset-left))] pb-[max(10px,env(safe-area-inset-bottom))] pt-4">
        <div className="reader-chrome-item mx-auto max-w-[520px]">
          <div className="h-[3px] overflow-hidden rounded-full bg-white/14">
            <motion.div
              className="h-full rounded-full bg-white/78"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
            />
          </div>
          {started && (
            <p className="mt-2 text-center text-[11px] tracking-[0.1em] text-white/42">
              {Math.round(progress)}% 読了
            </p>
          )}
        </div>
      </footer>
    </main>
  );
}
