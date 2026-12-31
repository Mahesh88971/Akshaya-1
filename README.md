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

## Enquiry form

The form validates the brief and creates an email draft addressed to
`Akshaya.admininfo@gmail.com`. The visitor must open the draft in their configured email app and
press Send; the website cannot confirm that the email was delivered. This works without an email
provider API key.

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
