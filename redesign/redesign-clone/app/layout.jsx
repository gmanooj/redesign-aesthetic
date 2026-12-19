import { Cormorant_Infant, Mulish } from "next/font/google";
import localFont from "next/font/local";
import { SITE_URL } from "@/lib/site";
import SmoothScroll from "@/components/common/SmoothScroll";
import ScrollToTop from "@/components/common/ScrollToTop";
import "./globals.css";
import "./fluid-engine.css";
import "lenis/dist/lenis.css";

const cormorant = Cormorant_Infant({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-heading",
});

const mulish = Mulish({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
});

const weddingDay = localFont({
  src: "../public/WeddingdayPersonalUseRegular-1Gvo0.ttf",
  variable: "--font-wedding-day",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Manooj | Software Developer & QA Automation Engineer",
  description:
    "Software Developer & QA Automation Engineer with 3+ years of experience building scalable web applications, WordPress websites, Python automation & AI workflows, and Selenium/Cucumber test suites.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Manooj | Software Developer & QA Automation Engineer",
    description:
      "3+ years of experience in full-stack development (Python/Flask, React, Next.js, SQL/Firebase), WordPress, automation/AI, and QA testing.",
    type: "website",
    url: SITE_URL,
    siteName: "Manooj — Software Developer & QA Automation Engineer",
    images: [
      {
        url: `${SITE_URL}/images/profile/manooj-og.jpg`,
        width: 800,
        height: 1000,
        type: "image/jpeg",
        alt: "Manooj — Software Developer & QA Automation Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Manooj | Software Developer & QA Automation Engineer",
    description:
      "3+ years of experience in full-stack development, WordPress, automation/AI, and QA testing.",
    images: [
      {
        url: `${SITE_URL}/images/profile/manooj-og.jpg`,
        width: 800,
        height: 1000,
        type: "image/jpeg",
        alt: "Manooj — Software Developer & QA Automation Engineer",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Manooj",
      jobTitle: "Software Developer & QA Automation Engineer",
      url: SITE_URL,
      image: `${SITE_URL}/images/profile/manooj-og.jpg`,
      email: "mailto:gmanooj1@gmail.com",
      telephone: "+91-6380866053",
      sameAs: ["https://github.com/gmanooj", "https://manooj-portfolio-1921.web.app/"],
      description:
        "Software Developer & QA Automation Engineer with 3+ years of experience designing, building, and testing scalable web applications, backend systems, WordPress websites, and automation workflows.",
      knowsAbout: [
        "Python",
        "Flask",
        "React.js",
        "Next.js",
        "JavaScript",
        "SQL",
        "Firebase",
        "WordPress",
        "Selenium",
        "Cucumber",
        "PyAutoGUI",
        "XPath",
        "Chatbots",
        "Voice-Enabled Interfaces",
        "QA Automation",
      ],
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${mulish.variable} ${weddingDay.variable}`}>
      <head>
        <meta
          property="og:title"
          content="Manooj | Software Developer & QA Automation Engineer"
        />
        <meta
          property="og:description"
          content="3+ years of experience in full-stack development (Python/Flask, React, Next.js, SQL/Firebase), WordPress, automation/AI, and QA testing."
        />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Manooj — Software Developer & QA Automation Engineer" />
        <meta property="og:image" content={`${SITE_URL}/images/profile/manooj-og.jpg`} />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:alt" content="Manooj — Software Developer & QA Automation Engineer" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Manooj | Software Developer & QA Automation Engineer"
        />
        <meta
          name="twitter:description"
          content="3+ years of experience in full-stack development, WordPress, automation/AI, and QA testing."
        />
        <meta name="twitter:image" content={`${SITE_URL}/images/profile/manooj-og.jpg`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof window !== 'undefined') {
                if ('scrollRestoration' in history) {
                  history.scrollRestoration = 'manual';
                }
                window.scrollTo(0, 0);
              }
            `,
          }}
        />
      </head>
      <body className="bg-surface text-ink">
        <SmoothScroll>
          {children}
          <ScrollToTop />
        </SmoothScroll>
      </body>
    </html>
  );
}
