import { createFileRoute } from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { AuroraBackground } from "@/components/portfolio/Background";
import { GlowCursor, ScrollProgress } from "@/components/portfolio/Chrome";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/lib/portfolio-data";
import { Analytics } from "@vercel/analytics/next"

const Skills = lazy(() => import("@/components/portfolio/Skills").then((m) => ({ default: m.Skills })));
const Experience = lazy(() =>
  import("@/components/portfolio/Experience").then((m) => ({ default: m.Experience })),
);
const Projects = lazy(() =>
  import("@/components/portfolio/Projects").then((m) => ({ default: m.Projects })),
);
const Education = lazy(() =>
  import("@/components/portfolio/Education").then((m) => ({ default: m.Education })),
);
const Achievements = lazy(() =>
  import("@/components/portfolio/Achievements").then((m) => ({ default: m.Achievements })),
);
const TechMarquee = lazy(() =>
  import("@/components/portfolio/TechMarquee").then((m) => ({ default: m.TechMarquee })),
);
const GitHubSection = lazy(() =>
  import("@/components/portfolio/GitHubSection").then((m) => ({ default: m.GitHubSection })),
);
const Contact = lazy(() =>
  import("@/components/portfolio/Contact").then((m) => ({ default: m.Contact })),
);
const Footer = lazy(() => import("@/components/portfolio/Footer").then((m) => ({ default: m.Footer })));

const TITLE = "Nishant Anand";
const DESCRIPTION =
  "Portfolio of Nishant Anand, a full stack developer and AI/ML enthusiast in Bengaluru. Zeta graduate intern, BMSCE CS undergrad (8.61 CGPA), builder of Textify, AutoList and TrueScan.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Nishant Anand",
          jobTitle: "Full Stack Developer",
          email: `mailto:${EMAIL}`,
          address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
          alumniOf: "BMS College of Engineering",
          sameAs: [GITHUB_URL, LINKEDIN_URL],
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <>
      <AuroraBackground />
      <ScrollProgress />
      <GlowCursor />
      <Nav />
      <main>
        <Hero />
        <About />
        <Suspense fallback={<div className="h-32" />}>
          <Skills />
          <Experience />
          <Projects />
          <TechMarquee />
          <Education />
          <Achievements />
          <GitHubSection />
          <Contact />
          <Footer />
        </Suspense>
      </main>
      <Analytics />
    </>
  );
}
