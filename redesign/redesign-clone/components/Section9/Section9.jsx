"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Check, ArrowLeft, Mail, Phone, AlertCircle } from "lucide-react";
import ImageReveal from "@/components/common/ImageReveal";

function WhatsAppIcon({ className = "w-[16px] h-[16px] shrink-0", color = "#25D366" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill={color}
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.85 9.85 0 0 0 12.04 2Zm5.79 14.01c-.24.68-1.42 1.31-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.82-4.2-4.96-4.39-.14-.19-1.19-1.58-1.19-3.01 0-1.43.75-2.14 1.02-2.43.27-.29.59-.36.79-.36.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.15.31-.29.48-.14.17-.31.38-.44.51-.15.14-.3.3-.13.59.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.14.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.65-.14.27.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38Z" />
    </svg>
  );
}

const CONTACT_EMAIL = "gmanooj1@gmail.com";
const CONTACT_PHONE_DISPLAY = "+91 6380866053";
const CONTACT_WHATSAPP_NUMBER = "916380866053";

const FORM_SWITCH_DURATION = 2800;
const FORM_SWITCH_EASING = "cubic-bezier(0.45, 0, 0.15, 1)";

function buildInquiryText(formData) {
  const focusLabel =
    formData.inquiryType === "qa" ? "QA / Automation" : "Full-Stack / Backend Development";
  const lines = [
    "New Project Inquiry",
    `Name: ${formData.fullName || "-"}`,
    `Email: ${formData.email || "-"}`,
    formData.phone ? `Phone: ${formData.phone}` : null,
    formData.company ? `Company / Team: ${formData.company}` : null,
    `Focus Area: ${focusLabel}`,
    `Message: ${formData.message || "-"}`,
  ].filter(Boolean);
  return lines.join("\n");
}

