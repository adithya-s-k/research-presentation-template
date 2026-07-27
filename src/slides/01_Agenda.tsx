import { SlideShell } from "../deck/SlideShell";
import { useTheme } from "../ThemeContext";
import { MONO } from "../themes";
import { Rise, Stagger } from "../primitives";

// House style: 3–5 items, no sub-bullets. If you need six, you need two slides.
const ITEMS = [
  { n: "01", label: "The problem", note: "why anyone should care" },
  { n: "02", label: "Our approach", note: "the one idea to remember" },
  { n: "03", label: "Results", note: "the number that moved" },
  { n: "04", label: "What's next", note: "the honest limitations" },
];

export function AgendaSlide() {
  const { T } = useTheme();
  return (
    <SlideShell kicker="Agenda" title="Where this is going">
      <Stagger
        style={{
          position: "absolute",
          top: 210,
          left: 96,
          right: 96,
          display: "flex",
          flexDirection: "column",
          gap: 26,
        }}
      >
        {ITEMS.map((it) => (
          <Rise key={it.n}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 26 }}>
              <span
                style={{
                  fontFamily: MONO,
                  fontSize: 30,
                  fontWeight: 800,
                  color: T.accent,
                  minWidth: 56,
                }}
              >
                {it.n}
              </span>
              <span style={{ fontSize: 38, color: T.white, fontWeight: 700 }}>{it.label}</span>
              <span style={{ fontSize: 24, color: T.textDim }}>{it.note}</span>
            </div>
          </Rise>
        ))}
      </Stagger>
    </SlideShell>
  );
}
