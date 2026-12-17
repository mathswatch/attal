# Attal Accountants

Marketing site for Attal Accountants. Built with TanStack Start (React 19), Tailwind and shadcn/ui, deployed on Vercel.

## Run locally

```bash
npm install
cp .env.example .env   # fill in the values
npm run dev
```

## Environment variables

| Name | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | yes | Sends contact form enquiries by email |
| `CONTACT_INBOX_EMAIL` | yes | Where enquiries are delivered |
| `CONTACT_FROM_EMAIL` | no | Sender, needs a domain verified in Resend |

## Deploy

Push to GitHub, import the repo in Vercel (framework preset is detected automatically), add the environment variables above, and deploy. Every push to `main` redeploys.
