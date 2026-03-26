"use client";

import { useEffect, useRef, useState } from "react";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    
    // Dynamic import Lenis only on client side
    const initLenis = async () => {
      const Lenis = (await import("lenis")).default;
      
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        touchMultiplier: 2,
      });

      function raf(time: number) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }

      requestAnimationFrame(raf);

      return () => {
        lenis.destroy();
      };
    };

    const cleanup = initLenis();
    
    return () => {
      cleanup.then((fn) => fn && fn());
    };
  }, []);

  // Return children directly during SSR to avoid hydration issues
  if (!isClient) {
    return <>{children}</>;
  }

  return <>{children}</>;
}
