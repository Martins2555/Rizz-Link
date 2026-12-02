# Riz link

Static site (`index.html`) plus one serverless function (`api/notify.js`) that sends answers to Telegram.

## Setup

1. **Make the bot.** In Telegram, message @BotFather, send `/newbot`, and copy the token it gives you.
2. **Set the bot name.** In `index.html`, change `YOUR_BOT_USERNAME` to your bot's username (no @).
3. **Deploy.** Push this folder to GitHub and import it on Vercel (or any host that runs `api/` functions). Add an environment variable `TELEGRAM_BOT_TOKEN` with your token, then redeploy.
4. **Test.** Open your site, make a Riz link, press Preview, and answer. Your answers should arrive on Telegram.

## How it works

- The sender's choices (names, color, questions, Telegram ID) are packed into the link after `#r=`. No database is needed yet.
- Each sender presses Start on your bot once and pastes their numeric ID (from @userinfobot). Telegram bots can't message people who haven't started them.
- The receiver's page posts each answer to `/api/notify`, which holds the bot token so it never reaches the browser.

## Notes

- Opening `index.html` as a local file won't send notifications; the function needs a deployed site.
- The Telegram ID is visible inside the link, and anyone could call `/api/notify` directly. Fine for step 1; Supabase (saved responses, rate limits, a sender dashboard) is the next upgrade.
- If Vessel can't run server functions, host on Vercel, or keep the front end on Vessel and point the `fetch("/api/notify")` call at your Vercel URL.
