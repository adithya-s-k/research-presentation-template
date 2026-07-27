import { SlideShell } from "../deck/SlideShell";
import { useTheme } from "../ThemeContext";
import { MONO } from "../themes";
import { Bullet, Panel, Rise, Stagger } from "../primitives";

/** Two columns, before vs after. The asymmetry should be visible from the back. */
export function ComparisonSlide() {
  const { T } = useTheme();
  const columns = [
    {
      head: "The usual way",
      accent: T.border,
      items: ["Costs a week per instance", "Breaks when the input shifts", "Nobody can reproduce it"],
    },
    {
      head: "Ours",
      accent: T.accent2,
      items: ["Minutes, not days", "Degrades gracefully", "One command to rerun"],
    },
  ];

  return (
    <SlideShell kicker="Comparison" title="Same task, two ways">
      <Stagger
        style={{
          position: "absolute",
          top: 205,
          left: 96,
          right: 96,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 40,
        }}
      >
        {columns.map((c) => (
          <Rise key={c.head}>
            <Panel accent={c.accent} glow={c.accent === T.accent2} style={{ padding: "30px 32px" }}>
              <div
                style={{
                  fontFamily: MONO,
                  fontSize: 20,
                  letterSpacing: 3,
                  textTransform: "uppercase",
                  color: c.accent === T.accent2 ? T.accent2 : T.textDim,
                  marginBottom: 24,
                }}
              >
                {c.head}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                {c.items.map((it) => (
                  <Bullet
                    key={it}
                    size={26}
                    marker={c.accent === T.accent2 ? "▸" : "·"}
                    markerColor={c.accent === T.accent2 ? T.accent2 : T.textDim}
                  >
                    {it}
                  </Bullet>
                ))}
              </div>
            </Panel>
          </Rise>
        ))}
      </Stagger>
    </SlideShell>
  );
}
