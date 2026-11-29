"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { StoreProduct } from "@/types/store";
import { ChevronRightIcon } from "@/components/icons/PlayStationSprites";
import { ProductCard } from "./ProductCard";

// Exact CSS `ease` cubic-bezier(0.25, 0.1, 0.25, 1) matching the reference carousel
function sampleCubicBezierY(t: number, x1 = 0.25, y1 = 0.1, x2 = 0.25, y2 = 1): number {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;

  let u = t;
  for (let i = 0; i < 6; i++) {
    const x = ((ax * u + bx) * u + cx) * u - t;
    const dx = (3 * ax * u + 2 * bx) * u + cx;
    if (Math.abs(x) < 1e-6 || Math.abs(dx) < 1e-6) break;
    u = Math.max(0, Math.min(1, u - x / dx));
  }
  return ((ay * u + by) * u + cy) * u;
}

function easeCss(t: number): number {
  return sampleCubicBezierY(t);
}

export function GameCarousel({
  title,
  products,
  viewAllHref,
  showPlatforms = false,
  className = "",
}: {
  title: string;
  products: StoreProduct[];
  viewAllHref?: string;
  showPlatforms?: boolean;
  className?: string;
}) {
  const scrollerRef = useRef<HTMLUListElement>(null);
  const animFrameRef = useRef<number | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    const el = scrollerRef.current;
    if (!el) return;
    const onResize = () => updateScrollButtons();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      if (animFrameRef.current !== null) cancelAnimationFrame(animFrameRef.current);
    };
  }, [updateScrollButtons]);

  const scrollByPage = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;

    if (animFrameRef.current !== null) {
      cancelAnimationFrame(animFrameRef.current);
    }

    const stepPx = window.innerWidth >= 1366 ? 864 : Math.max(400, el.clientWidth * 0.75);
    const startLeft = el.scrollLeft;
    const maxLeft = el.scrollWidth - el.clientWidth;
    const targetLeft = Math.max(0, Math.min(maxLeft, startLeft + direction * stepPx));
    const delta = targetLeft - startLeft;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || Math.abs(delta) < 1) {
      el.scrollLeft = targetLeft;
      updateScrollButtons();
      return;
    }

    const duration = 420;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      el.scrollLeft = startLeft + delta * easeCss(progress);
      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(tick);
      } else {
        animFrameRef.current = null;
        updateScrollButtons();
      }
    };

    animFrameRef.current = requestAnimationFrame(tick);
  };

  return (
    <section className={`ps-strand ${className}`} data-qa="ems-sdk-strand">
      <header className="ps-strand__header" data-qa="ems-sdk-strand#header">
        <h2 className="ps-strand__title" data-qa="ems-sdk-strand#header#title">
          {title}
        </h2>
        {viewAllHref && (
          <Link
            href={viewAllHref}
            className="ps-strand__view-all"
            data-qa="ems-sdk-strand#viewMore#tabletAndAbove"
          >
            View All
          </Link>
        )}
      </header>

      <div className="ps-strand__viewport">
        {canScrollLeft && (
          <button
            type="button"
            aria-label="Scroll Left"
            onClick={() => scrollByPage(-1)}
            className="ps-strand__arrow ps-strand__arrow--prev"
            data-qa="ems-sdk-strand#strand#previous"
          >
            <ChevronRightIcon className="ps-strand__arrow-icon rotate-180" />
          </button>
        )}

        <ul
          ref={scrollerRef}
          onScroll={updateScrollButtons}
          className="psw-strand-scroller"
        >
          {products.map((product) => (
            <li key={product.id} className="ps-strand__item">
              <ProductCard product={product} showPlatforms={showPlatforms} />
            </li>
          ))}

          {viewAllHref && (
            <li className="ps-strand__item ps-strand__item--view-all">
              <Link href={viewAllHref} className="ps-view-all-card">
                <span>View All</span>
              </Link>
            </li>
          )}
        </ul>

        {canScrollRight && (
          <button
            type="button"
            aria-label="Scroll Right"
            onClick={() => scrollByPage(1)}
            className="ps-strand__arrow ps-strand__arrow--next"
            data-qa="ems-sdk-strand#strand#next"
          >
            <ChevronRightIcon className="ps-strand__arrow-icon" />
          </button>
        )}
      </div>
    </section>
  );
}
