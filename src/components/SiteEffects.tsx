"use client";

import { useEffect } from "react";

/** One scroll reveal, the header shadow and the on-page scrollspy. Runs after hydration only. */
export function SiteEffects() {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.fx = "ready";
    const reveal = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let io: IntersectionObserver | undefined;
    if (reduced || !("IntersectionObserver" in window)) reveal.forEach(el => el.classList.add("is-in"));
    else {
      io = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add("is-in"); io?.unobserve(entry.target); }
      }), { rootMargin: "0px 0px -8% 0px" });
      reveal.forEach(el => io?.observe(el));
    }

    const header = document.querySelector(".top");
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => { frame = 0; header?.classList.toggle("scrolled", scrollY > 8); });
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.side nav a[href^="#"]'));
    const targets = new Map(links.flatMap(a => {
      const el = document.getElementById(a.hash.slice(1));
      return el ? [[el, a] as const] : [];
    }));
    const spy = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(a => a.removeAttribute("aria-current"));
      targets.get(entry.target as HTMLElement)?.setAttribute("aria-current", "location");
    }), { rootMargin: "-30% 0px -60% 0px" });
    targets.forEach((_, el) => spy.observe(el));

    return () => { io?.disconnect(); spy.disconnect(); removeEventListener("scroll", onScroll); };
  }, []);
  return null;
}
