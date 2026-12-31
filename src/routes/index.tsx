import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import heroFilm from "@/assets/hero-film.mp4";
import hero from "@/assets/hero.webp";
import approvalNarrow from "@/assets/screen-approval-narrow.webp";
import approval from "@/assets/screen-approval.webp";
import pipeline from "@/assets/screen-pipeline.webp";
import world from "@/assets/world-chief.webp";
import worldFilm from "@/assets/world-film.mp4";
import { Closing } from "@/components/site/Closing";
import { Film, FilmToggle } from "@/components/site/Film";
import { Screen } from "@/components/site/Screen";
import { Words } from "@/components/site/Words";
import { AGENTS } from "@/lib/agents";
import { pageMeta } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(
      "ORIN, the sales team inside your computer",
      "ORIN is a Windows app with five AI agents and a built-in CRM. It finds buyers, checks their email, drafts the first message and waits for your approval.",
    ),
    links: [{ rel: "preload", as: "image", href: hero, fetchPriority: "high" }],
  }),
  component: Home,
});

const PROVIDERS = [
  "Claude",
  "Codex",
  "Gemini",
  "OpenCode",
  "Grok",
  "Mistral",
  "Groq",
  "any OpenAI-compatible API",
];

function Home() {
  const [paused, setPaused] = useState(false);
  const toggle = () => setPaused((value) => !value);

  return (
    <main>
      <section className="hero">
        <div className="hero-picture">
          <img
            src={hero}
            alt="A chrome planet with a silver ring, lit from one side"
            width={1792}
            height={1008}
            fetchPriority="high"
          />
          <Film src={heroFilm} paused={paused} />
        </div>
        <FilmToggle paused={paused} onToggle={toggle} />
        <div className="wrap hero-copy">
          <h1>
            <Words text="The sales team inside your computer" />
          </h1>
          <p>Five AI agents find your buyers, draft the email and wait for your yes.</p>
          <div className="actions">
            <Link to="/request-access" className="btn">
              Request access
            </Link>
            <Link to="/product" className="btn btn-quiet">
              See the product
            </Link>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="head-split">
          <h2>Every company comes with a reason to write now</h2>
          <p>
            ORIN’s pipeline shows what changed at each company, how well it fits your ideal customer
            and where the conversation stands.
          </p>
        </div>
        <Screen
          src={pipeline}
          alt="ORIN’s pipeline: companies listed with their stage, the reason to write now and a fit score"
          width={2000}
          height={1250}
          caption="ORIN on Windows, filled with sample companies."
        />
      </section>

      <section aria-label="The five agents" className="worlds">
        <div className="worlds-stage">
          <div className="worlds-camera">
            <img src={world} alt="" width={1792} height={1008} loading="lazy" decoding="async" />
            <Film src={worldFilm} paused={paused} />
          </div>
        </div>
        {AGENTS.map((agent) => (
          <article key={agent.id} className="world" data-agent={agent.id}>
            <div className="world-tint" />
            <div className="world-window">
              <div className="world-shot">
                <div className="wrap world-copy">
                  <h2>{agent.name}</h2>
                  <p>{agent.line}</p>
                </div>
              </div>
            </div>
          </article>
        ))}
        <FilmToggle paused={paused} onToggle={toggle} />
      </section>

      <section className="section approval">
        <div className="wrap">
          <h2 className="statement lit">
            <Words text="The agents write. You read it, change it, and decide if it goes." />
          </h2>
        </div>
        <Screen
          className="screen-wide"
          src={approval}
          narrowSrc={approvalNarrow}
          alt="ORIN’s outbox: one email to Chen Wei is marked Pending human approval, while others are sent"
          width={2000}
          height={526}
          caption="Chen’s email stays where it is until you approve it."
        />
      </section>

      <section className="section wrap">
        <h2>Your pipeline is a file on your own PC</h2>
        <div className="ledger">
          <div>
            <h3>Stays with you</h3>
            <ul>
              <li>Companies, contacts and deals</li>
              <li>Agent conversations and memory</li>
              <li>Your ideal customer profile</li>
            </ul>
          </div>
          <div>
            <h3>Goes out when it is needed</h3>
            <ul>
              <li>What an agent asks the AI provider you chose</li>
              <li>Searches of the public web and LinkedIn</li>
              <li>The emails you approve</li>
            </ul>
          </div>
        </div>
        <Link to="/security" className="text-link">
          Read exactly where your data goes
        </Link>
      </section>

      <section className="section wrap providers">
        <h2>Bring the AI you already pay for</h2>
        <p className="provider-line lit">
          <Words text={`${PROVIDERS.join(", ")}.`} />
        </p>
        <p>
          Give each agent its own model: a strong one for research, a cheaper one for housekeeping.
        </p>
      </section>

      <Closing />
    </main>
  );
}
