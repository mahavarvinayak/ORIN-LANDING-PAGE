import { createFileRoute } from "@tanstack/react-router";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CONTACT_EMAIL, pageMeta } from "@/lib/site";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: pageMeta(
      "Questions about ORIN",
      "How to get ORIN, what it needs to run, which AI it works with, what it does on LinkedIn and what happens to your data.",
    ),
  }),
  component: Faq,
});

const QUESTIONS = [
  [
    "How do I get ORIN?",
    "Send the request form with a line about who you sell to. We reply by email with the next step.",
  ],
  ["What does it run on?", "A PC with 64-bit Windows 10 or 11, and an internet connection."],
  [
    "Is ORIN an AI model?",
    "No. ORIN runs the agents, the research tools and the CRM. The thinking comes from an AI provider you connect, such as Claude, Codex or Gemini.",
  ],
  [
    "Do I pay the AI provider separately?",
    "Yes. You use your own account with them, so their charges go to you directly.",
  ],
  [
    "Will it send emails without asking me?",
    "Drafts wait for your approval. The Chief of Staff is the only agent that can send, and it does so when you tell it to.",
  ],
  [
    "Does it message people on LinkedIn?",
    "No. ORIN can read LinkedIn when you connect it. It writes connection notes for you to copy and send yourself.",
  ],
  [
    "Can I bring my existing leads?",
    "Yes. Import companies and people from a CSV file, and export everything the same way.",
  ],
  [
    "Does it work offline?",
    "You can open your CRM without a connection. The agents, research and email need the internet.",
  ],
  [
    "What happens to my data if I uninstall?",
    "Your CRM records and conversations stay on your PC. ORIN removes its own tools and settings.",
  ],
] as const;

function Faq() {
  return (
    <main className="wrap faq">
      <header className="page-head">
        <h1>Questions people ask first</h1>
        <p>
          Something else? Write to{" "}
          <a className="inline-link" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </header>
      <Accordion type="multiple" className="faq-list">
        {QUESTIONS.map(([question, answer]) => (
          <AccordionItem key={question} value={question}>
            <AccordionTrigger className="faq-trigger">{question}</AccordionTrigger>
            <AccordionContent className="faq-answer">{answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </main>
  );
}
