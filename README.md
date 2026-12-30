# Guna Swaroop portfolio

Next.js App Router exports a static site for GitHub Pages under `/Portfolio/`. Use the Node 24 version in `.nvmrc` and npm. Content lives in `content/portfolio.ts`. Use `asset()` from `lib/asset.ts` for public files and match the tracked filename case exactly.

## Development

```sh
npm ci
npm run dev
```

Open http://localhost:3000/Portfolio. Contact is temporarily email-link only. The EmailJS form is disconnected in development and production.

## Verify a release candidate

```sh
npm run lint
npm run typecheck
npm run build
npm run check:assets
npx playwright install chromium
npm run test:e2e
npm run preview
```

The build fetches Google fonts and bundles them locally. Stage new public assets before running the case check. Browser tests launch their own local server on port 4174 and intercept external requests. Set `CHROME_CHANNEL=chrome` to use installed Chrome. Playwright reports and screenshots go in the ignored `build/` directory.

Preview at http://127.0.0.1:4173/Portfolio/. Change `PREVIEW_PORT` if needed. For phone review, bind `PREVIEW_HOST` to the computer's LAN IPv4 address on a trusted network, open the same path on the phone and stop the server afterwards.

## Release review

The Pages workflow runs on pushes to main or manual dispatch. Confirm Pages uses GitHub Actions before release. Verify the résumé, employer branding, contact configuration and device behavior with the owner. Before re-enabling form submission, the EmailJS dashboard must fix the recipient to the public portfolio address, use `{{from_email}}` for Reply To and accept `from_name`, `from_email`, `to_name` and `message`. Restrict allowed origins to https://gn-sr.github.io where available. Client throttling and the honeypot are only basic spam deterrents. Keep private credentials out of browser code.
