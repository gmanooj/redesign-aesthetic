"use client";

import React from "react";
import Image from "next/image";
import ImageReveal from "@/components/common/ImageReveal";
import UnderlineLink from "@/components/common/UnderlineLink";

export default function Section7({ className = "" }) {
  return (
    <section
      id="profile"
      aria-label="About Manooj"
      className={`relative w-full bg-secondary overflow-hidden min-h-0 lg:min-h-[66vh] flex items-center ${className}`}
    >
      <div className="w-full px-6 py-10 md:px-8 md:py-10 lg:px-0 lg:py-[95.04px]">
        <div className="w-full">
          <div className="fluid-grid-sec7 w-full">
            <div className="sec7-media-block w-full h-full">
              <ImageReveal className="relative w-full aspect-[4/3] md:aspect-[4/3] lg:aspect-auto lg:h-full min-h-0 overflow-hidden mb-6 md:mb-0">
                <Image
                  src="/images/portfolio/service-automation.jpg"
                  alt="Precision geometric blocks representing reliable software engineering and workflow automation"
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover object-center block"
                />
                <div className="media-overlay" />
              </ImageReveal>
            </div>

            <div className="sec7-headline-block">
              <div className="h-full flex flex-col justify-center">
                <p className="font-sans text-[12px] sm:text-[13px] font-medium tracking-[0.14em] uppercase text-muted mb-3">
                  Profile &amp; Availability
                </p>
                <h2 className="font-heading font-light text-[28px] sm:text-[36px] md:text-[42px] leading-[1.25] tracking-[-0.01em] text-ink mb-4">
                  Meet{" "}
                  <span
                    style={{
                      fontFamily: "var(--font-wedding-day), 'WeddingdayPersonal', cursive",
                    }}
                    className="font-normal text-accent inline-block text-[1.25em] md:text-[1.35em] leading-none transform translate-y-[2px] md:translate-y-[4px]"
                  >
                    Manooj
                  </span>
                  , Developer &amp; QA Engineer
                </h2>
                <p className="font-body font-light text-[14px] sm:text-[15.5px] leading-[1.75] text-body mb-4">
                  With 3 years of experience across full-stack software development and quality assurance, I focus on delivering clean, reliable solutions that solve real operational problems and reduce manual work.
                </p>
                <p className="font-body font-light text-[14px] sm:text-[15.5px] leading-[1.75] text-body mb-6">
                  I&apos;m currently available for freelance projects, backend/full-stack development, and QA automation contracts—working closely with teams from architecture through deployment and handover.
                </p>
                <div>
                  <UnderlineLink
                    href="#contact"
                    aria-label="Contact Manooj about freelance or contract work"
                    className="text-primary"
                  >
                    Discuss your next project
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
