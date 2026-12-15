# Urban Slice Cakes

The website for Urban Slice Cakes, Nairobi. Built with Next.js and Tailwind CSS.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Before deploying, run `npm run lint` and `npm run build`.

## Update the content

- **Web address, map link, contact details, occasions, signature cakes, flavours and ordering information:** `lib/site.ts`
- **Homepage and catalogue wording:** `app/page.tsx` and `app/catalogue/page.tsx`
- **Photos:** replace the files in `public`, keeping the same names, and update the matching `alt` text in `lib/site.ts`
- **Colours and layout:** `app/globals.css`

Order and enquiry buttons open WhatsApp with a message already written. The number is `whatsapp` in `lib/site.ts`.
