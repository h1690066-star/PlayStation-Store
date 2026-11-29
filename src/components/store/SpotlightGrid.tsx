import React from "react";
import Link from "next/link";
import type { SpotlightTile } from "@/types/store";

export function SpotlightGrid({ tiles }: { tiles: SpotlightTile[] }) {
  return (
    <section className="ps-spotlight" data-qa="ems-sdk-collection" aria-label="Featured releases">
      <ul className="ps-spotlight__list">
        {tiles.map((tile) => (
          <li key={tile.id} className="ps-spotlight__item">
            <Link href={tile.href} className="ps-spotlight__link" aria-label={tile.title}>
              <span className="ps-spotlight__frame">
                <img
                  src={tile.image}
                  alt={tile.title}
                  className="ps-spotlight__img"
                  loading="eager"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
