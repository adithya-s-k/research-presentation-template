import { SlideShell } from "../deck/SlideShell";
import { Quote, Rise } from "../primitives";

/** A pull quote — a reviewer's objection, a user's reaction, a line from a paper. */
export function QuoteSlide() {
  return (
    <SlideShell kicker="Objection" title="Steelman the strongest counter-argument">
      <Rise style={{ position: "absolute", top: 250, left: 120, right: 120 }}>
        <Quote cite="the reviewer you should worry about">
          If this were as easy as they claim, someone would already have done it.
        </Quote>
      </Rise>
    </SlideShell>
  );
}
