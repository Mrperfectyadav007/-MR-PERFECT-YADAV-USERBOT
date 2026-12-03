# MR. PERFECT YADAV USERBOT

A safety-first starter for a Telegram personal-account automation project.

## Architecture
- `dashboard/`: Next.js dashboard intended for Vercel.
- `worker/`: Python + Telethon long-running worker. Run this on your own PC or an always-on worker host; Vercel serverless functions cannot keep a Telegram client connected continuously.

## Included now
- Worker health endpoint protected by a shared secret.
- Allowlisted private-chat auto-reply, disabled by default.
- Safe configuration defaults and environment templates.
- Dashboard health display.

## Not included yet
Bulk messaging, scraping, stealth, unsolicited forwarding, or automated outreach. Additional actions should be added only with explicit allowlists, user consent, rate limits, and a kill switch.

## Quick start
1. Copy `worker/.env.example` to `worker/.env`.
2. Set Telegram API ID/hash and a long random `WORKER_SHARED_SECRET`.
3. Keep `AUTO_REPLY_ENABLED=false` initially.
4. Install worker dependencies: `pip install -r worker/requirements.txt`.
5. Start worker: `python worker/main.py`.
6. Deploy `dashboard/` to Vercel after setting `WORKER_STATUS_URL` and `WORKER_SHARED_SECRET` as encrypted environment variables.

Never commit `.env`, Telegram credentials, OTPs, or session files.
