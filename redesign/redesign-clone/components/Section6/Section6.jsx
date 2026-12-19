"use client";

import React from "react";
import Image from "next/image";
import ImageReveal from "@/components/common/ImageReveal";

export default function Section6({ className = "" }) {
  return (
    <section
      id="work"
      aria-label="Selected Commercial Work"
      className={`relative w-full bg-white overflow-hidden ${className}`}
    >
      <div className="w-full px-6 py-10 md:px-8 md:py-10 lg:px-0 lg:py-0">
        <div className="w-full">
          <div className="fluid-grid-sec6 w-full">
            <div className="sec6-eyebrow-block">
              <div className="h-full flex flex-col justify-center md:justify-start">
                <p className="font-sans text-[11px] sm:text-[14px] font-normal tracking-[0.14em] uppercase text-ink m-0 mb-2">
                  Selected Commercial Work
                </p>
              </div>
            </div>

            <div className="sec6-headline-block">
              <div className="h-full flex flex-col justify-center">
                <h2 className="font-heading font-light text-[24px] sm:text-[34px] md:text-[40px] lg:text-[47.8px] leading-[1.25] tracking-[-0.01em] text-ink m-0 mb-4">
                  Best Sun Holidays — backend engineering for a UK online travel deals platform.
                </h2>
              </div>
            </div>

            <div className="sec6-media-block w-full h-full">
              <ImageReveal className="relative w-full aspect-[4/3] md:aspect-[4/3] lg:aspect-auto lg:h-full min-h-0 overflow-hidden my-6 md:my-0">
                <Image
                  src="/images/portfolio/commercial-travel.jpg"
                  alt="Sunlit Mediterranean travertine terrace overlooking calm sea representing UK online travel platform"
                  fill
                  sizes="(max-width: 1024px) 100vw, 30vw"
                  className="object-cover block"
                  style={{ objectPosition: "center 50%" }}
                />
                <div className="media-overlay" />
              </ImageReveal>
            </div>

            <div className="sec6-col1-text">
              <div className="h-full flex flex-col justify-start">
                <p className="font-body font-light text-[14px] sm:text-[16.7px] leading-[1.7] text-ink m-0 mb-3 md:mb-0">
                  Contributed to backend development for{" "}
                  <strong className="font-medium">Best Sun Holidays</strong>, a UK-based online travel deals platform built to showcase live holiday offers and destination listings reliably.
                </p>
              </div>
            </div>

            <div className="sec6-col2-text">
              <div className="h-full flex flex-col justify-start">
                <p className="font-body font-light text-[14px] sm:text-[16.7px] leading-[1.7] text-ink m-0 mb-6 md:mb-0">
                  Supported dynamic holiday offers, destination listings, and smooth server-side handling for flight, hotel, and package deal integrations.
                </p>
              </div>
            </div>

            <div className="sec6-cta-block">
              <div className="h-full flex flex-col justify-center md:justify-start items-start">
                <a
                  href="https://www.bestsunholidays.co.uk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Best Sun Holidays live website"
                  className="btn-underline text-primary"
                >
                  Visit bestsunholidays.co.uk
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
