# uvie-web

Source for [uvie.pxtlabs.dev](https://uvie.pxtlabs.dev/), the download site
and engineering notes for the [UVie project](https://github.com/uvie-project).

- **uvie-rs** - the `uvie` engine and `uvie-host` event handling
- **uvie-mac** - the macOS menu bar app
- **uvie-win** - the Windows app (Rust + Slint)
- **uvie-linux** - the Linux daemon, settings UI, IBus and Fcitx5 integrations

## Stack

Next.js 16 (static export) · Tailwind CSS v4 · Fontsource ·
TypeScript. Vietnamese is the primary language; English is available at
[`/en/`](https://uvie.pxtlabs.dev/en/).

The [engine walkthrough](https://uvie.pxtlabs.dev/en/#architecture) shows a
recorded Telex session from `uvie-rs` v3.1.10, not a browser port of the IME.
When changing the example, compare both the edit and the dispatch plan with
the [architecture trace](https://github.com/uvie-project/uvie-rs/blob/master/src/ARCHITECT.md).

## Development

```bash
npm install
npm run dev      # http://localhost:3000
```

## Production build (static export)

```bash
npm run build    # outputs to out/
npx serve out    # preview locally
```

## Browser tests

```bash
npm run lint
npm run build
npx playwright install chromium --only-shell
npm run test:e2e
```

The tests serve the production export at the domain root. They cover both
locales, six viewport widths, keyboard navigation, the tone examples, download
URLs, installation guides, disabled JavaScript and automated accessibility
checks. Use `PW_CHANNEL=chrome npm run test:e2e` for installed Chrome or
`npx playwright install webkit && npx playwright test --browser=webkit`
for WebKit. These tests do not select or install a system input method.

## Deployment

Deployed to **GitHub Pages** at https://uvie.pxtlabs.dev/
via `.github/workflows/deploy.yml` (push to `main`). Repo settings must
have Pages → Build and deployment → Source: **GitHub Actions**.

The Pages custom domain points to `uvie-project.github.io` via a DNS-only
CNAME. Leave `NEXT_PUBLIC_BASE_PATH` unset for production. For a subpath
preview, set it to the same prefix for both the build and Playwright.
The Linux APT repository and macOS update feed retain their own URLs.

## License

MIT OR Apache-2.0
