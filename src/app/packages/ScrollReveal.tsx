'use client';

import { useEffect } from 'react';

/** What fades up into view as you scroll. Cards in the same row follow each other in turn. */
const TARGETS = [
  '.pk-cat-head',
  '.pk-card',
  '.pk-compare',
  '.pk-sec > h2',
  '.pk-incl li',
  '.pk-process li',
  '.pk-pair',
  '.pk-quote',
  '.pk-case',
  '.pk-bundle-part',
  '.pk-mini-card',
  '.pk-faq h2',
  '.pk-faq details',
  '.pk-pkg-intro',
  '.pk-buybox',
  '.pk-custom',
].join(',');

const STEP_MS = 80;
const MAX_STEPS = 6;

/**
 * Scroll animations for the packages pages. Elements are only hidden once this
 * has run, so without JavaScript (or with reduced motion) everything just shows.
 * Also highlights the category menu link for the section on screen.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    const els = Array.from(document.querySelectorAll<HTMLElement>(TARGETS));
    const fold = window.innerHeight;
    for (const el of els) {
      // Stagger among siblings that also animate, e.g. three cards in a row
      const siblings = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.matches(TARGETS)) : [el];
      const i = Math.min(siblings.indexOf(el), MAX_STEPS);
      el.style.setProperty('--pk-delay', `${Math.max(i, 0) * STEP_MS}ms`);
      el.classList.add('pk-reveal');
      // Already on screen at load: show straight away, still staggered
      if (el.getBoundingClientRect().top < fold * 0.92) requestAnimationFrame(() => el.classList.add('is-in'));
    }

    const reveal = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add('is-in');
          reveal.unobserve(e.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    els.filter((el) => !el.classList.contains('is-in')).forEach((el) => reveal.observe(el));

    // Category menu: mark the link for the section in view
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.pk-nav a[href^="#"]'));
    const sections = links
      .map((a) => document.getElementById(a.hash.slice(1)))
      .filter((s): s is HTMLElement => s !== null);
    const spy = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          for (const a of links) a.classList.toggle('is-active', a.hash === `#${e.target.id}`);
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => spy.observe(s));

    return () => {
      reveal.disconnect();
      spy.disconnect();
      els.forEach((el) => el.classList.remove('pk-reveal', 'is-in'));
    };
  }, []);

  return null;
}
