import { createFileRoute } from "@tanstack/react-router";

import worlds from "@/assets/five-worlds.webp";
import { Closing } from "@/components/site/Closing";
import { AGENTS } from "@/lib/agents";
import { pageMeta } from "@/lib/site";

export const Route = createFileRoute("/agents")({
  head: () => ({
    meta: pageMeta(
      "The five agents in ORIN",
      "Chief of Staff, Lead Researcher, Signal Analyst, Outreach Writer and CRM Manager: what each ORIN agent does, hands back and never does.",
    ),
  }),
  component: Agents,
});

function Agents() {
  return (
    <main>
      <header className="page-head wrap">
        <h1>Five specialists, one of them in charge</h1>
        <p>You can talk to any of them. Most days you will only talk to the first.</p>
      </header>
      <div className="worlds-banner">
        <img
          src={worlds}
          alt="Five ringed metal planets in a row: silver, blue, red, orange and violet"
          width={1792}
          height={1008}
        />
      </div>

      <div className="wrap roster">
        {AGENTS.map((agent) => (
          <section key={agent.id} id={agent.id}>
            <h2>{agent.name}</h2>
            <dl>
              <div>
                <dt>Does</dt>
                <dd>{agent.does}</dd>
              </div>
              <div>
                <dt>Hands back</dt>
                <dd>{agent.returns}</dd>
              </div>
              <div>
                <dt>Never</dt>
                <dd>{agent.never}</dd>
              </div>
            </dl>
          </section>
        ))}
      </div>

      <section className="section wrap head-split">
        <h2>Need a sixth? Make one</h2>
        <p>
          Write what a new agent is responsible for and pick its model. The Chief of Staff can brief
          it alongside the others. For each task, ORIN picks the few playbooks that fit from a
          library of 334.
        </p>
      </section>

      <Closing />
    </main>
  );
}
