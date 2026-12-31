# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need [Bun](https://bun.sh).

```sh
git clone <this-repository-url>
cd <repository-name>
bun install --frozen-lockfile
bun run dev
```

## Deploy to Vercel

The production server is built with Nitro's Vercel preset. In Vercel, use
`bun install --frozen-lockfile` as the install command and `bun run build` as
the build command. Leave the output directory unset so Vercel uses Nitro's
generated deployment output.

## Enquiry email

"Send Your Brief" posts to `/api/enquiry`, which checks the details and emails them through
[Resend](https://resend.com). Until `RESEND_API_KEY` is set, visitors see an error and nothing is sent.

1. Create a Resend account and an API key with sending access.
2. Verify your domain in Resend (Domains, then add the DNS records it shows).
3. Set the variables from `.env.example` in Vercel (Settings, Environment Variables) and redeploy.
   For local work, copy `.env.example` to `.env.local` and restart the dev server.
4. Send a test brief and confirm it arrives, checking the spam folder too.

To test before a domain is verified, create the Resend account with the address that receives the
enquiries: Resend's test sender only delivers to the account's own address.

Repeat senders are limited to 5 briefs in 10 minutes per server instance. For a strict limit, add a
rate limit rule for `/api/enquiry` in the Vercel firewall.

## Content to replace before launch

- Featured work, WhatsApp number, social links, mission and values: `src/components/akshaya/content.ts`
- Films: stock clips in `src/assets/videos/reel/` (sources in its `CREDITS.md`), listed in `src/components/akshaya/films.ts`.
  To change the hero, replace `reel.mp4` (16:9) and `reel-tall.mp4` (3:4) and their `.jpg` stills, then set the
  start time of each service in `reel.chapters`
- Photos: stock pictures in `src/assets/photos/`, listed in `src/components/akshaya/photos.ts`

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
