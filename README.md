# Local Email Summary Bot (Node-RED + Gemini + Telegram)

This project runs a local Dockerized Node-RED app that:
- polls your Gmail inbox via IMAP,
- summarizes new emails with Gemini API,
- sends summaries to your Telegram bot.

The automation runtime is local. AI inference is an external HTTPS call to Gemini.

## 1) Prerequisites

- Docker Desktop installed and running.
- Gmail with 2-Step Verification enabled.
- Gmail App Password created.
- Telegram bot token from BotFather.
- Telegram chat ID.
- Gemini API key.

## 2) Configure Environment

Copy `.env.example` to `.env` and fill values:

```powershell
Copy-Item .env.example .env
```

Required values:
- `NODE_RED_CREDENTIAL_SECRET`
- `NODE_RED_ADMIN_USER`
- `NODE_RED_ADMIN_PASS`
- `GMAIL_EMAIL`
- `GMAIL_APP_PASSWORD`
- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`
- `GEMINI_API_KEY`

## 3) Start Services

```powershell
docker compose up -d
```

Open Node-RED at `http://localhost:1880`.

## 4) Install Email Node in Node-RED

Install package `node-red-node-email` from:
- Menu -> Manage palette -> Install.

## 5) Import Flow

Import `node-red/flows/email-summary-flow.json`:
- Menu -> Import -> select file -> Import.

Then click Deploy.

## 6) Flow Overview

- `e-mail in`: polls Gmail INBOX unseen messages every 300s.
- `Normalize Email`: strips basic HTML and trims content.
- `Deduplicate by Message-ID`: avoids duplicate summaries.
- `Build Gemini Request` + `Call Gemini`: sends summarize prompt.
- `Extract Summary`: parses and limits output length.
- `Build Telegram Request` + `Send Telegram`: posts summary to bot chat.
- `Catch Errors`: central error debugging.

## 7) Test

1. Send a test email to your Gmail inbox.
2. Wait up to 5 minutes (poll interval) for processing.
3. Check Node-RED debug sidebar and Telegram chat.

## 8) Troubleshooting

- Gmail auth errors:
	use Gmail App Password, not account password.
- No Telegram delivery:
	verify bot token and chat ID, and start a chat with the bot first.
- Gemini errors 401/403:
	verify API key and model name in `.env`.
- Duplicate summaries:
	ensure `Deduplicate by Message-ID` node is deployed and active.

## 9) Stop / Restart

```powershell
docker compose down
docker compose up -d
```