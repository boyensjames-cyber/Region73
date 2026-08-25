# CaptiveAire Region 73 website

A lightweight, mobile-first regional contact page built for QR codes and NFC business cards.

## Run locally

Install Node.js 22.13 or newer and pnpm, then run:

```bash
pnpm install
pnpm dev
```

Open the local address shown in the terminal. Create a production build with `pnpm build`.

## Update regional information

Edit `app/data.ts`. The `regionData` object contains the region name, regional email, phone, optional office address/territory fields, analytics placeholder, and resource links. Blank optional fields are intentionally not shown until real information is supplied.

## Update the team

Edit the `teamData` array in `app/data.ts`. Add, remove, or reorder one object per person. Available fields include name, title, email, phone, LinkedIn URL, photo path, description, specialties, and vCard path. Personal phone, LinkedIn, and headshot fields are blank because they were not provided.

Each downloadable contact file is in `public/contacts`. Keep its file name aligned with the person's `vcard` value. If you add a phone number, also add a `TEL;TYPE=WORK:` line to that person’s `.vcf` file.

## Replace employee photos

Place optimized WebP or JPEG headshots in `public/team` and set each person's `photo` value in `app/data.ts`. The current layout uses initials until approved headshots are supplied.

## Update links, logo, or imagery

- Resource links: edit `regionData.websiteLinks` in `app/data.ts`.
- Logo: replace `public/caslogo.svg` with an approved file of the same name, or update its paths in `app/page.tsx` and `app/layout.tsx`.
- Hero and solution imagery: replace the appropriately named files in `public`.
- Social sharing card: replace `public/og.png`.

## Analytics

The `analyticsId` field in `app/data.ts` is reserved for a future privacy-conscious analytics provider. Important links already include `data-analytics-event` attributes for regional calls/emails, employee emails, CaptiveAire.com, and contact downloads. No tracking is active.

## Deployment and QR/NFC use

Deploy with OpenAI Sites or another platform that supports this build. Use the final production URL—preferably a short permanent custom-domain path—with HTTPS and no redirects. Test the URL on iOS and Android before encoding it into printed QR codes or writing it to NFC tags. Once cards are distributed, preserve that URL permanently.

Before launch, fill any approved office address, territory, personal phone, LinkedIn, and headshot information, then re-test every contact action.
