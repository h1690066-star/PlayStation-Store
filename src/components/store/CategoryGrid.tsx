"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { CategoryTile } from "@/types/store";

export function CategoryGrid({ tiles }: { tiles: CategoryTile[] }) {
  const [expandedMobile, setExpandedMobile] = useState(false);

  return (
    <section className="ps-seemore" data-qa="ems-sdk-collection">
      <h2 className="ps-seemore__heading">See more</h2>

      <ul className="ps-seemore__list">
        {tiles.map((tile, idx) => {
          const hiddenUntilExpanded = idx >= 6 && !expandedMobile;
          return (
            <li
              key={tile.id}
              className={`ps-seemore__item ${
                hiddenUntilExpanded ? "ps-seemore__item--collapsible" : ""
              }`}
            >
              <Link href={tile.href} className="ps-seemore__link" aria-label={tile.title}>
                <span className="ps-seemore__frame">
                  <img
                    src={tile.image}
                    alt={tile.title}
                    className="ps-seemore__img"
                    loading="lazy"
                  />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="ps-seemore__show-more-wrap">
        <button
          type="button"
          onClick={() => setExpandedMobile((prev) => !prev)}
          className="ps-seemore__show-more-btn"
        >
          {expandedMobile ? "Show Less" : "Show More"}
        </button>
      </div>
    </section>
  );
}
