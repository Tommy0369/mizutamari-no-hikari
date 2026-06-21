"use client";

import { useEffect, useState } from "react";

export function useImagePreloader(srcs: string[]) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let loaded = 0;
    setReady(false);

    if (srcs.length === 0) {
      setReady(true);
      return;
    }

    const done = () => {
      loaded += 1;
      if (!cancelled && loaded >= srcs.length) {
        setReady(true);
      }
    };

    const images = srcs.map((src) => {
      const image = new Image();
      image.decoding = "async";
      image.onload = done;
      image.onerror = done;
      image.src = src;
      return image;
    });

    return () => {
      cancelled = true;
      images.forEach((image) => {
        image.onload = null;
        image.onerror = null;
      });
    };
  }, [srcs]);

  return ready;
}
