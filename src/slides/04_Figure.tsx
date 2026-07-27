import { SlideShell } from "../deck/SlideShell";
import { useTheme } from "../ThemeContext";
import { MONO } from "../themes";
import { Rise, Stagger } from "../primitives";

/**
 * A figure slide. This one draws its own inline SVG so the template has no
 * binary assets — swap it for <Figure src={...} /> with an import from
 * src/assets/, or drop in an <Embed> for a live D3 fragment.
 *
 * Rule of thumb: one figure, one takeaway, stated in the title.
 */
export function FigureSlide() {
  const { T, glow } = useTheme();
  const pts = [12, 26, 22, 41, 58, 55, 74, 88];
  const W = 760;
  const H = 300;
  const x = (i: number) => (i / (pts.length - 1)) * W;
  const y = (v: number) => H - (v / 100) * H;
  const path = pts.map((v, i) => `${i === 0 ? "M" : "L"} ${x(i)} ${y(v)}`).join(" ");

  return (
    <SlideShell kicker="Evidence" title="State the takeaway in the title, not the caption">
      <div
        style={{
          position: "absolute",
          top: 200,
          left: 96,
          right: 96,
          display: "grid",
          gridTemplateColumns: "1.6fr 1fr",
          gap: 56,
          alignItems: "center",
        }}
      >
        <Rise>
          <svg width={W} height={H + 40} style={{ overflow: "visible" }}>
            {[0, 0.25, 0.5, 0.75, 1].map((f) => (
              <line
                key={f}
                x1={0}
                x2={W}
                y1={H * f}
                y2={H * f}
                stroke={T.border}
                strokeWidth={1}
                opacity={0.6}
              />
            ))}
            <path
              d={path}
              fill="none"
              stroke={T.accent2}
              strokeWidth={4}
              strokeLinecap="round"
              style={{ filter: `drop-shadow(${glow.accent2})` }}
            />
            {pts.map((v, i) => (
              <circle key={i} cx={x(i)} cy={y(v)} r={5} fill={T.accent2} />
            ))}
            <text x={0} y={H + 30} fill={T.textDim} fontSize={16} fontFamily={MONO}>
              training steps →
            </text>
          </svg>
        </Rise>

        <Stagger style={{ display: "flex", flexDirection: "column", gap: 18 }} delay={0.35}>
          <Rise>
            <div style={{ fontSize: 30, color: T.white, fontWeight: 700 }}>What to look at</div>
          </Rise>
          <Rise>
            <div style={{ fontSize: 22, color: T.textMuted, lineHeight: 1.45 }}>
              Point at the one feature of the plot that matters. Say what would have
              falsified it.
            </div>
          </Rise>
          <Rise>
            <div style={{ fontSize: 18, color: T.textDim, fontFamily: MONO, lineHeight: 1.5 }}>
              n = 3 seeds · shaded = ±1σ
            </div>
          </Rise>
        </Stagger>
      </div>
    </SlideShell>
  );
}
