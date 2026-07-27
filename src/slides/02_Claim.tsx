import { SlideShell } from "../deck/SlideShell";
import { useTheme } from "../ThemeContext";
import { Accent, Bullet, Rise, Stagger } from "../primitives";

/**
 * The "one idea" slide. Big claim, then at most three supports. If the claim
 * needs a paragraph, it isn't a claim yet.
 */
export function ClaimSlide() {
  const { T } = useTheme();
  return (
    <SlideShell kicker="The claim" title="One sentence someone could repeat back">
      <div style={{ position: "absolute", top: 220, left: 96, right: 96 }}>
        <Rise style={{ marginBottom: 44 }}>
          <div style={{ fontSize: 54, fontWeight: 700, color: T.white, lineHeight: 1.15 }}>
            The thing everyone assumed was <Accent color="accent">hard</Accent> is{" "}
            <Accent glow>cheap</Accent> if you change one assumption.
          </div>
        </Rise>

        <Stagger style={{ display: "flex", flexDirection: "column", gap: 20 }} delay={0.4}>
          <Rise>
            <Bullet>The assumption everyone shares</Bullet>
          </Rise>
          <Rise>
            <Bullet>Why it stopped being true</Bullet>
          </Rise>
          <Rise>
            <Bullet>What that buys you</Bullet>
          </Rise>
        </Stagger>
      </div>
    </SlideShell>
  );
}
