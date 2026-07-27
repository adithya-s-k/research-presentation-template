# Example — RL Environments 101

A real conference talk: **"RL Environments 101: From 'What Is an Env?' to
Training Your Own"** by Adithya S Kolavi. 68 slides, given as-is. This is the
deck the template was extracted from, kept here as working code so you can run
it, read it, and lift whatever you need.

- **Live deck:** https://adithyask-rl-environments-101-slides.static.hf.space
- **Space:** https://huggingface.co/spaces/AdithyaSK/rl-environments-101-slides
- **Source repo (talk + notebooks + envs):** https://github.com/adithya-s-k/RL_Envs_101

## Run it

From the repo root:

```bash
DECK=rl-environments-101 npm run dev       # http://localhost:5173
DECK=rl-environments-101 npm run export    # PPTX + PDF -> export/
```

It uses the same `src/deck`, `src/primitives` and `src/themes` as your own deck —
only the slide registry changes. That's the point: everything here is reachable
from a deck you write yourself.

## Worth stealing

| Where | Pattern |
| --- | --- |
| `components/CartPole.tsx` | A live simulation running inside a slide (physics + SVG, no dependencies) |
| `components/Embed.tsx` | Self-contained D3/HTML fragments in a themed `srcDoc` iframe — the palette is passed in as CSS vars |
| `components/CodeBlock.tsx` | Code with emphasis spans and per-line dimming for walkthroughs |
| `components/Timeline.tsx` | A horizontal "where we are" timeline reused across a section |
| `slides/rh/`, `slides/rh2/` | A multi-slide narrative arc (setup → twist → reveal → lesson) |
| `slides/17b_CodingRollout.tsx` | Staged reveals that build one diagram across several slides |
| `slides/StarRepo.tsx` | A QR + repo-card call-to-action slide |
| `slides/demo/CurvesSlide.tsx` | A reusable results-figure slide, parameterised per model |

## Notes

- Slides that animate continuously (`CartPole`, the D3 embeds, the repo2rlenv
  reveal) have no final frame, so the export gives them a longer dwell — see the
  `DWELL` map in `scripts/export-deck.mjs`.
- The deck's own palette was `lavender`/`emerald`; here it reads the template's
  `accent`/`accent2` tokens instead, which is why it works in all three themes
  and in light mode. That rename is the entire diff from the original talk.
- Image assets live in `assets/` (~12 MB). If you copy a slide, copy the asset
  it imports too.
