
# Orion — Social Media AI Studio (Vercel, Next.js — v1.2)

Dark Orion wizard (7 steps). Generates copy (OpenAI), optional TTS preview, renders static image or video via Shotstack templates, then previews post.

## Deploy
1) Push to GitHub and import in Vercel.
2) Add Environment Variables:
   - `OPENAI_API_KEY`
   - `SHOTSTACK_API_KEY`
   - `SHOTSTACK_HOST = https://api.shotstack.io`
   - `SHOTSTACK_ENV = v1`
3) Deploy.

**Note:** The Logo/Inspired Image must be a direct, public image URL ending in `.png`, `.jpg`, `.jpeg` or `.webp` so Shotstack can fetch it.

## API
- `/api/compose` → `{ headline, caption, hashtags[], script }`
- `/api/tts` → `{ audioUrl }` (returns `{audioUrl:''}` if `script` is empty)
- `/api/renderTemplate` → queues static PNG render (templates/static.json)
- `/api/renderVideo` → queues MP4 render (square/reel/story/wide)
- `/api/status?id=...` → returns `{ status, url }`
- `/api/shotstackWebhook` → optional log receiver
