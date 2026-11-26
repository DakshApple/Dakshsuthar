"use client";

import { useEffect, useRef, useState } from "react";

/** Animated number that counts up from 0 to `n` when scrolled into view. */
export function Counter({ n }: { n: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        let cur = 0;
        const step = Math.max(1, Math.ceil(n / 40));
        timer = setInterval(() => {
          cur = Math.min(n, cur + step);
          setV(cur);
          if (cur >= n) clearInterval(timer);
        }, 30);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) clearInterval(timer);
    };
  }, [n]);

  return (
    <div className="proof__n" ref={ref}>
      {v}
    </div>
  );
}

