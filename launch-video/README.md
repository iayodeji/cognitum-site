# Cognitum launch video: "Tell it once." (30s cut)

A Remotion project. Every frame is code: no stock footage, no samples.

## The story

| Scene | Frames | What happens |
|---|---|---|
| A · Void | 0–45 | A small paper chat window drifts in out of a nebula. |
| B · Studying | 45–285 | Tobi re-explains himself in three new chats. Each time, the old chat burns orange and blows away as sand. Then "ARGH". |
| C · Building | 285–390 | The agent says npm in a pnpm repo, every session. The keyboard gets thrown; N, P and M land on the desk. |
| D · Everyday | 390–465 | A chicken recipe for a vegetarian. Monday's and Thursday's "I'm vegetarian btw" crumble. |
| E · Teams | 465–540 | The answer vanishes as someone asks for it. The camera pulls back to a wall of chats. |
| F · Lights out | 540–596 | Every window switches off. "Every new chat starts from zero." |
| G · Arrival | 596–664 | A tiny solar system with the mascot as its sun. It blinks, then comes at the camera. |
| H · Payoff | 664–782 | Same chat app. "let's continue". Cognitum remembers, and the reply uses it. |
| I · End | 782–900 | The forgotten words pour into the mascot and come out lilac as "Tell it once." |

Colour rule: tape orange `#FF8A3D` means forgotten, lilac `#C9B6FF` means remembered.

## Run it

```console
npm i
npm run dev                                   # Remotion Studio
python3 scripts/make_assets.py                # nebula + film grain -> public/img
python3 scripts/make_sound.py                 # synthesized soundtrack -> public/sfx/mix.wav
npx remotion render Launch30 out/cognitum-launch-30s.mp4 --crf=18
```

On a machine without a system Chrome, add `--browser-executable=<path to chrome-headless-shell>`.

## Where things live

- `src/Launch30.tsx`: the timeline. `SCENES` holds the scene start frames.
- `src/scenes-a.tsx`, `scenes-b.tsx`, `scenes-c.tsx`, `scenes-turn.tsx`: the scenes, in order.
- `src/ui.tsx`: the paper chat app, the phone and window chrome.
- `src/sand.tsx`: the glyph-sampled sand used for forgetting (crumble) and remembering (assemble).
- `src/void.tsx`: nebula, star layers, film grain and the floating 3D window.
- `src/pixel.tsx`: the pixel icons, avatars, mascot and pointer.
- `scripts/make_sound.py`: every sound cue, pinned to a frame. If you change scene timings, change `SCENES` in `Launch30.tsx` and the scene starts at the top of this script together.

Fonts are Bricolage Grotesque, Schibsted Grotesk, JetBrains Mono and Silkscreen (SIL Open Font License, via Fontsource).
