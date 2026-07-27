import { TitleSlide } from "./00_Title";
import { AgendaSlide } from "./01_Agenda";
import { ClaimSlide } from "./02_Claim";
import { DividerSlide } from "./03_Divider";
import { FigureSlide } from "./04_Figure";
import { CodeSlide } from "./05_Code";
import { ComparisonSlide } from "./06_Comparison";
import { ResultsSlide } from "./07_Results";
import { QuoteSlide } from "./08_Quote";
import { EndSlide } from "./09_End";
import type { Slide } from "./types";

export type { Slide } from "./types";

/**
 * THE DECK. Order here is the order on screen — the drawer, the progress bar,
 * the keyboard nav and both exports all derive from this array. Add a slide by
 * creating src/slides/NN_Name.tsx and adding one line here.
 */
export const slides: Slide[] = [
  { id: "title", title: "Title", component: TitleSlide, bare: true },
  { id: "agenda", title: "Agenda", component: AgendaSlide },
  { id: "claim", title: "The claim", component: ClaimSlide },
  { id: "divider", title: "Section divider", component: DividerSlide, bare: true },
  { id: "figure", title: "A figure", component: FigureSlide },
  { id: "code", title: "Code", component: CodeSlide },
  { id: "comparison", title: "Comparison", component: ComparisonSlide },
  { id: "results", title: "Results", component: ResultsSlide },
  { id: "quote", title: "Quote", component: QuoteSlide },
  { id: "end", title: "Thank you", component: EndSlide, bare: true },
];

// Content slides are numbered 01, 02, … for the SlideShell kicker; bare slides
// (title, dividers, end) don't consume a number. Insert freely — the numbering
// re-derives itself.
let n = 0;
for (const s of slides) {
  if (!s.bare) s.section = ++n;
}
