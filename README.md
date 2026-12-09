# kotauth.com

The Kotauth marketing site: Astro 7, Tailwind 3, static output served by Cloudflare Workers static assets (`wrangler.jsonc`).

```sh
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # writes ./dist
pnpm check    # type-checks pages and translations
```

## Releasing a new Kotauth version

1. Set `VERSION` in `src/config/site.ts` to the new stable tag (never a release candidate).
2. Build. The changelog page reads `CHANGELOG.md` from GitHub at tag `v{VERSION}` and the build fails
   if that file's newest release isn't `VERSION`, so the two can't drift.

To build offline, point the build at a local copy:

```sh
KOTAUTH_CHANGELOG_PATH=../kotauth/CHANGELOG.md pnpm build
```

The page shows the last 7 minor releases (patches folded in), one row per bullet's bold lead sentence,
from the Added, Changed, Fixed, Security and Removed sections. See `src/lib/changelog.ts`.

## Where things live

- **Copy:** `src/i18n/en.ts` is the source; `es.ts` and `pt.ts` must match its shape (`pnpm check` catches a missing key).
- **Pages:** each page exists once under `src/pages/[...lang]/` and is built for `/`, `/es/` and `/pt-br/`.
  Privacy, terms and 404 keep one file per locale.
- **Tokens:** `--kotauth-*` variables in `src/styles/global.css`, light on `:root` and dark on `html.dark`,
  exposed to Tailwind as `kotauth-*` colors. Don't hard-code a color that has a token.
- **Theme:** an inline script in `BaseLayout.astro`'s `<head>` applies the saved choice (`localStorage`
  `kotauth-theme`) or the system preference before first paint.
- **Fonts:** self-hosted through Astro's Fonts API from the `@fontsource` packages, only the weights in use.
- **Images:** screenshots and Oriana logos in `src/assets/`, rendered with `<Image>`. The Kotauth wordmark
  comes only from `public/brand/kotauth-positive.svg`, inlined by `src/components/Logo.astro`.
- **Facts used across pages** (version, links, form endpoint): `src/config/site.ts`.
