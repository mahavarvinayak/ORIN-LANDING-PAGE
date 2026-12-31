import { createFileRoute } from "@tanstack/react-router";

import { Closing } from "@/components/site/Closing";
import { PI_LAB_URL, pageMeta } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: pageMeta(
      "ORIN is made by THE PI LAB",
      "ORIN comes from THE PI LAB, a technology and AI engineering studio that builds custom software, AI systems and automation for businesses.",
    ),
  }),
  component: About,
});

// thepilab.in reads its own cookies and stays on its loading screen without allow-same-origin.
// That pair of permissions is only unsafe for a page on this site's own address, and it is not.
const EMBED_SANDBOX = "allow-scripts allow-same-origin";

function About() {
  return (
    <main>
      <header className="page-head wrap">
        <h1>Made by THE PI LAB</h1>
        <p>
          THE PI LAB is a technology and AI engineering studio. It builds custom software, AI
          systems and automation around how a business already works.
        </p>
      </header>

      <section className="wrap section-first">
        <div className="embed">
          <iframe
            src={PI_LAB_URL}
            title="THE PI LAB website"
            loading="lazy"
            tabIndex={-1}
            sandbox={EMBED_SANDBOX}
            referrerPolicy="strict-origin-when-cross-origin"
          />
          <a href={PI_LAB_URL} className="embed-link" aria-label="Visit THE PI LAB website" />
        </div>
        <a href={PI_LAB_URL} className="btn btn-quiet embed-action">
          Visit THE PI LAB
        </a>
      </section>

      <section className="section wrap">
        <p className="statement">
          The studio builds software around how a business works. ORIN does that for the work of
          finding customers.
        </p>
      </section>

      <Closing />
    </main>
  );
}
