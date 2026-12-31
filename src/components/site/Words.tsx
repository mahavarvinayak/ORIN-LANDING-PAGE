import { Fragment } from "react";

declare module "react" {
  interface CSSProperties {
    "--i"?: number;
    "--n"?: number;
  }
}

/** Splits a line into words so motion.css can bring them in one after another. */
export function Words({ text }: { text: string }) {
  const words = text.split(" ");
  return words.map((word, index) => (
    <Fragment key={`${word}-${index}`}>
      <span className="word" style={{ "--i": index, "--n": words.length }}>
        <span>{word}</span>
      </span>
      {index < words.length - 1 ? " " : null}
    </Fragment>
  ));
}
