"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";

type WindowWithLenis = Window & {
  __lenis?: Lenis;
};

const DESKTOP_POINTER_QUERY = "(pointer: fine) and (min-width: 1024px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export default function LenisWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const desktopMql = window.matchMedia(DESKTOP_POINTER_QUERY);
    const reducedMotionMql = window.matchMedia(REDUCED_MOTION_QUERY);
    let disposed = false;
    let syncToken = 0;

    const destroyLenis = () => {
      const instance = lenisRef.current;
      if (instance) {
        instance.destroy();
        lenisRef.current = null;
      }
      const win = window as WindowWithLenis;
      if ("__lenis" in win) {
        delete win.__lenis;
      }
    };

    const syncLenis = async () => {
      const token = ++syncToken;
      const shouldEnable = desktopMql.matches && !reducedMotionMql.matches;

      if (!shouldEnable) {
        destroyLenis();
        return;
      }

      if (lenisRef.current) {
        return;
      }

      try {
        const { default: LenisCtor } = await import("lenis");
        if (
          disposed ||
          token !== syncToken ||
          !desktopMql.matches ||
          reducedMotionMql.matches ||
          lenisRef.current
        ) {
          return;
        }

        const lenis = new LenisCtor({
          allowNestedScroll: true,
          stopInertiaOnNavigate: true,
          autoRaf: true,
        });

        lenisRef.current = lenis;
        (window as WindowWithLenis).__lenis = lenis;
      } catch (err) {
        if (process.env.NODE_ENV !== "production") {
          console.warn("[LenisWrapper] Failed to load Lenis:", err);
        }
      }
    };

    void syncLenis();

    const handleMediaChange = () => {
      void syncLenis();
    };

    if (typeof desktopMql.addEventListener === "function") {
      desktopMql.addEventListener("change", handleMediaChange);
      reducedMotionMql.addEventListener("change", handleMediaChange);
    } else {
      desktopMql.addListener(handleMediaChange);
      reducedMotionMql.addListener(handleMediaChange);
    }

    return () => {
      disposed = true;
      syncToken += 1;
      if (typeof desktopMql.removeEventListener === "function") {
        desktopMql.removeEventListener("change", handleMediaChange);
        reducedMotionMql.removeEventListener("change", handleMediaChange);
      } else {
        desktopMql.removeListener(handleMediaChange);
        reducedMotionMql.removeListener(handleMediaChange);
      }
      destroyLenis();
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    const rafId = window.requestAnimationFrame(() => {
      lenisRef.current?.resize();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  return <>{children}</>;
}
