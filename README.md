# pi — Precision-built websites

Production-ready Next.js landing page for **pi**, a premium web design agency.

---

## Project overview

A single-page marketing site for pi, featuring:
- Hero with browser mockup
- Package pricing (Landing Page £120, 3 Page Website £250, Curated Website £650)
- 4-step process section
- Why pi value propositions
- WhatsApp-based enquiry form
- FAQ accordion
- Footer with navigation

---

## Tech stack

| Technology | Version |
|---|---|
| Next.js | 15.3.2 |
| React | 18.3.1 |
| TypeScript | 5.x |
| Tailwind CSS | 3.4.x |
| Framer Motion | 11.x |
| Geist Font | 1.3.x |
| Lucide React | 0.511.x |

---

## Local setup

```bash
# 1. Clone the repository
git clone <repo-url>
cd pi-studio

# 2. Install dependencies
npm install

# 3. Set up environment variable
cp .env.local.example .env.local

# 4. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment variable

| Variable | Value | Description |
|---|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | `447502116497` | WhatsApp number (no + prefix, no spaces) |

---

## Build

```bash
npm run build
npm run start
```

---

## Vercel deployment

1. Push your repository to GitHub
2. Go to [vercel.com](https://vercel.com) and click **Add New Project**
3. Import the GitHub repository
4. Under **Environment Variables**, add:
   - Name: `NEXT_PUBLIC_WHATSAPP_NUMBER`
   - Value: `447502116497`
5. Click **Deploy**
6. Once deployed, go to **Settings → Domains** and connect `builtbypi.com`
7. Update your domain DNS records to point to Vercel as instructed

---

## How the WhatsApp enquiry flow works

1. Visitor fills in the enquiry form on the `/contact` section
2. On submit, the form data is encoded into a WhatsApp deep-link message
3. Clicking **Send via WhatsApp** opens WhatsApp (web or app) with the message pre-filled
4. The visitor sends the message to the pi WhatsApp number
5. pi responds to arrange a discovery call

No data is stored server-side. The form uses a client-side honeypot field to deter bot submissions.

---

## Go-live checklist

- [ ] `NEXT_PUBLIC_WHATSAPP_NUMBER` set correctly in Vercel environment variables
- [ ] Custom domain `builtbypi.com` connected and SSL issued
- [ ] Test WhatsApp flow end-to-end on mobile and desktop
- [ ] Verify all package CTAs populate the form correctly
- [ ] Check page load speed via Vercel Analytics or PageSpeed Insights
- [ ] Confirm favicon renders correctly in browser tab
- [ ] Test form on mobile (iOS Safari, Android Chrome)
- [ ] Review all copy for accuracy (prices, business hours, contact details)
