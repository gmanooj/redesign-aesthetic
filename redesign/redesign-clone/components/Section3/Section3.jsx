"use client";

import React from "react";
import Image from "next/image";
import ImageReveal from "@/components/common/ImageReveal";
import UnderlineLink from "@/components/common/UnderlineLink";

export default function Section3({ className = "" }) {
  return (
    <section
      id="capabilities"
      aria-label="Core Capabilities"
      className={`relative w-full bg-white overflow-hidden ${className}`}
    >
      <div className="w-full px-6 py-10 md:px-8 md:py-10 lg:px-0 lg:py-[95.04px]">
        <div className="w-full">
          <div className="fluid-grid-sec3 w-full">
            <div className="sec3-title-block">
              <div className="h-full flex flex-col justify-center">
                <p className="font-sans text-[11px] sm:text-[12px] tracking-[0.2em] uppercase text-accent font-medium mb-2 text-center sm:text-left">
                  Core Areas of Expertise
                </p>
                <h2 className="font-heading font-light text-[28px] sm:text-[38px] md:text-[42px] lg:text-[47.8px] leading-[1.29] tracking-[-0.01em] text-ink m-0 mb-6 md:mb-6 text-center sm:text-left">
                  Where I Deliver Value
                </h2>
              </div>
            </div>

            {/* Pillar 1: Full-Stack & WordPress */}
            <div className="sec3-adults-media w-full h-full">
              <ImageReveal delay={0} className="relative w-full aspect-[4/3] md:aspect-[4/3] lg:aspect-auto lg:h-full min-h-0 overflow-hidden mb-3 md:mb-3">
                <Image
                  src="/images/portfolio/service-fullstack.jpg"
                  alt="Open charcoal laptop showing minimalist cream and terracotta layout structure"
                  fill
                  sizes="(max-width: 1024px) 100vw, 30vw"
                  className="object-cover object-center block"
                />
                <div className="media-overlay" />
              </ImageReveal>
            </div>

            <div className="sec3-adults-text w-full h-full mb-10 md:mb-0">
              <div className="h-full flex flex-col justify-between">
                <div>
                  <h3 className="font-heading text-[20px] md:text-[22px] lg:text-[27px] font-medium leading-[1.36] tracking-[-0.01em] text-ink mb-2.5">
                    Web &amp; Backend Development
                  </h3>
                  <p className="font-body font-light text-[14px] sm:text-[15px] md:text-[16px] lg:text-[16.7px] leading-[1.7] text-body/85 m-0 mb-4">
                    Scalable web apps with Python (Flask), React, Next.js, JavaScript, and SQL/Firebase—plus custom mobile-first WordPress sites built for easy client management.
                  </p>
                </div>
                <div className="pt-2 md:pt-4 mt-auto">
                  <UnderlineLink
                    href="#services"
                    aria-label="Explore full-stack and WordPress delivery details"
                    className="text-primary"
                  >
                    See web capabilities
                  </UnderlineLink>
                </div>
              </div>
            </div>

            {/* Pillar 2: Automation & AI */}
            <div className="sec3-couples-media w-full h-full">
              <ImageReveal delay={120} className="relative w-full aspect-[4/3] md:aspect-[4/3] lg:aspect-auto lg:h-full min-h-0 overflow-hidden mb-3 md:mb-3">
                <Image
                  src="/images/portfolio/service-automation.jpg"
                  alt="Interlocking matte terracotta, travertine, and charcoal geometric blocks representing automation pipelines"
                  fill
                  sizes="(max-width: 1024px) 100vw, 30vw"
                  className="object-cover object-center block"
                />
                <div className="media-overlay" />
              </ImageReveal>
            </div>

            <div className="sec3-couples-text w-full h-full mb-10 md:mb-0">
              <div className="h-full flex flex-col justify-between">
                <div>
                  <h3 className="font-heading text-[20px] md:text-[22px] lg:text-[27px] font-medium leading-[1.36] tracking-[-0.01em] text-ink mb-2.5">
                    Automation &amp; AI Solutions
                  </h3>
                  <p className="font-body font-light text-[14px] sm:text-[15px] md:text-[16px] lg:text-[16.7px] leading-[1.7] text-body/85 m-0 mb-4">
                    Production-grade Python automation scripts, browser workflow automation (Selenium, PyAutoGUI), custom chatbots, and voice-enabled interfaces that save manual hours.
                  </p>
                </div>
                <div className="pt-2 md:pt-4 mt-auto">
                  <UnderlineLink
                    href="#skills"
                    aria-label="View automation and AI technical skills"
                    className="text-primary"
                  >
                    Explore automation stack
                  </UnderlineLink>
                </div>
              </div>
            </div>

            {/* Pillar 3: Software Testing & QA */}
            <div className="sec3-children-media w-full h-full">
              <ImageReveal delay={240} className="relative w-full aspect-[4/3] md:aspect-[4/3] lg:aspect-auto lg:h-full min-h-0 overflow-hidden mb-3 md:mb-3">
                <Image
                  src="/images/portfolio/service-qa.jpg"
                  alt="Minimalist charcoal tablet with structured cream and terracotta layout cards beside a brass pen"
                  fill
                  sizes="(max-width: 1024px) 100vw, 30vw"
                  className="object-cover object-center block"
                />
                <div className="media-overlay" />
              </ImageReveal>
            </div>

            <div className="sec3-children-text w-full h-full">
              <div className="h-full flex flex-col justify-between">
                <div>
                  <h3 className="font-heading text-[20px] md:text-[22px] lg:text-[27px] font-medium leading-[1.36] tracking-[-0.01em] text-ink mb-2.5">
                    Software Testing &amp; QA
                  </h3>
                  <p className="font-body font-light text-[14px] sm:text-[15px] md:text-[16.7px] leading-[1.7] text-body/85 m-0 mb-4">
                    Functional and end-to-end automated testing using Selenium, Cucumber, and structured XPath strategies to catch defects early and ship stable releases.
                  </p>
                </div>
                <div className="pt-2 md:pt-4 mt-auto">
                  <UnderlineLink
                    href="#skills"
                    aria-label="View QA automation skills"
                    className="text-primary"
                  >
                    View QA toolkit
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
