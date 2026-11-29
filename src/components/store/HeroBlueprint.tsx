import React from "react";
import Link from "next/link";
import type { HeroBannerData } from "@/types/store";

export function HeroBlueprint({
  data,
  priority = false,
}: {
  data: HeroBannerData;
  priority?: boolean;
}) {
  if (data.fullBleedBanner) {
    return (
      <section className="pd-hero-section animate-fade-up" aria-label={data.heading}>
        <div className="pd-container pt-4 md:pt-6">
          <Link href="#consoles" className="pd-hero-banner-card group" aria-label={data.heading}>
            <img
              src={data.backgroundImage}
              alt={data.heading}
              className="pd-hero-banner-card__img"
              loading={priority ? "eager" : "lazy"}
              decoding="sync"
            />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="pd-hero-section">
      <div className="pd-container pt-4 md:pt-6">
        <div className="pd-hero-banner-card">
          <img
            src={data.backgroundImage}
            alt={data.heading}
            className="pd-hero-banner-card__img"
            loading={priority ? "eager" : "lazy"}
            decoding="sync"
          />
        </div>
      </div>
    </section>
  );
}
