"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import NavDropdown from "./NavDropdown";
import MobileDrawer from "./MobileDrawer";

const skillsLinks = [
  { name: "Full-Stack Web Apps", href: "/#services" },
  { name: "WordPress Development", href: "/#services" },
  { name: "Automation & AI", href: "/#services" },
  { name: "Software Testing & QA", href: "/#services" },
];

/**
 * Site Navigation Header with desktop dropdowns and responsive mobile drawer.
 */
export default function Header({ className = "" }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFolder, setActiveFolder] = useState(null);
  const menuButtonRef = useRef(null);

  const toggleMenu = () => {
    if (mobileMenuOpen) {
      setMobileMenuOpen(false);
      setActiveFolder(null);
    } else {
      setMobileMenuOpen(true);
    }
  };

  const closeMenu = () => {
    setMobileMenuOpen(false);
    setActiveFolder(null);
  };

  const handleNavClick = (sectionId) => (e) => {
    e.preventDefault();
    closeMenu();
    if (typeof window !== "undefined") {
      if (window.__scrollToSection) {
        window.__scrollToSection(sectionId);
      } else if (window.__lenis) {
        const el = document.getElementById(sectionId);
        if (el) {
          window.__lenis.scrollTo(el, {
            offset: 0,
            duration: 5.0,
            easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
            immediate: false,
            lock: true,
            force: true,
          });
        }
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    closeMenu();
    if (typeof window !== "undefined") {
      if (window.__scrollToTop) {
        window.__scrollToTop();
      } else if (window.__lenis) {
        window.__lenis.scrollTo(0, {
          duration: 3.5,
          easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
          immediate: false,
          lock: true,
          force: true,
        });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  return (
    <>
      <header
        className={`${
          mobileMenuOpen ? "fixed z-[60] shadow-xs" : "absolute z-40"
        } top-0 left-0 right-0 w-full max-w-full box-border bg-secondary pointer-events-auto transition-colors duration-700 ${className}`}
      >
        <div className="w-full max-w-full box-border px-[6vw] py-[6vw] md:px-[5vw] md:py-[1.4vw] flex items-center justify-between">
          <div className="flex-1 min-w-0 leading-none mr-2 sm:mr-4">
            <Link
              href="/"
              scroll={false}
              onClick={handleLogoClick}
              className="inline-block leading-tight group max-w-full"
              aria-label="Manooj — Software Developer & QA Automation Engineer"
            >
              <span className="font-heading text-[18px] sm:text-[22px] md:text-[24px] tracking-[0.08em] text-ink font-normal uppercase block">
                MANOOJ
              </span>
              <span className="font-sans text-[10px] md:text-[10.5px] tracking-[0.06em] sm:tracking-[0.14em] md:tracking-[0.2em] text-muted uppercase font-medium block mt-[3px] whitespace-normal leading-tight">
                SOFTWARE DEVELOPER &amp; QA AUTOMATION &bull; 3+ YEARS
              </span>
            </Link>
          </div>

          <div className="hidden lg:flex items-center">
            <nav className="flex items-center text-right font-[family-name:var(--font-body)]">
              <div>
                <Link
                  href="/#about"
                  scroll={false}
                  onClick={handleNavClick("about")}
                  className="text-[12.5px] lg:text-[13.3px] uppercase tracking-[0.1em] leading-[1.8em] text-ink font-normal hover:opacity-75 transition-opacity whitespace-nowrap"
                >
                  About
                </Link>
              </div>

              <NavDropdown title="Skills" links={skillsLinks} id="skills-dropdown" />

              <div className="ml-[1.5vw] lg:ml-[2.5vw]">
                <Link
                  href="/#capabilities"
                  scroll={false}
                  onClick={handleNavClick("capabilities")}
                  className="text-[12.5px] lg:text-[13.3px] uppercase tracking-[0.1em] leading-[1.8em] text-ink font-normal hover:opacity-75 transition-opacity whitespace-nowrap"
                >
                  Capabilities
                </Link>
              </div>

              <div className="ml-[1.5vw] lg:ml-[2.5vw]">
                <Link
                  href="/#work"
                  scroll={false}
                  onClick={handleNavClick("work")}
                  className="text-[12.5px] lg:text-[13.3px] uppercase tracking-[0.1em] leading-[1.8em] text-ink font-normal hover:opacity-75 transition-opacity whitespace-nowrap"
                >
                  Commercial Work
                </Link>
              </div>
            </nav>

            <div className="ml-[1.5vw] lg:ml-[2.5vw]">
              <Link
                href="/#contact"
                scroll={false}
                onClick={handleNavClick("contact")}
                className="btn-sharp-filled inline-block text-[12.5px] lg:text-[13px] font-semibold tracking-[0.14em] text-on-primary uppercase bg-primary border-2 border-primary rounded-none px-8 py-3.5 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-primary-hover hover:border-primary-hover hover:-translate-y-[2px] hover:shadow-[0_8px_15px_rgba(168,100,75,0.35)] active:translate-y-0 active:shadow-none cursor-pointer"
              >
                LET&apos;S TALK
              </Link>
            </div>
          </div>

          <div className="lg:hidden flex-shrink-0 flex items-center z-50 ml-1">
            <button
              ref={menuButtonRef}
              onClick={toggleMenu}
              className="min-w-[44px] min-h-[44px] p-2 text-ink focus:outline-none flex flex-col justify-center items-center cursor-pointer relative"
              aria-label={mobileMenuOpen ? "Close Menu" : "Open Menu"}
              aria-expanded={mobileMenuOpen}
            >
              <div className="w-[32px] h-[20px] relative flex flex-col justify-between items-center py-[1px]">
                <span
                  style={{
                    transitionProperty: "transform",
                    transitionDuration: "400ms",
                    transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                  className={`w-[32px] h-[1.5px] bg-ink block origin-center ${
                    mobileMenuOpen ? "translate-y-[8.5px] rotate-45" : "translate-y-0 rotate-0"
                  }`}
                />
                <span
                  style={{
                    transitionProperty: "opacity, transform",
                    transitionDuration: "400ms",
                    transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                  className={`w-[32px] h-[1.5px] bg-ink block origin-center ${
                    mobileMenuOpen ? "opacity-0 scale-x-0" : "opacity-100 scale-x-100"
                  }`}
                />
                <span
                  style={{
                    transitionProperty: "transform",
                    transitionDuration: "400ms",
                    transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                  className={`w-[32px] h-[1.5px] bg-ink block origin-center ${
                    mobileMenuOpen ? "-translate-y-[8.5px] -rotate-45" : "translate-y-0 rotate-0"
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer
        isOpen={mobileMenuOpen}
        onClose={closeMenu}
        activeFolder={activeFolder}
        setActiveFolder={setActiveFolder}
        skillsLinks={skillsLinks}
        menuButtonRef={menuButtonRef}
      />
    </>
  );
}
