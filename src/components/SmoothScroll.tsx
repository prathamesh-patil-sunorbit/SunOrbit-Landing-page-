"use client";

import { ReactNode, useEffect } from "react";
import Lenis from "lenis";

/**
 * SmoothScroll — Lenis-powered smooth scrolling. Also intercepts every
 * anchor click that targets an in-page hash (#about, #services, ...) and
 * smoothly scrolls to it via Lenis instead of letting the browser jump.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    const id = requestAnimationFrame(raf);

    // Hijack hash-anchor clicks → smooth scroll via Lenis
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest(
        "a[href^='#']"
      ) as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || href === "#") return;
      const el = document.querySelector(href) as HTMLElement | null;
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, {
        offset: -64, // leave room under the fixed navbar
        duration: 1.4,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
      // update URL hash without jumping
      history.replaceState(null, "", href);
    };
    document.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(id);
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
