"use client";

import React from "react";
import Image from "next/image";
import ImageReveal from "@/components/common/ImageReveal";
import UnderlineLink from "@/components/common/UnderlineLink";

export default function Section2({ className = "" }) {
  return (
    <section
      id="about"
      aria-label="Experience Summary"
      className={`relative w-full bg-secondary overflow-hidden ${className}`}
    >
      <div className="w-full px-6 py-10 md:px-8 md:py-10 lg:px-0 lg:py-[calc(70vmax/10)]">
        <div className="w-full">
          <div className="fluid-grid-sec2 w-full">
            <div className="sec2-headline-block">
              <div className="h-full flex flex-col justify-start md:justify-center">
                <p className="font-body text-[11px] sm:text-[14px] font-semibold leading-[1.8] tracking-[0.14em] uppercase text-accent mb-3">
                  3+ years across development &amp; quality assurance
                </p>
                <h2 className="font-heading font-light text-[26px] sm:text-[34px] md:text-[40px] lg:text-[47.8px] leading-[1.25] tracking-[-0.01em] text-ink m-0 mb-5">
                  Clean Engineering From Architecture to{" "}
                  <span
                    style={{ fontFamily: "var(--font-wedding-day), 'WeddingdayPersonal', cursive" }}
                    className="font-normal text-accent inline-block ml-1.5 text-[1.25em] md:text-[1.38em] leading-none transform translate-y-[2px] md:translate-y-[4px]"
                  >
                    Stable Releases
                  </span>
                </h2>
              </div>
            </div>

            <div className="sec2-text-left-block">
              <div className="h-full flex flex-col justify-start">
                <p className="font-body font-light text-[14px] sm:text-[16px] lg:text-[16.7px] leading-[1.7] text-ink m-0 mb-6">
                  I work directly with startups and growing businesses from requirements and architecture through testing, deployment, and handover—with clear communication, realistic timelines, and maintainable code.
                </p>
              </div>
            </div>

            <div className="sec2-media-block w-full h-full">
              <ImageReveal className="relative w-full aspect-[4/3] md:aspect-[16/9] lg:aspect-auto lg:h-full min-h-0 overflow-hidden mb-4 md:mb-4 lg:mb-0">
                <Image
                  src="/images/portfolio/developer-desk.jpg"
                  alt="Warm minimalist pale oak desk with charcoal laptop, terracotta mug, and cream linen notebook"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center block"
                />
                <div className="media-overlay" />
              </ImageReveal>
              <div className="lg:hidden mt-2">
                <UnderlineLink
                  href="#work"
                  aria-label="View selected commercial work"
                  className="text-primary"
                >
                  See commercial work
                </UnderlineLink>
              </div>
            </div>

            <div className="sec2-text-right-block">
              <div className="flex flex-col justify-start">
                <p className="font-body font-light text-[14px] sm:text-[16.7px] leading-[1.7] text-ink mb-6">
                  Combining full-stack software engineering with structured QA automation, I build backend systems, custom business websites, and Python workflow automations designed to eliminate repetitive manual work.
                </p>
                <div className="hidden lg:block mt-1 md:mt-2">
                  <UnderlineLink
                    href="#work"
                    aria-label="View selected commercial work"
                    className="text-primary"
                  >
                    See commercial work
                  </UnderlineLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
