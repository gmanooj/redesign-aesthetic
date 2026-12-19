"use client";

import React from "react";
import Image from "next/image";
import UnderlineLink from "@/components/common/UnderlineLink";

export default function Hero({ className = "" }) {
  return (
    <section
      id="hero"
      aria-label="Hero Section"
      className={`relative w-full bg-secondary pt-[85px] md:pt-[115.3px] overflow-hidden ${className}`}
    >
      <div className="w-full px-6 py-10 md:px-8 md:py-10 lg:px-0 lg:py-0">
        <div className="fluid-grid-hero w-full h-auto min-h-0 lg:min-h-[688px]">
          {/* Developer portrait composited cleanly over theme-matched cream & terracotta studio backdrop */}
          <div className="hero-media-left w-full h-full">
            <div className="hero-image-landing-1 relative w-full aspect-[4/5] mx-auto lg:max-w-none lg:aspect-auto lg:h-full min-h-0 overflow-hidden sharp-corners shadow-sm bg-[#EADCCF]">
              <Image
                src="/images/profile/portrait-backdrop.jpg"
                alt=""
                aria-hidden="true"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center block"
                priority
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 88%, rgba(168, 100, 75, 0.16) 0%, rgba(250, 244, 238, 0) 62%)",
                }}
              />
              <div className="absolute inset-x-0 bottom-0 flex justify-center items-end z-[2] pointer-events-none">
                <Image
                  src="/images/profile/manooj.png"
                  alt="Manooj — Software Developer & QA Automation Engineer"
                  width={480}
                  height={480}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full h-auto max-w-[104%] block select-none"
                  style={{
                    filter:
                      "sepia(0.07) saturate(1.04) brightness(0.99) contrast(1.03) drop-shadow(0 10px 26px rgba(43, 45, 47, 0.16))",
                  }}
                  priority
                />
              </div>
              <div className="media-overlay" />
            </div>
          </div>

          {/* Tagline / Subtitle */}
          <div className="hero-tagline-block">
            <p className="font-body text-[11px] tracking-[0.16em] uppercase text-muted mb-3 leading-relaxed mt-[2.5px]">
              <strong>
                <span className="inline-block">
                  Software Developer &amp; QA Automation Engineer &bull; 3+ Years of Experience
                </span>
              </strong>
            </p>
          </div>

          {/* Primary Editorial Headline & Narrative */}
          <div className="hero-headline-block">
            <h1 className="font-heading font-normal md:font-light text-[32px] sm:text-[38px] md:text-[44px] lg:text-[59.9px] leading-[1.18] tracking-[-0.01em] text-ink mb-5">
              Building Scalable Web Apps &amp;{" "}
              <span
                style={{ fontFamily: "var(--font-wedding-day), 'WeddingdayPersonal', cursive" }}
                className="font-normal text-accent inline-block ml-2 text-[1.45em] md:text-[1.65em] leading-none transform translate-y-[4px] md:translate-y-[6px]"
              >
                Reliable Systems
              </span>
            </h1>
            <p className="font-body font-light text-[14px] sm:text-[16px] lg:text-[16.7px] leading-[1.7] text-body/85 mb-6">
              I design, build, and test scalable web applications, backend systems, business websites, and automation workflows for startups and growing businesses—delivering clean, reliable solutions that solve real operational problems and reduce manual work.
            </p>
          </div>

          {/* Primary CTA */}
          <div className="hero-cta-block flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
            <UnderlineLink href="#skills" aria-label="Explore Manooj's technical skills and capabilities">
              Explore skills &amp; expertise
            </UnderlineLink>
          </div>

          {/* Minimalist developer desk accent */}
          <div className="hero-media-right hidden lg:block w-full h-full">
            <div className="hero-image-landing-2 relative w-full h-full min-h-0 overflow-hidden">
              <Image
                src="/images/portfolio/hero-accent.jpg"
                alt="Minimalist developer workspace with dark charcoal laptop, terracotta mug, and cream linen notebook"
                fill
                sizes="(max-width: 1024px) 50vw, 20vw"
                className="object-cover block"
                style={{ objectPosition: "50% 50%" }}
              />
              <div className="media-overlay" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
