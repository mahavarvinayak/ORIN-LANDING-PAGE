import { createFileRoute, Link } from "@tanstack/react-router";

import { CONTACT_EMAIL, PI_LAB_URL, pageMeta } from "@/lib/site";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: pageMeta(
      "Terms for ORIN",
      "The terms for using the ORIN website and requesting access to the ORIN desktop app.",
    ),
  }),
  component: Terms,
});

function Terms() {
  return (
    <main className="wrap prose">
      <h1>Terms</h1>
      <p>Last updated 31 December 2026</p>
      <p>
        These terms cover this website, run by <a href={PI_LAB_URL}>THE PI LAB</a>. The desktop app
        has its own written agreement, which you receive with access.
      </p>
      <h2>Requesting access</h2>
      <p>
        Sending the form is a request, not a purchase. It does not oblige you to buy anything, or us
        to give access.
      </p>
      <h2>Who owns ORIN</h2>
      <p>
        ORIN, its name, design and code belong to Vinayak Mahavar. Nothing on this website gives you
        permission to copy, resell or take apart the software.
      </p>
      <h2>Using ORIN responsibly</h2>
      <p>
        You are responsible for the people you contact and the messages you approve, including the
        email, privacy and marketing laws that apply to you and to them, and the rules of any
        service you connect.
      </p>
      <h2>What we do not promise</h2>
      <p>
        This website is provided as it is. Screens show sample companies, and ORIN does not
        guarantee a number of leads, replies or sales.
      </p>
      <h2>Questions</h2>
      <p>
        Write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. For how we handle your
        details, read the <Link to="/privacy">privacy page</Link>.
      </p>
    </main>
  );
}
