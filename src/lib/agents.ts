export interface Agent {
  id: string;
  name: string;
  line: string;
  does: string;
  returns: string;
  never: string;
}

/** ORIN's five starter agents, described from the instructions that ship in the desktop app. */
export const AGENTS: readonly Agent[] = [
  {
    id: "chief-of-staff",
    name: "Chief of Staff",
    line: "You say what you want. It briefs the other four and brings back one answer.",
    does: "Splits your goal into jobs, gives each to the right specialist and tracks what is still open.",
    returns: "One consolidated answer, and a question only when a decision is yours.",
    never: "Claims a teammate has finished before the result arrives.",
  },
  {
    id: "lead-researcher",
    name: "Lead Researcher",
    line: "It finds companies and the people who decide, and keeps the link that proves it.",
    does: "Searches company sites, job boards and LinkedIn, then looks up and checks business email addresses.",
    returns:
      "Up to nine researched leads a batch, with sources, confidence and the gaps still open.",
    never: "Invents a name, a link or an email address to fill a row.",
  },
  {
    id: "signal-analyst",
    name: "Signal Analyst",
    line: "It scores every lead against your ideal customer and says who to write to first.",
    does: "Ranks companies by fit and by what changed recently, such as hiring or a new site.",
    returns: "A ranked table, with what raised or lowered each score.",
    never: "Rounds weak evidence up. Weak is marked as weak.",
  },
  {
    id: "outreach-writer",
    name: "Outreach Writer",
    line: "It writes one short email per person, starting from something true about them.",
    does: "Drafts an email of 40 to 70 words, and a LinkedIn note for you to paste yourself.",
    returns: "A draft in your outbox, waiting for you to read it.",
    never: "Sends or queues anything on LinkedIn.",
  },
  {
    id: "crm-manager",
    name: "CRM Manager",
    line: "It keeps the pipeline clean: right stage, no duplicates, every touch on record.",
    does: "Merges duplicates, fixes stages and archives stale records.",
    returns: "A short summary of what it changed and what needs you.",
    never: "Makes up a contact, a stage change or a deal value.",
  },
];
