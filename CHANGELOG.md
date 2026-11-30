# Changelog

## Unreleased

- Each domain can use its own R2 bucket: new `DOMAIN_BUCKETS` var (domain → binding) and one binding per bucket. CI now reads a single `GALLERY_SITES` variable (`domain=bucket,...`) instead of `GALLERY_R2_BUCKET` / `GALLERY_DOMAIN_NAMES`; `npm run configure` asks for `domain=bucket` pairs. The old `GALLERY_BUCKET` + `DOMAIN_NAMES` setup still works as a fallback.
- Bare domain `/` now shows an event + password form (redirects to `/<event>/?key=...`); `index.html` is served only when a query string is present.
- GitHub Actions deploy installs with `npm install` (no lockfile is committed, so `npm ci` failed).

## 1.0.0 - 2026-10-08

- Initial reusable Wrangler deployment package.
- PBKDF2-SHA-256 password hashing with 100,000 iterations.
- Signed seven-day event session cookies.
- R2-backed per-event password protection.
- Support for multiple custom domains and R2 buckets.
- Local Wrangler configuration generator.
- Optional GitHub Actions deployment.
