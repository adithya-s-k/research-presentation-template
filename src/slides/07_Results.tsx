import { SlideShell } from "../deck/SlideShell";
import { useTheme } from "../ThemeContext";
import { Rise, Stagger, Stat } from "../primitives";

/**
 * Results. Three numbers maximum — an audience can hold three. Put the
 * comparison baseline next to each one or the number means nothing.
 */
export function ResultsSlide() {
  const { T } = useTheme();
  const stats = [
    { value: "+18.4", label: "points over baseline" },
    { value: "3.2×", label: "faster to train" },
    { value: "0.91", label: "held-out agreement" },
  ];

  return (
    <SlideShell kicker="Results" title="Three numbers, each with a baseline">
      <Stagger
        style={{
          position: "absolute",
          top: 250,
          left: 96,
          right: 96,
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 40,
        }}
      >
        {stats.map((s, i) => (
          <Rise key={s.label}>
            <Stat
              value={s.value}
              label={s.label}
              color={i === 0 ? T.accent2 : T.white}
              size={i === 0 ? 92 : 76}
            />
          </Rise>
        ))}
      </Stagger>

      <Rise style={{ position: "absolute", bottom: 96, left: 96, right: 96 }}>
        <div style={{ fontSize: 21, color: T.textDim, lineHeight: 1.5, textAlign: "center" }}>
          Say the honest caveat out loud here — the one a reviewer would raise.
        </div>
      </Rise>
    </SlideShell>
  );
}
