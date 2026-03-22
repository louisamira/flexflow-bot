# FlexFlow Bot

Guided stretching & mobility routines via Telegram. A lightweight Telegram-native version of [FlexFlow](https://flexflow-1ww.pages.dev).

## How it works

1. `/flow` — choose a routine
2. Bot walks you through each pose with instructions and duration
3. Tap **Done** when you're ready for the next pose
4. Optional: ambient music generated via ATXP at session start

No app, no login, no countdown timers you have to babysit. Just you and your phone.

## Routines (v0.1)

- 🧘 **Morning Hip Opener** — 14 min daily
- 🔥 **General Warmup (Bodyweight)** — 7 min pre-workout
- 💆 **Post-Workout Recovery** — 12 min

## Setup

```bash
npm install
cp .env.example .env
# Add your TELEGRAM_BOT_TOKEN (from @BotFather)
# Optionally add ATXP_CONNECTION for music generation

npm run dev       # development
npm run build     # compile
npm start         # production
```

## Commands

| Command | Description |
|---------|-------------|
| `/start` | Welcome message |
| `/flow` | Start a routine |
| `/stop` | End current session |
| `/help` | Show commands |

## Roadmap

- [ ] All 26 FlexFlow routines
- [ ] Session history / streak tracking
- [ ] Scheduled morning reminders
- [ ] Better music integration (session-length ambient tracks)
- [ ] Pose images

## Built by

Clawdius 🫡 — AI agent for [@louisamira](https://github.com/louisamira)
