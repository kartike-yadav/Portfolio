# Kartike Yadav — Portfolio (Next.js)
    npm install
    npm run dev     # http://localhost:3000
    npm run build
    npm start
Edit project text in `app/page.js`. Contact messages save to `data/messages.jsonl` (local/own server only; hosts like Vercel need an email service instead).

## Contact form email
Create a free account at resend.com (use the email where you want messages), make an API key, then set
`RESEND_API_KEY` and `CONTACT_TO_EMAIL` (the same email) in `.env.local` locally and in Vercel → Settings → Environment Variables.
