"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import styles from "./SiteHeader.module.css";

const exploreLinks = [
  { href: "/#platform", label: "The Platform" },
  { href: "/#ecosystem", label: "Who It Connects" },
  { href: "/#services", label: "Services" },
] as const;

function scrollToTopImmediately() {
  // Global CSS uses html { scroll-behavior: smooth } for in-page anchors.
  // Override that only for this user action, without changing other animations.
  const html = document.documentElement;
  const body = document.body;
  const previousHtml = html.style.scrollBehavior;
  const previousBody = body.style.scrollBehavior;
  html.style.scrollBehavior = "auto";
  body.style.scrollBehavior = "auto";
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  // Restore existing styles after the instant jump is painted.
  window.requestAnimationFrame(() => {
    html.style.scrollBehavior = previousHtml;
    body.style.scrollBehavior = previousBody;
  });
}

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const exploreRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const closeFromOutside = (event: MouseEvent) => {
      if (!exploreRef.current?.contains(event.target as Node)) setExploreOpen(false);
    };
    const closeFromKeyboard = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExploreOpen(false);
    };
    document.addEventListener("mousedown", closeFromOutside);
    document.addEventListener("keydown", closeFromKeyboard);
    return () => {
      document.removeEventListener("mousedown", closeFromOutside);
      document.removeEventListener("keydown", closeFromKeyboard);
    };
  }, []);

  const closeNavigation = () => {
    setMenuOpen(false);
    setExploreOpen(false);
  };

  return (
    <header className="site-header">
      <div className="header-inner page-shell">
        {/* Client-side links keep the shared SIM frame alive between pages. */}
        <Link
          href="/"
          className="brand-lockup"
          aria-label="Arcalogix home"
          onClick={(event) => {
            closeNavigation();
            if (pathname === "/") {
              event.preventDefault();
              scrollToTopImmediately();
            }
          }}
        >
          <Image src="/images/arcalogix-logo.webp" alt="Arcalogix" width={149} height={38} priority />
          <span className="brand-separator" aria-hidden="true" />
          <span className="brand-descriptor">SPATIAL INTELLIGENCE PLATFORM</span>
        </Link>
        <nav className={`header-nav ${menuOpen ? "nav-open" : ""}`} aria-label="Primary navigation" id="primary-navigation">
          <div className={styles.explore} ref={exploreRef}>
            <button
              type="button"
              className={styles.exploreToggle}
              aria-expanded={exploreOpen}
              aria-controls="explore-navigation"
              onClick={() => setExploreOpen((value) => !value)}
            >
              Explore <i aria-hidden="true" />
            </button>
            <div id="explore-navigation" className={`${styles.exploreMenu} ${exploreOpen ? styles.exploreMenuOpen : ""}`}>
              <span>EXPLORE ARCALOGIX</span>
              {exploreLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={closeNavigation}>{link.label}<i aria-hidden="true">→</i></Link>
              ))}
            </div>
          </div>
          <Link
            href="/sim-project"
            aria-current={pathname === "/sim-project" ? "page" : undefined}
            onClick={(event) => {
              closeNavigation();
              if (pathname === "/sim-project") {
                event.preventDefault();
                scrollToTopImmediately();
              }
            }}
          >
            SIM Project
          </Link>
          <Link
            href="/axsuite"
            aria-current={pathname === "/axsuite" ? "page" : undefined}
            onClick={(event) => {
              closeNavigation();
              if (pathname === "/axsuite") {
                event.preventDefault();
                scrollToTopImmediately();
              }
            }}
          >
            AxSuite
          </Link>
          <Link
            href="/about"
            aria-current={pathname === "/about" ? "page" : undefined}
            onClick={(event) => {
              closeNavigation();
              // Re-selecting About while already there should jump to top,
              // not perform a smooth in-page animation.
              if (pathname === "/about") {
                event.preventDefault();
                scrollToTopImmediately();
              }
            }}
          >
            About Us
          </Link>
          {/* On phones, Submit comes first, followed by Sign In. */}
          <a className="button button-primary mobile-nav-cta" href="https://arcalogixdashboard.com/general-submit-project" target="_blank" rel="noopener noreferrer" onClick={closeNavigation}>Submit a new project</a>
          <a
            className={`${styles.mobileSignIn} button button-secondary`}
            href="https://arcalogixdashboard.com/login"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeNavigation}
          >
            Sign In
          </a>
        </nav>
        {/* Desktop/tablet: Submit a new project sits immediately LEFT of Sign In. */}
        <div className={styles.headerActions}>
          <a className="button button-primary header-cta" href="https://arcalogixdashboard.com/general-submit-project" target="_blank" rel="noopener noreferrer">Submit a new project</a>
          <a
            className={`button button-secondary ${styles.signInButton}`}
            href="https://arcalogixdashboard.com/login"
            target="_blank"
            rel="noopener noreferrer"
          >
            Sign In
          </a>
        </div>
        <button type="button" className={`menu-toggle ${menuOpen ? "menu-active" : ""}`} aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => { setMenuOpen((value) => !value); setExploreOpen(false); }}>
          <span /><span />
        </button>
      </div>
    </header>
  );
}
