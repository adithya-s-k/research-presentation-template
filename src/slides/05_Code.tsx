import { SlideShell } from "../deck/SlideShell";
import { CodeBlock } from "../primitives/CodeBlock";
import { Rise } from "../primitives";

const SNIPPET = `# the whole method, in the smallest honest form
def step(state, action):
    obs, reward = env.apply(action)      # <- the only line that changed
    return obs, reward, env.done`;

/**
 * A code slide. Keep it to ~8 lines and highlight the line you'll talk about —
 * nobody reads a screenful of code while you're speaking.
 */
export function CodeSlide() {
  return (
    <SlideShell kicker="Method" title="Show the smallest honest version">
      <div style={{ position: "absolute", top: 210, left: 96, right: 96 }}>
        <Rise>
          <CodeBlock code={SNIPPET} language="python" highlight={[3]} fontSize={26} />
        </Rise>
      </div>
    </SlideShell>
  );
}
