import { createFileRoute } from "@tanstack/react-router";

import agentsScreen from "@/assets/screen-agents.webp";
import board from "@/assets/screen-board.webp";
import outbox from "@/assets/screen-outbox.webp";
import people from "@/assets/screen-people.webp";
import { Closing } from "@/components/site/Closing";
import { Screen } from "@/components/site/Screen";
import { pageMeta } from "@/lib/site";

export const Route = createFileRoute("/product")({
  head: () => ({
    meta: pageMeta(
      "What ORIN does, screen by screen",
      "See ORIN's real screens: give a goal in chat, check each contact's email status, move deals through the pipeline and approve outreach before it is sent.",
    ),
  }),
  component: Product,
});

const STATUSES = [
  ["Mailbox checked", "The mail server accepted this exact address."],
  ["Domain only", "The company receives email, but this inbox is not confirmed."],
  ["Unverified", "Nobody has checked it yet."],
  ["Disposable", "A throwaway address. Leave it alone."],
  ["No MX record", "The domain does not receive email."],
] as const;

const SETUP = [
  [
    "Describe your buyer",
    "Industries, roles, company sizes, places and the events that make them buy.",
  ],
  ["Choose your AI", "Connect a provider you already use and pick a model."],
  [
    "Connect LinkedIn, if you want",
    "ORIN reads profiles and companies. It never posts or messages.",
  ],
  ["Connect your email, if you want", "Gmail, Outlook or any SMTP and IMAP account."],
] as const;

function Product() {
  return (
    <main>
      <header className="page-head wrap">
        <h1>One window, from first search to first reply</h1>
        <p>
          These are screens from the app itself, filled with sample companies. ORIN runs on Windows
          10 and 11.
        </p>
      </header>

      <section className="wrap section-first">
        <Screen
          src={agentsScreen}
          alt="ORIN’s chat screen, with five agents on the left and a goal typed to the Chief of Staff"
          width={2000}
          height={1250}
        />
        <div className="note-row">
          <h2>Start with a sentence</h2>
          <p>
            Tell the Chief of Staff what you are after. It hands the work to the other agents, and
            each one keeps its own conversations and memory. You can add agents of your own.
          </p>
        </div>
      </section>

      <section className="section wrap">
        <div className="head-split">
          <h2>Know which addresses are real</h2>
          <p>
            Every contact carries the result of its email check, so a guess never looks like a fact.
          </p>
        </div>
        <Screen
          src={people}
          alt="ORIN’s people list, with an email status beside every contact"
          width={2000}
          height={1250}
        />
        <dl className="facts">
          {STATUSES.map(([name, meaning]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{meaning}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section">
        <div className="wrap head-split">
          <h2>Move deals from signal to reply</h2>
          <p>
            Work the pipeline as a table or a board, save the views you use, and take it all out as
            a CSV whenever you like.
          </p>
        </div>
        <Screen
          className="screen-wide"
          src={board}
          alt="ORIN’s pipeline as a board, with columns from Signal to Replied"
          width={2300}
          height={770}
        />
      </section>

      <section className="section wrap">
        <div className="head-split">
          <h2>Approve, schedule and see what came back</h2>
          <p>
            Campaigns space emails out and stop at the daily limit you set. Replies land in the same
            app, next to the deal.
          </p>
        </div>
        <Screen
          src={outbox}
          alt="ORIN’s outbox, with sent, draft and pending messages and an approval queue"
          width={2000}
          height={1250}
        />
      </section>

      <section className="section wrap setup">
        <h2>Four things to set up</h2>
        <ol>
          {SETUP.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <Closing />
    </main>
  );
}
