"use client";

import React from "react";
import UnderlineLink from "@/components/common/UnderlineLink";

export default function Section8({ className = "" }) {
  return (
    <section
      id="services"
      aria-label="What I Build and Deliver"
      className={`relative w-full bg-white overflow-hidden ${className}`}
    >
      <div className="w-full px-6 py-10 md:px-8 md:py-10 lg:px-0 lg:py-0">
        <div className="w-full">
          <div className="fluid-grid-sec8 w-full">
            <div className="sec8-title-block">
              <div className="h-full flex flex-col justify-start md:justify-center">
                <h2 className="font-heading font-light text-[30px] sm:text-[36px] md:text-[39.2px] leading-[1.32] tracking-[-0.01em] text-ink m-0">
                  What I Build &amp; Deliver…
                </h2>
              </div>
            </div>

            <div className="sec8-card-1 flex flex-col items-start py-4 md:py-2">
              <div>
                <h3 className="font-heading font-light text-[20px] sm:text-[22px] md:text-[25px] leading-[1.3] text-ink mb-[10px]">
                  Full-Stack Web Applications
                </h3>
                <p className="font-body font-light text-[14px] sm:text-[15px] md:text-[16px] leading-[1.75] text-ink m-0">
                  End-to-end development using Python (Flask), React, Next.js, JavaScript, and SQL/Firebase—from responsive frontends and API integrations to backend architecture, database design, and deployment.
                </p>
              </div>
              <div className="mt-3 md:mt-4 pt-1">
                <UnderlineLink
                  href="#contact"
                  aria-label="Inquire about full-stack web application development"
                  className="text-primary text-[12.5px] sm:text-[13px] tracking-[0.1em] uppercase"
                >
                  Let&apos;s build
                </UnderlineLink>
              </div>
            </div>

            <div className="sec8-card-2 flex flex-col items-start py-4 md:py-2">
              <div>
                <h3 className="font-heading font-light text-[20px] sm:text-[22px] md:text-[25px] leading-[1.3] text-ink mb-[10px]">
                  WordPress Development
                </h3>
                <p className="font-body font-light text-[14px] sm:text-[15px] md:text-[16px] leading-[1.75] text-ink m-0">
                  Custom, mobile-first business websites, backend customisation, plugin integrations, performance optimisation, and tailored UI components built for easy client management.
                </p>
              </div>
              <div className="mt-3 md:mt-4 pt-1">
                <UnderlineLink
                  href="#contact"
                  aria-label="Inquire about WordPress development"
                  className="text-primary text-[12.5px] sm:text-[13px] tracking-[0.1em] uppercase"
                >
                  Get in touch
                </UnderlineLink>
              </div>
            </div>

            <div className="sec8-card-3 flex flex-col items-start py-4 md:py-2">
              <div>
                <h3 className="font-heading font-light text-[20px] sm:text-[22px] md:text-[25px] leading-[1.3] text-ink mb-[10px]">
                  Automation &amp; AI Solutions
                </h3>
                <p className="font-body font-light text-[14px] sm:text-[15px] md:text-[16px] leading-[1.75] text-ink m-0">
                  Production-grade Python automation scripts, browser workflow automation (Selenium, PyAutoGUI), custom chatbots, and voice-enabled interfaces designed to streamline business operations.
                </p>
              </div>
              <div className="mt-3 md:mt-4 pt-1">
                <UnderlineLink
                  href="#contact"
                  aria-label="Inquire about automation and AI solutions"
                  className="text-primary text-[12.5px] sm:text-[13px] tracking-[0.1em] uppercase"
                >
                  Automate workflows
                </UnderlineLink>
              </div>
            </div>

            <div className="sec8-card-4 flex flex-col items-start py-4 md:py-2">
              <div>
                <h3 className="font-heading font-light text-[20px] sm:text-[22px] md:text-[25px] leading-[1.3] text-ink mb-[10px]">
                  Software Testing &amp; QA
                </h3>
                <p className="font-body font-light text-[14px] sm:text-[15px] md:text-[16px] leading-[1.75] text-ink m-0">
                  Functional and end-to-end automated testing using Selenium, Cucumber, and structured XPath strategies to catch defects early and ensure stable, bug-free releases.
                </p>
              </div>
              <div className="mt-3 md:mt-4 pt-1">
                <UnderlineLink
                  href="#contact"
                  aria-label="Inquire about QA automation services"
                  className="text-primary text-[12.5px] sm:text-[13px] tracking-[0.1em] uppercase"
                >
                  Ensure quality
                </UnderlineLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
