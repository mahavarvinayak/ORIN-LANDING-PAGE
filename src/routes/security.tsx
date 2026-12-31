import { createFileRoute, Link } from "@tanstack/react-router";

import { Closing } from "@/components/site/Closing";
import { pageMeta } from "@/lib/site";

export const Route = createFileRoute("/security")({
  head: () => ({
    meta: pageMeta(
      "Where your data goes in ORIN",
      "ORIN keeps your CRM, conversations and customer profile on your own Windows PC. See exactly what leaves it, when, and who receives it.",
    ),
  }),
  component: Security,
});

const LEAVES = [
  [
    "A task for an agent",
    "The AI provider you connected",
    "The instruction and the records that task needs, under your own account with them.",
  ],
  ["Research", "Public websites, job boards and LinkedIn", "Search terms and page visits."],
  ["An email check", "The recipient’s mail server", "The address being checked."],
  ["An email you approve", "Your email account and the recipient", "The message."],
  [
    "Activation and one-click email sign-in",
    "ORIN’s own server",
    "Your access key and an ID for your PC.",
  ],
] as const;

function Security() {
  return (
    <main>
      <header className="page-head wrap">
        <h1>Your customer list stays on your PC</h1>
        <p>
          ORIN works on your computer, not in a shared web account. It still needs the internet for
          AI, research and email, so here is every case where something leaves.
        </p>
      </header>

      <section className="wrap section-first">
        <h2>What leaves, and who gets it</h2>
        <table className="leaves">
          <thead>
            <tr>
              <th scope="col">When</th>
              <th scope="col">Who receives it</th>
              <th scope="col">What they get</th>
            </tr>
          </thead>
          <tbody>
            {LEAVES.map(([when, who, what]) => (
              <tr key={when}>
                <th scope="row">{when}</th>
                <td>{who}</td>
                <td>{what}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="section wrap pairs">
        <div>
          <h2>What you keep</h2>
          <p>
            Your CRM is a database file on your own disk. Uninstalling ORIN removes its tools and
            settings, and leaves your CRM records and conversations in place.
          </p>
        </div>
        <div>
          <h2>What it locks away</h2>
          <p>
            Email account passwords are stored encrypted on your PC. ORIN never shows them again in
            the app, in a chat or to an agent.
          </p>
        </div>
      </section>

      <section className="section wrap">
        <p className="statement">
          LinkedIn is read-only. ORIN writes the note, and you paste it yourself.
        </p>
        <p className="after-statement">
          For this website’s own form, read the{" "}
          <Link to="/privacy" className="inline-link">
            privacy page
          </Link>
          .
        </p>
      </section>

      <Closing />
    </main>
  );
}
