import { createFileRoute, Link } from "@tanstack/react-router";

import { CONTACT_EMAIL, PI_LAB_URL, pageMeta } from "@/lib/site";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: pageMeta(
      "Privacy at ORIN",
      "What the ORIN website collects when you request access, why, who sees it and how to have it deleted.",
    ),
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <main className="wrap prose">
      <h1>Privacy</h1>
      <p>Last updated 31 December 2026</p>
      <p>
        ORIN is made by <a href={PI_LAB_URL}>THE PI LAB</a>. This page covers this website. For the
        desktop app, see <Link to="/security">where your data goes</Link>.
      </p>
      <h2>What we collect</h2>
      <p>
        When you request access, we store your name, work email, company and anything you write in
        the message, along with the time you sent it. You do not need an account to use this
        website.
      </p>
      <h2>Why we use it</h2>
      <p>To answer your request and talk with you about ORIN.</p>
      <h2>Who sees it</h2>
      <p>
        The people at THE PI LAB who handle requests, and the hosting and email services that run
        this website for us.
      </p>
      <p>
        The About page shows THE PI LAB’s own website inside it. Opening that page connects your
        browser to thepilab.in.
      </p>
      <h2>Fonts</h2>
      <p>
        This website serves its typefaces from its own address, so your browser does not contact
        Google to fetch them.
      </p>
      <h2>See, correct or delete your details</h2>
      <p>
        Write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> from the address you used,
        and tell us what you need.
      </p>
    </main>
  );
}