function buildWhatsAppUrl(formData) {
  const text = buildInquiryText(formData);
  return `https://wa.me/${CONTACT_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

function buildMailtoUrl(formData) {
  const focusLabel = formData.inquiryType === "qa" ? "QA / Automation" : "Development";
  const subject = `Project Inquiry (${focusLabel}) from ${formData.fullName || "Website Visitor"}`;
  const body = buildInquiryText(formData);
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function Section9({ className = "" }) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [activationNotice, setActivationNotice] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    inquiryType: "development",
    message: "",
    website: "", // honeypot field for spam bots
  });

  const handleOpenForm = (e) => {
    if (e) e.preventDefault();
    setIsFormOpen(true);
    setIsSubmitted(false);
    setSubmitError("");
    setActivationNotice("");
  };

  const handleCloseForm = (e) => {
    if (e) e.preventDefault();
    setIsFormOpen(false);
    setSubmitError("");
    setTimeout(() => {
      setIsSubmitted(false);
      setActivationNotice("");
    }, FORM_SWITCH_DURATION);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitError) setSubmitError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    setActivationNotice("");

    // Silently stop automated bot submissions filling the hidden honeypot
    if (formData.website) {
      setIsSubmitted(true);
      return;
    }

    setIsSubmitting(true);
    const focusLabel =
      formData.inquiryType === "qa" ? "QA / Automation" : "Full-Stack / Backend Development";

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.fullName,
          email: formData.email,
          phone: formData.phone || "Not provided",
          company: formData.company || "Not provided",
          focus_area: focusLabel,
          message: formData.message,
          _subject: `New Project Request (${focusLabel}) — ${formData.fullName}`,
          _replyto: formData.email,
          _template: "table",
          _captcha: "false",
          _honey: "",
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || data.success === "false" || data.success === false) {
        const msg =
          typeof data.message === "string" && data.message.trim()
            ? data.message
            : "Could not send automatically right now.";

        if (/activat|confirm/i.test(msg)) {
          setActivationNotice(
            `One-time setup pending: FormSubmit sent an activation link to ${CONTACT_EMAIL}. Please send via WhatsApp or direct email below until activated.`
          );
        } else {
          setSubmitError(msg);
        }
        return;
      }

      if (typeof data.message === "string" && /activat/i.test(data.message)) {
        setActivationNotice(
          `One-time setup: please open the activation email sent to ${CONTACT_EMAIL} to start receiving future submissions automatically.`
        );
      }

      setIsSubmitted(true);
    } catch {
      setSubmitError(
        "Network error while sending the email. You can still send your request instantly on WhatsApp or via email below."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact Manooj"
      className={`relative w-full bg-secondary overflow-hidden min-h-0 lg:min-h-[66vh] flex items-center ${className}`}
    >
      <div className="w-full px-6 py-10 md:px-8 md:py-10 lg:px-0 lg:py-[95.04px]">
        <div className="w-full">
          <div className="fluid-grid-sec9 w-full">
            <div className="sec9-media-left w-full h-full">
              <ImageReveal direction="up" className="relative w-full h-full min-h-0 overflow-hidden">
                <Image
                  src="/images/portfolio/hero-accent.jpg"
                  alt="Warm minimalist workspace corner with charcoal laptop and terracotta ceramic mug"
                  fill
                  sizes="(max-width: 1024px) 70vw, 20vw"
                  className="object-cover object-center block"
                />
                <div className="media-overlay" />
              </ImageReveal>
            </div>

            <div className="sec9-content-center w-full h-full relative grid grid-cols-1 grid-rows-1 items-center overflow-hidden">
              {/* View 1: Default CTA */}
              <div
                style={{
                  transform: isFormOpen ? "translateY(-70px)" : "translateY(0px)",
                  opacity: isFormOpen ? 0 : 1,
                  pointerEvents: isFormOpen ? "none" : "auto",
                  transition: `transform ${FORM_SWITCH_DURATION}ms ${FORM_SWITCH_EASING}, opacity ${FORM_SWITCH_DURATION}ms ${FORM_SWITCH_EASING}`,
                  willChange: "transform, opacity",
                }}
                className="col-start-1 row-start-1 w-full flex flex-col justify-center"
              >
                <p className="font-sans text-[11px] sm:text-[14px] font-medium tracking-[0.14em] uppercase text-accent m-0 mb-3">
                  Open for contracts &amp; freelance work
                </p>

                <h2 className="font-heading font-light text-[26px] sm:text-[34px] md:text-[40px] lg:text-[47.8px] leading-[1.2] tracking-[-0.01em] text-ink m-0 mb-5">
                  <span className="block">Let&apos;s ship your next build</span>
                  <span
                    style={{ fontFamily: "var(--font-wedding-day), 'WeddingdayPersonal', cursive" }}
                    className="font-normal text-accent block text-[1.35em] sm:text-[1.45em] md:text-[1.55em] leading-[1.1] mt-1 sm:mt-2"
                  >
                    reliably
                  </span>
                </h2>

                <p className="font-body font-light text-[14px] sm:text-[15.5px] lg:text-[16.7px] leading-[1.7] text-ink m-0 mb-6 max-w-[620px]">
                  Available for freelance projects, backend/full-stack development, WordPress customisation, and QA automation contracts. Send your request below—it goes straight to my email or WhatsApp.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={handleOpenForm}
                    className="btn-sharp-filled inline-block w-full sm:w-auto text-center py-4 px-8 text-[12.5px] sm:text-[13px] tracking-[0.14em] uppercase font-semibold bg-primary text-on-primary border-2 border-primary rounded-none shadow-sm transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-primary-hover hover:border-primary-hover hover:-translate-y-[2px] active:translate-y-0 cursor-pointer"
                  >
                    Send project request
                  </button>
                  <a
                    href={`https://wa.me/${CONTACT_WHATSAPP_NUMBER}?text=${encodeURIComponent(
                      "Hi Manooj, I'd like to discuss a project."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sharp inline-flex items-center justify-center gap-2 w-full sm:w-auto text-center py-4 px-7 text-[12.5px] sm:text-[13px] tracking-[0.14em] uppercase font-semibold"
                  >
                    <WhatsAppIcon className="w-[15px] h-[15px] shrink-0" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-sans text-[11.5px] sm:text-[12.5px] text-muted tracking-[0.03em] mt-4">
                  <a
                    href={`tel:+${CONTACT_WHATSAPP_NUMBER}`}
                    className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-accent" />
                    <span>{CONTACT_PHONE_DISPLAY}</span>
                  </a>
                  <span aria-hidden="true" className="text-line">
                    &bull;
                  </span>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-accent" />
                    <span>{CONTACT_EMAIL}</span>
                  </a>
                </div>
              </div>

              {/* View 2: Inquiry Form */}
              <div
                style={{
                  transform: isFormOpen ? "translateY(0px)" : "translateY(70px)",
                  opacity: isFormOpen ? 1 : 0,
                  pointerEvents: isFormOpen ? "auto" : "none",
                  transition: `transform ${FORM_SWITCH_DURATION}ms ${FORM_SWITCH_EASING}, opacity ${FORM_SWITCH_DURATION}ms ${FORM_SWITCH_EASING}`,
                  willChange: "transform, opacity",
                }}
                className="col-start-1 row-start-1 w-full flex flex-col justify-center"
              >
                {!isSubmitted ? (
                  <div className="bg-white/95 backdrop-blur-md border border-line p-5 sm:p-7 shadow-[0_10px_35px_rgba(43,45,47,0.06)] max-w-[620px] w-full">
                    <div className="flex items-start justify-between mb-4 pb-3 border-b border-line/70">
                      <div>
                        <span className="font-sans text-[10.5px] sm:text-[11.5px] uppercase tracking-[0.16em] text-accent font-semibold block mb-1">
                          Project &amp; Contract Request
                        </span>
                        <h3 className="font-heading font-light text-[21px] sm:text-[25px] text-ink leading-tight">
                          Message Manooj
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={handleCloseForm}
                        className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.12em] text-muted hover:text-ink transition-colors p-1 cursor-pointer"
                        title="Back to description"
                        aria-label="Back to description"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Back</span>
                      </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-3">
                      {/* Honeypot field hidden from users */}
                      <input
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formData.website}
                        onChange={handleChange}
                        className="hidden"
                        aria-hidden="true"
                      />

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block font-sans text-[10.5px] uppercase tracking-[0.1em] text-muted mb-1">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            name="fullName"
                            required
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="Your name"
                            className="w-full bg-secondary/80 border border-line focus:border-primary px-3 py-2 text-[15px] sm:text-[13px] font-body text-ink focus:outline-none transition-colors"
                          />
                        </div>

                        <div>
                          <label className="block font-sans text-[10.5px] uppercase tracking-[0.1em] text-muted mb-1">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="name@company.com"
                            className="w-full bg-secondary/80 border border-line focus:border-primary px-3 py-2 text-[15px] sm:text-[13px] font-body text-ink focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block font-sans text-[10.5px] uppercase tracking-[0.1em] text-muted mb-1">
                            Phone / WhatsApp
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+91 ..."
                            className="w-full bg-secondary/80 border border-line focus:border-primary px-3 py-2 text-[15px] sm:text-[13px] font-body text-ink focus:outline-none transition-colors"
                          />
                        </div>

                        <div>
                          <label className="block font-sans text-[10.5px] uppercase tracking-[0.1em] text-muted mb-1">
                            Focus Area
                          </label>
                          <div className="grid grid-cols-2 gap-1.5 h-[38px] sm:h-[36px]">
                            <button
                              type="button"
                              onClick={() => setFormData((p) => ({ ...p, inquiryType: "development" }))}
                              className={`text-[11px] font-medium tracking-[0.04em] uppercase border transition-all cursor-pointer flex items-center justify-center ${
                                formData.inquiryType === "development"
                                  ? "bg-primary text-white border-primary shadow-xs"
                                  : "bg-secondary/60 text-ink/75 border-line hover:border-primary/50"
                              }`}
                            >
                              Development
                            </button>
                            <button
                              type="button"
                              onClick={() => setFormData((p) => ({ ...p, inquiryType: "qa" }))}
                              className={`text-[11px] font-medium tracking-[0.04em] uppercase border transition-all cursor-pointer flex items-center justify-center ${
                                formData.inquiryType === "qa"
                                  ? "bg-primary text-white border-primary shadow-xs"
                                  : "bg-secondary/60 text-ink/75 border-line hover:border-primary/50"
                              }`}
                            >
                              QA / Automation
                            </button>
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block font-sans text-[10.5px] uppercase tracking-[0.1em] text-muted mb-1">
                          Company / Team (Optional)
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Company or startup name"
                          className="w-full bg-secondary/80 border border-line focus:border-primary px-3 py-2 text-[15px] sm:text-[13px] font-body text-ink focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block font-sans text-[10.5px] uppercase tracking-[0.1em] text-muted mb-1">
                          Project Details *
                        </label>
                        <textarea
                          name="message"
                          rows={2}
                          required
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Backend build, WordPress site, Python automation, or QA testing..."
                          className="w-full bg-secondary/80 border border-line focus:border-primary px-3 py-2 text-[15px] sm:text-[13px] font-body text-ink focus:outline-none transition-colors resize-none"
                        />
                      </div>

                      {(submitError || activationNotice) && (
                        <div className="flex items-start gap-2 bg-secondary border border-primary/40 p-3 text-[12px] font-sans text-ink leading-relaxed">
                          <AlertCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="m-0">{submitError || activationNotice}</p>
                            <div className="mt-1.5 flex flex-wrap gap-3">
                              <a
                                href={buildWhatsAppUrl(formData)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary font-semibold underline underline-offset-2"
                              >
                                Send on WhatsApp ({CONTACT_PHONE_DISPLAY})
                              </a>
                              <a
                                href={buildMailtoUrl(formData)}
                                className="text-ink font-medium underline underline-offset-2"
                              >
                                Open Email App
                              </a>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="pt-1.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="btn-sharp-filled w-full py-3.5 text-center text-[12px] tracking-[0.12em] uppercase font-semibold bg-primary text-on-primary border-2 border-primary rounded-none shadow-sm transition-all duration-300 hover:bg-primary-hover hover:border-primary-hover cursor-pointer disabled:opacity-75"
                        >
                          {isSubmitting ? "Sending..." : "Send to Email"}
                        </button>
                        <a
                          href={buildWhatsAppUrl(formData)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-sharp w-full py-3.5 inline-flex items-center justify-center gap-2 text-[12px] tracking-[0.12em] uppercase font-semibold"
                        >
                          <WhatsAppIcon className="w-[15px] h-[15px] shrink-0" />
                          <span>Send via WhatsApp</span>
                        </a>
                      </div>

                      <p className="font-sans text-[10.5px] text-muted text-center tracking-[0.02em] pt-0.5 m-0">
                        Delivers directly to {CONTACT_EMAIL} or WhatsApp {CONTACT_PHONE_DISPLAY}
                      </p>
                    </form>
                  </div>
                ) : (
                  <div className="bg-white/95 backdrop-blur-md border border-line p-7 sm:p-8 shadow-[0_12px_40px_rgba(43,45,47,0.07)] max-w-[620px] w-full text-center">
                    <div className="w-13 h-13 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
                      <Check className="w-7 h-7" strokeWidth={2.5} />
                    </div>

                    <span className="font-sans text-[11px] sm:text-[12px] uppercase tracking-[0.18em] text-accent font-semibold block mb-1">
                      Request Sent
                    </span>

                    <h3 className="font-heading font-light text-[23px] sm:text-[28px] text-ink leading-tight mb-3">
                      Thanks for reaching out
                    </h3>

                    <p className="font-body font-light text-[13.5px] sm:text-[14.5px] text-body leading-[1.65] max-w-[480px] mx-auto mb-4">
                      Thank you, <strong className="font-medium text-ink">{formData.fullName || "there"}</strong>. Your project request has been sent to{" "}
                      <a href={`mailto:${CONTACT_EMAIL}`} className="text-ink underline">
                        {CONTACT_EMAIL}
                      </a>
                      . Want an even faster reply? Forward the same details to WhatsApp below.
                    </p>

                    {activationNotice && (
                      <p className="text-[12px] font-sans text-muted bg-secondary border border-line p-3 mb-4 max-w-[460px] mx-auto">
                        {activationNotice}
                      </p>
                    )}

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
                      <a
                        href={buildWhatsAppUrl(formData)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-sharp-filled inline-flex items-center justify-center gap-2 py-3.5 px-6 text-[12px] tracking-[0.12em] uppercase font-semibold"
                      >
                        <WhatsAppIcon className="w-[16px] h-[16px] shrink-0" color="#FFFFFF" />
                        <span>Also Send on WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCloseForm}
                        className="btn-sharp inline-block py-3.5 px-6 text-[12px] tracking-[0.12em] uppercase font-semibold cursor-pointer"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="sec9-media-right w-full h-full">
              <ImageReveal direction="down" delay={140} className="relative w-full aspect-[4/3] md:aspect-[4/3] lg:aspect-auto lg:h-full min-h-0 overflow-hidden mt-8 md:mt-0">
                <Image
                  src="/images/portfolio/service-qa.jpg"
                  alt="Clean QA and development workspace with tablet and cream linen notebook"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover block"
                  style={{ objectPosition: "50% 50%" }}
                />
                <div className="media-overlay" />
              </ImageReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
