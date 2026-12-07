# MTT Packaging — Agent Instructions

## Brand & Commercial Facts (Immutable)
- **Brand / Domain**: MTT Packaging (`https://mttpackaging.com`) — China packaging development and manufacturing partner, factory in Changzhou, Jiangsu, China (`江苏常州`).
- **Core Offerings**: Rigid presentation boxes (`custom-rigid-boxes`), fold-flat rigid boxes (`fold-flat`), folding cartons (`folding-cartons`), corrugated boxes (`corrugated-boxes`), custom paper bags (`custom-paper-bags`), and fitted inserts (`custom-inserts`) for fragrance, cosmetics & skincare, jewelry & watches, and luxury gifting B2B buyers.
- **Commercial Terms**: MOQ `1,000 pieces per design`; minimum `US$2,000 product value per order` (excluding freight, sample charges and other fees); physical sampling before mass production (**Sample first**); 24-hour enquiry response target.
- **Voice & Honesty**: Restrained, engineering-driven, commercially transparent. Never invent factories, capacity, client cases, lab test passes, certifications, or search volumes.

## Editorial & SEO/GEO Invariants
Follow [docs/content-quality-pipeline.md](docs/content-quality-pipeline.md) before authoring or revising guides, product pages, or insights.
- Unique SEO title (`< 70` chars), meta description, logical H1/H2 hierarchy, descriptive image `alt`.
- `intro` Quick Answer: `40–100` words, Answer First.
- Visible FAQ matching `FAQPage` schema when helpful; natural contextual internal links; **never** place `/request-a-quote` inside `.article-body`.
- Editorial gate: `>= 85/100` with zero unresolved factual issues in `docs/research/content-quality-review-*.json`. Preserve working URLs unless explicitly asked to change them.

## CI & Push Policy (Zero Red GitHub Runs)
Every failed GitHub Actions run emails the owner.
- **Single source of truth**: `npm run ci:local` (`scripts/ci-local.sh`) mirrors the full `Deploy MTT Packaging` workflow (lockfile sync, dependency audit, static build, `check:types`, `lint`, `check:release`, browser buyer-flow checks, Lighthouse CI). Add/modify checks only in `scripts/ci-local.sh`.
- **Pre-push hook**: Ensure `git config core.hooksPath .githooks` is set. Never use `--no-verify`.
- **Push once**: Run `npm run ci:local` locally until green, then push one clean commit to `main`. Always commit `package-lock.json` alongside `package.json`.

## Release Commands
When asked to publish or optimize SEO/GEO content, execute end-to-end:
1. **Edit**: Update content/product JSON, `lib/knowledge-taxonomy.ts`, `lib/article-navigation.ts`, `public/llms.txt`, and `docs/research/content-quality-review-*.json` as needed (`npm run build` refreshes `public/sitemap.xml`).
2. **Verify locally**:
   ```bash
   npm run seo-check && python3 scripts/preflight-mtt.py && npm run ci:local
   ```
3. **Commit & push**: Stage scoped files, commit, and `git push origin main`.
4. **Post-deploy check / indexing**:
   ```bash
   python3 scripts/verify-live-release.py --url <changed-url>
   npm run index -- --url <changed-url>
   ```
