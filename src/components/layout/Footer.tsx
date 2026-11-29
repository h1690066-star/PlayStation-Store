import React from "react";
import Link from "next/link";
import { FOOTER_COLUMNS, PLAYDAY_CONTACT } from "@/data/store-data";
import {
  GlobeIcon,
  PlayStationFamilyMark,
} from "@/components/icons/PlayStationSprites";

export function Footer() {
  return (
    <footer className="ps-footer" data-qa="mfe-footer">
      <div className="ps-footer__section">
        <div className="ps-footer__top" data-qa="mfe-footer#country">
          <span className="ps-footer__logo-wrap" data-qa="mfe-footer#logo">
            <PlayStationFamilyMark className="ps-footer__family-logo" />
          </span>

          <div className="ps-footer__region">
            <GlobeIcon className="ps-footer__globe-icon" />
            <span>PlayDay • Toshkent shahri • Yetkazib berish bepul</span>
          </div>
        </div>

        <div className="ps-footer__columns">
          {FOOTER_COLUMNS.map((col, colIndex) => (
            <div key={colIndex} className="ps-footer__col">
              <ul className="ps-footer__list">
                {col.map((link) => {
                  const isInternal = link.href.startsWith("/");
                  return (
                    <li key={link.label} className="ps-footer__list-item">
                      {isInternal ? (
                        <Link href={link.href} className="ps-footer__link">
                          {link.label}
                        </Link>
                      ) : link.href.startsWith("tel:") ? (
                        <a href={link.href} className="ps-footer__link font-semibold">
                          {link.label}
                        </a>
                      ) : (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ps-footer__link"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="ps-footer__bottom" data-qa="mfe-footer#copyright">
        <div className="ps-footer__copyright-row">
          <span className="ps-footer__copyright-link">
            © 2026 {PLAYDAY_CONTACT.brand} — PlayStation 3 / 4 / 5 ijarasi va o‘yinlar
          </span>
        </div>

        <div className="ps-footer__esrb-wrap" data-qa="mfe-footer#contentRating">
          <img
            src="/images/brand/esrb-privacy.svg"
            alt="PlayDay Verified"
            width={39}
            height={53}
            className="w-[39px] h-[53px]"
          />
        </div>
      </div>
    </footer>
  );
}
