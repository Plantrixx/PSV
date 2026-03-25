"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// useLayoutEffect on client, useEffect on server (avoids SSR warning)
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Custom hook that properly manages GSAP animations with React 19 + Next.js.
 *
 * The key problem: GSAP's ScrollTrigger (especially with pin:true) modifies the DOM
 * by wrapping elements in pin-spacer divs. React expects to control the DOM,
 * so when React tries to unmount elements during navigation, it can't find them
 * where it expects → "removeChild: The object can not be found here" error.
 *
 * Solution: useLayoutEffect cleanup runs SYNCHRONOUSLY before React touches the DOM,
 * giving GSAP a chance to restore the DOM to its original state first.
 */
export function useGsapContext(
  callback: () => void,
  scope: React.RefObject<HTMLElement | null>,
  deps: React.DependencyList = []
) {
  const ctxRef = useRef<gsap.Context | null>(null);

  // Setup animations
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(callback, scope);
    ctxRef.current = ctx;

    return () => {
      // Fallback cleanup (runs async, after layout effects)
      if (ctxRef.current) {
        ctxRef.current.revert();
        ctxRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  // Synchronous cleanup BEFORE React mutates the DOM
  useIsomorphicLayoutEffect(() => {
    return () => {
      if (ctxRef.current) {
        ctxRef.current.revert();
        ctxRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
