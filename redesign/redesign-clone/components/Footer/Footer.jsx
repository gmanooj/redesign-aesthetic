"use client";

import React from "react";
import Link from "next/link";

export default function Footer({ className = "" }) {
  return (
    <footer id="footer" aria-label="Site Footer" className={`w-full bg-ink ${className}`}>
      <section className="relative w-full bg-ink overflow-hidden">
        <div className="w-full px-6 py-10 md:px-8 md:py-10 lg:px-0 lg:py-[calc(45vmax/10)]">
          <div className="w-full">
            <div className="fluid-grid-footer w-full">
              <div className="footer-logo-block w-full h-full">
                <div className="h-full flex flex-col justify-start items-start text-left">
                  <Link
                    href="/"
                    className="block w-full max-w-[372px]"
                    aria-label="Manooj — Software Developer & QA Automation Engineer"
                  >
                    <span className="font-heading text-[20px] sm:text-[23px] font-normal tracking-[0.08em] uppercase text-white block">
                      MANOOJ
                    </span>
                    <span className="font-sans text-[11px] sm:text-[12px] tracking-[0.16em] uppercase text-line font-medium block mt-1">
                      Software Developer &amp; QA Automation Engineer
                    </span>
                  </Link>
                </div>
              </div>

              <div className="footer-tagline-block">
                <div className="h-full flex flex-col justify-start">
                  <p className="font-body font-light text-[15px] sm:text-[16.7px] leading-[1.8] text-white/85 m-0 max-w-[425px]">
                    Available for freelance projects, backend/full-stack development, and QA automation contracts.
                  </p>
                  <p className="font-sans text-[12px] sm:text-[13px] leading-[1.6] text-white/60 font-normal m-0 mt-3 max-w-[425px]">
                    3+ years delivering scalable web applications, WordPress sites, automation workflows, and reliable releases.
                  </p>
                </div>
              </div>

              <div className="footer-nav-block">
                <div className="h-full flex flex-col justify-start">
                  <p className="font-sans text-[13px] sm:text-[14px] font-medium tracking-[0.14em] uppercase text-white mb-[12px]">
                    NAVIGATE
                  </p>
                  <ul className="list-none p-0 m-0 space-y-1">
                    <li>
                      <Link
                        href="/#about"
                        className="font-body font-light text-[14.5px] leading-[1.75] text-white/80 hover:text-primary transition-colors duration-200 block"
                      >
                        About
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/#capabilities"
                        className="font-body font-light text-[14.5px] leading-[1.75] text-white/80 hover:text-primary transition-colors duration-200 block"
                      >
                        Capabilities
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/#skills"
                        className="font-body font-light text-[14.5px] leading-[1.75] text-white/80 hover:text-primary transition-colors duration-200 block"
                      >
                        Skills
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/#work"
                        className="font-body font-light text-[14.5px] leading-[1.75] text-white/80 hover:text-primary transition-colors duration-200 block"
                      >
                        Commercial Work
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/#contact"
                        className="font-body font-light text-[14.5px] leading-[1.75] text-white/80 hover:text-primary transition-colors duration-200 block"
                      >
                        Contact
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="footer-contact-block">
                <div className="h-full flex flex-col justify-start">
                  <p className="font-sans text-[13px] sm:text-[14px] font-medium tracking-[0.14em] uppercase text-white mb-[12px]">
                    CONTACT
                  </p>
                  <div className="font-body font-light text-[14.5px] leading-[1.75] text-white/80 mb-[10px]">
                    <a
                      href="tel:+916380866053"
                      className="text-white/90 hover:text-primary transition-colors duration-200 block"
                    >
                      +91 6380866053
                    </a>
                    <a
                      href="mailto:gmanooj1@gmail.com"
                      className="text-white/90 hover:text-primary transition-colors duration-200 block mt-1"
                    >
                      gmanooj1@gmail.com
                    </a>
                    <a
                      href="https://wa.me/916380866053?text=Hi%20Manooj%2C%20I%27d%20like%20to%20discuss%20a%20project."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/80 hover:text-primary transition-colors duration-200 block mt-1"
                    >
                      Chat on WhatsApp
                    </a>
                    <a
                      href="https://github.com/gmanooj"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/80 hover:text-primary transition-colors duration-200 block mt-1"
                    >
                      github.com/gmanooj
                    </a>
                  </div>
                </div>
              </div>

              <div className="footer-hours-block">
                <div className="h-full flex flex-col justify-start">
                  <p className="font-sans text-[13px] sm:text-[14px] font-medium tracking-[0.14em] uppercase text-white mb-[12px]">
                    COMMERCIAL WORK
                  </p>
                  <div className="font-body font-light text-[14.5px] leading-[1.75] text-white/80">
                    <a
                      href="https://www.bestsunholidays.co.uk/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/85 hover:text-primary transition-colors duration-200 block"
                    >
                      Best Sun Holidays (UK)
                    </a>
                    <p className="m-0 mt-1 text-white/60 text-[13px]">
                      Backend &bull; Travel Deals Platform
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative w-full bg-primary overflow-hidden">
        <div className="w-full px-6 py-4 md:px-0 md:py-[calc(5vmax/10)]">
          <div className="w-full">
            <div className="fluid-grid-subfooter w-full">
              <div className="subfooter-content-block w-full">
                <div className="h-full flex flex-col justify-center items-start">
                  <div className="text-left">
                    <p className="font-body font-light text-[14px] sm:text-[15.1px] leading-[1.8] tracking-wide text-white m-0 py-2 sm:py-1">
                      <span>Manooj</span>
                      <span className="text-white/80 mx-2">|</span>
                      <span>Software Developer &amp; QA Automation Engineer</span>
                      <span className="text-white/80 mx-2">|</span>
                      <span>3+ Years Experience</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
}
