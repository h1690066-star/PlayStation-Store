"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { STORE_SUBNAV_TABS } from "@/constants/routes";
import {
  PlayStationStoreBagIcon,
  PlayStationStoreWordmark,
} from "@/components/icons/PlayStationSprites";

export function StoreSubNav() {
  const pathname = usePathname();

  const isTabActive = (href: string, id: string) => {
    if ((pathname === "/" || pathname === "/en-us/pages/latest") && id === "latest") return true;
    return pathname === href;
  };

  return (
    <div id="jetstream-tertiary-nav" className="web-toolbar">
      <div className="tertiary-container">
        <div className="tertiary-container-inner">
          <div className="tertiary-logo">
            <Link href="/en-us/pages/latest" aria-label="PlayDay Store Home">
              <PlayStationStoreBagIcon className="tertiary-bag-icon" />
              <PlayStationStoreWordmark className="ps-store-text" />
            </Link>
          </div>

          <nav className="tertiary-carousels" aria-label="PlayDay Store bo‘limlari">
            <ul className="carousel-tertiary-tabs">
              {STORE_SUBNAV_TABS.map((tab) => {
                const active = isTabActive(tab.href, tab.id);
                return (
                  <li key={tab.id} className="tertiary-tab">
                    <Link
                      href={tab.href}
                      className={`tertiary-tab__link ${
                        active ? "tertiary-tab__link--active" : ""
                      }`}
                    >
                      {tab.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}
