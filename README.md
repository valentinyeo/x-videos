# X videos

Looping 16-second infographic videos, 1080 x 1350, that look like an A/B testing tool.

- `kit.js`: shared look (headline, card, end panel, cursor, loop)
- `bots.js`, `ai-visitors.js`, `owners.js`: one story each
- Preview frames: `python3 render.py bots stills 0 5 12`
- Make a video: `bash make.sh bots` (about 25 seconds)

Needs Chrome, Playwright for Python and ffmpeg.
