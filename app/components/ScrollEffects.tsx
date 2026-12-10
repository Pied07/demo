"use client";

import { useEffect } from "react";

const revealTargets = [
  ".hero-copy > *", ".hero-art", ".story > *", ".section-heading", ".product-card",
  ".page-hero > *", ".story-photo", ".story-detail > *", ".story-values > *",
  ".catalog-heading", ".catalog-card", ".catalog-note > *", ".contact-info > *",
  ".contact-form-wrap", ".home-cta > *", ".footer-main > *", ".footer-bottom",
  ".admin-content > .page-title", ".admin-content > .stat-grid > *", ".dashboard-grid > *",
  ".recent-panel", ".data-panel", ".settings-panel", ".add-form", ".admin-content tbody tr",
].join(",");

export function ScrollEffects() {
  useEffect(() => {
    const targets = new Set<Element>();
    let frame = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const updateHeader = () => {
      document.querySelectorAll<HTMLElement>(".site-nav").forEach((header) => {
        header.classList.toggle("is-scrolled", window.scrollY > 32);
      });
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });

    const reveal = (element: Element) => {
      if (element.classList.contains("scroll-reveal")) return;
      const htmlElement = element as HTMLElement;
      const order = Array.from(element.parentElement?.children ?? []).indexOf(element);
      htmlElement.style.setProperty("--reveal-delay", `${Math.min(Math.max(order, 0), 4) * 75}ms`);
      element.classList.add("scroll-reveal");
      if (element.matches("h1, h2, h3, p, .eyebrow, a, button")) element.classList.add("scroll-reveal-text");
      else if (element.matches(".hero-art, .story-photo")) element.classList.add("scroll-reveal-image");
      else element.classList.add("scroll-reveal-card");
      if (reduced) element.classList.add("is-visible");
      else targets.add(element);
    };

    const scan = (root: ParentNode) => root.querySelectorAll(revealTargets).forEach(reveal);
    scan(document);
    const observer = reduced ? null : new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer?.unobserve(entry.target);
        targets.delete(entry.target);
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -7% 0px" });

    if (observer) targets.forEach((element) => observer.observe(element));

    // Observe route changes and dynamically rendered dashboard rows as they appear.
    const mutations = new MutationObserver((records) => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        for (const record of records) {
          record.addedNodes.forEach((node) => {
            if (!(node instanceof Element)) return;
            if (node.matches(revealTargets)) reveal(node);
            scan(node);
          });
        }
        targets.forEach((element) => observer?.observe(element));
      });
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer?.disconnect();
      mutations.disconnect();
      window.removeEventListener("scroll", updateHeader);
      if (frame) cancelAnimationFrame(frame);
      targets.forEach((element) => {
        const htmlElement = element as HTMLElement;
        element.classList.remove("scroll-reveal", "scroll-reveal-text", "scroll-reveal-image", "scroll-reveal-card", "is-visible");
        htmlElement.style.removeProperty("--reveal-delay");
      });
    };
  }, []);

  return null;
}
