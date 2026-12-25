# afaizyr — Personal Portfolio (Portofolio V3)

Website portofolio pribadi untuk **Achmad Faiz Yudha Ramadhan (`afaizyr`)**, dibangun dengan **Next.js App Router**, **TypeScript**, **Tailwind CSS v4**, **shadcn/ui**, dan **Framer Motion**, serta dioptimalkan untuk SEO (Metadata API, Open Graph, `sitemap.xml`, `robots.txt`, dan JSON-LD `Person` schema).

## Tech Stack

- **Framework:** Next.js 15 (App Router, SSG)
- **Language:** TypeScript
- **Styling & UI:** Tailwind CSS v4, `shadcn/ui` primitives, `lucide-react`
- **Animation:** `framer-motion` + custom 3D `HoloCard` intro
- **Architecture:** Frontend-only / statis (seluruh data profil & proyek dikelola di `src/constants/`)

## Environment Variables

Lihat `.env.example`:

- `NEXT_PUBLIC_SITE_URL` — URL produksi untuk `metadataBase`, canonical URL, `sitemap.xml`, dan `robots.txt` (default: `https://afaizyr.vercel.app`).

## Scripts

```bash
npm install        # Install dependencies
npm run dev        # Start Next.js development server
npm run lint       # Run ESLint
npm run typecheck  # Run TypeScript check (tsc --noEmit)
npm run build      # Create optimized production build
npm run start      # Start production server
```

## Customizing Content

- Edit profil, navigasi, skills, proyek, dan item tech hero di `src/constants/` (`profile.ts`, `navigation.ts`, `skills.ts`, `projects.ts`, `hero-tech.ts`).
- Foto profil cutout berada di `public/images/hero-profile.png` (dikonfigurasi di `src/constants/profile.ts`).
