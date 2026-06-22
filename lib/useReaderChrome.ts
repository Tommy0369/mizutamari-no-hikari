"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const HIDE_DELAY_MS = 2800;

export function useReaderChrome(active: boolean) {
  const [visible, setVisible] = useState(true);
  const timerRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const scheduleHide = useCallback(() => {
    clearTimer();
    if (!active) return;
    timerRef.current = window.setTimeout(() => setVisible(false), HIDE_DELAY_MS);
  }, [active, clearTimer]);

  const reveal = useCallback(() => {
    setVisible(true);
    scheduleHide();
  }, [scheduleHide]);

  const toggle = useCallback(() => {
    setVisible((value) => {
      const next = !value;
      if (next) scheduleHide();
      else clearTimer();
      return next;
    });
  }, [clearTimer, scheduleHide]);

  useEffect(() => {
    if (!active) {
      clearTimer();
      setVisible(true);
      return;
    }
    scheduleHide();
    return clearTimer;
  }, [active, clearTimer, scheduleHide]);

  return { chromeVisible: visible, revealChrome: reveal, toggleChrome: toggle };
}
