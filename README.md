# podgruszecki.dev

Portfolio and CV of Bartosz Podgruszecki. Live: https://podgruszecki.dev Static site built with [Astro](https://astro.build) and Tailwind CSS, deployed on Vercel.

## Commands

```bash
pnpm install
pnpm dev         # http://localhost:4321
pnpm build       # static output in dist/
pnpm check       # type-check
pnpm cv:pdf      # rebuild site and regenerate the EN + PL CV PDFs in public/cv (needs local Chrome)
```

## Content

All content lives in `src/data/` and is shared by the website and the CV:

- `profile.ts` – name, contact, headline, highlights, skills, languages
- `experience.ts` – jobs (website timeline + CV bullets)
- `projects.ts` – projects; `featured: true` shows on the home page, `impact` is used in the CV

The site is available in English (`/`) and Polish (`/pl`):

- `src/i18n/ui.ts` – interface strings for both languages
- `src/i18n/pl.ts` – Polish translations of the content above (keyed by project slug / position); update it whenever the English content changes
- `src/components/pages/` – page components shared by both languages; `src/pages` only picks the language

After changing content run `pnpm cv:pdf` (regenerates both the English and the Polish PDF) and commit the PDFs.

`/llms.txt` (summary for AI assistants) is generated from the same data in `src/pages/llms.txt.ts`.

The Open Graph image (`public/og.png`) is rendered from `scripts/og.html` – see the comment in that file.

## Dependency updates and performance

pnpm, not bun: Dependabot reads `pnpm-lock.yaml` but not `bun.lock`, so with bun it can't fix a vulnerable dependency of a dependency. The setup is the same as on the Voltiso site.

- **Dependabot** (`.github/dependabot.yml`) opens pull requests: version updates once a month, security fixes as soon as they come out.
- **Update guard** (`.github/workflows/update-guard.yml`) runs once Vercel has built the preview of a Dependabot branch (or of a branch whose name starts with `update-guard`, for testing). It compares the preview with the production deployment of the commit the branch starts from, on every page at 360, 768 and 1440 px, with [update-guard](https://github.com/barthicus/update-guard) (settings: `.github/update-guard.json`). The report goes to the run's summary, with a link to the full one (before/after pictures, kept 90 days).
- **Merging.** A patch or minor update with a clean report is merged automatically once every other check (Lighthouse, Vercel) is green, and Vercel publishes it. So are GitHub Actions updates of any version. Everything else waits for a person, who gets a mail saying why: differences in the report, a red check, a major npm version (also one inside a group), or a failed run. A branch named `update-guard*` runs every step except the merge.
- **Lighthouse** (`.github/workflows/lighthouse.yml`) on every pull request: type check, build, then `/`, `/cv`, `/projects` and `/pl` against the budget in `lighthouserc.json`. After each production deployment, `production-lighthouse.yml` measures the live site the same way and mails if it falls under the budget twice in a row.
- **Mail** goes only to `MAIL_TO`, through Resend: an alert for every update that needs a person, a Lighthouse alert, and on the 1st of each month a summary (`update-report.yml`). Nothing is mailed for an update that went through.
- **Secrets** (repo → Settings → Secrets and variables → Actions):
  - `MERGE_TOKEN`: a fine-grained token of the site's owner for this repo only (Contents, Pull requests and Workflows: read and write), so that merges have a real author. It expires: renew it when GitHub warns.
  - `VERCEL_AUTOMATION_BYPASS_SECRET`: from Vercel → project → Settings → Deployment Protection → Protection Bypass for Automation. Without it preview deployments show a Vercel login page.
  - `RESEND_API_KEY` (sending access only) and `MAIL_TO`. The sender is `updates@podgruszecki.dev`; the domain has to be verified in Resend.
- Repo settings: Dependabot alerts and Dependabot security updates on (Settings → Advanced Security).
- By hand, merge with **Create a merge commit**, never squash or rebase: those can leave the bot as the commit author, and Vercel can block a commit whose author GitHub can't match to an account. Never merge on a red run.
- Node (`engines`), pnpm (`packageManager`) and `@lhci/cli` (run through `npx` in the workflows) are bumped by hand.
