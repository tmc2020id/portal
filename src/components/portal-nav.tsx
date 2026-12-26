"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { localizeHref, stripLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import styles from "./portal-nav.module.css";

type NavProps = {
  locale: Locale;
  nav: Dictionary["nav"];
};

function BrandMark({ alt }: { alt: string }) {
  return (
    <Image
      src="/logo-transparent.png"
      alt={alt}
      className={styles.brandMark}
      width={1024}
      height={601}
      priority
    />
  );
}

export function PortalNav({ locale, nav }: NavProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const otherLocale: Locale = locale === "ar" ? "en" : "ar";
  const switchHref = localizeHref(otherLocale, stripLocale(pathname));

  return (
    <header className={styles.header}>
      <div className={styles.headerBar}>
        <Link
          className={styles.brand}
          href={localizeHref(locale, "/")}
          aria-label={nav.homeLabel}
        >
          <BrandMark alt={nav.logoAlt} />
        </Link>

        <nav className={styles.desktopNav} aria-label={nav.primaryLabel}>
          {nav.primary.map((item) => {
            const href = localizeHref(locale, item.href);
            const active = pathname === href;

            return (
              <Link
                key={item.href}
                className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
                href={href}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            className={`${styles.navLink} ${styles.toolLink}`}
            href={nav.tool.href}
            target="_blank"
            rel="noopener"
            aria-label={nav.tool.ariaLabel}
          >
            {nav.tool.label}
            <span className={styles.toolBadge}>{nav.tool.badge}</span>
          </a>
        </nav>

        <div className={styles.utilityActions}>
          <a
            className={styles.localeSwitch}
            href={switchHref}
            hrefLang={otherLocale}
            lang={otherLocale}
            aria-label={nav.switchAriaLabel}
            data-track="language_switch"
            data-track-from-lang={locale}
            data-track-to-lang={otherLocale}
          >
            {nav.switchLabel}
          </a>

          <button
            className={styles.menuButton}
            type="button"
            aria-expanded={menuOpen}
            aria-label={nav.toggleLabel}
            onClick={() => setMenuOpen((current) => !current)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <nav
        className={`${styles.mobilePanel} ${menuOpen ? styles.mobilePanelOpen : ""}`}
        aria-label={nav.mobileLabel}
      >
        {nav.primary.map((item) => {
          const href = localizeHref(locale, item.href);
          const active = pathname === href;

          return (
            <Link
              key={item.href}
              className={`${styles.mobileLink} ${active ? styles.mobileLinkActive : ""}`}
              href={href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          );
        })}
        <a
          className={`${styles.mobileLink} ${styles.toolLink}`}
          href={nav.tool.href}
          target="_blank"
          rel="noopener"
          aria-label={nav.tool.ariaLabel}
          onClick={() => setMenuOpen(false)}
        >
          {nav.tool.label}
          <span className={styles.toolBadge}>{nav.tool.badge}</span>
        </a>
      </nav>
    </header>
  );
}

export function PortalFooter({ locale, nav }: NavProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerPrimary}>
        {nav.primary.map((item) => (
          <Link key={item.href} href={localizeHref(locale, item.href)}>
            {item.label}
          </Link>
        ))}
        <a href={nav.tool.href} target="_blank" rel="noopener" aria-label={nav.tool.ariaLabel}>
          {nav.tool.label}
        </a>
      </div>
      <div className={styles.footerSecondary}>
        {nav.footer.map((item) => (
          <Link key={item.href} href={localizeHref(locale, item.href)}>
            {item.label}
          </Link>
        ))}
      </div>
    </footer>
  );
}
