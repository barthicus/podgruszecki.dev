[![podgruszecki.dev: portfolio and CV of Bartosz Podgruszecki](docs/banner.png)](https://podgruszecki.dev)

# podgruszecki.dev

[![Astro](https://img.shields.io/badge/Astro-0b1120?logo=astro)](https://astro.build)
[![TypeScript](https://img.shields.io/badge/TypeScript-0b1120?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0b1120?logo=tailwindcss)](https://tailwindcss.com)

**The portfolio and CV of Bartosz Podgruszecki, a Senior Full-Stack Engineer.** A fast static website in English and Polish, with a CV that is generated from the same content.

**[Visit the site](https://podgruszecki.dev)** · [Projects](https://podgruszecki.dev/projects) · [CV](https://podgruszecki.dev/cv) · [Wersja polska](https://podgruszecki.dev/pl)

[![Home page: name, role, short introduction, photo and key numbers](docs/home.png)](https://podgruszecki.dev)

## Highlights

- **One source for the website and the CV.** Jobs, skills and contact details are written once, and both the pages and the PDF CVs are generated from them.
- **Two languages.** Every page is available in English and Polish, built from shared components.
- **Speed is checked, not assumed.** Every pull request has to pass Lighthouse: at least 90 for performance and 95 for accessibility, best practices and SEO.
- **Updates that look after themselves.** Dependabot proposes them, [update-guard](https://github.com/barthicus/update-guard) checks that the site still looks and works the same, and safe ones are merged automatically.
- **Readable for search engines and AI assistants.** Structured data, a sitemap and [`llms.txt`](https://podgruszecki.dev/llms.txt).

## Quick start

You need [Node.js](https://nodejs.org) 22.12 or newer and [pnpm](https://pnpm.io).

```bash
git clone https://github.com/barthicus/podgruszecki.dev.git
cd podgruszecki.dev
pnpm install
pnpm dev
```

The site opens at http://localhost:4321.

| Command       | What it does                                                                                 |
| ------------- | -------------------------------------------------------------------------------------------- |
| `pnpm dev`    | Starts the site locally                                                                      |
| `pnpm build`  | Builds the static site into `dist/`                                                          |
| `pnpm check`  | Checks the types                                                                             |
| `pnpm cv:pdf` | Builds the site and generates the English and Polish CV in `public/cv` (needs Google Chrome) |

## Where things are

| Path                     | What is there                                                                                   |
| ------------------------ | ----------------------------------------------------------------------------------------------- |
| `src/data/profile.ts`    | Name, contact, headline, highlights, skills, languages                                          |
| `src/data/experience.ts` | Jobs: the timeline on the website and the bullets in the CV                                     |
| `src/data/projects.ts`   | Projects                                                                                        |
| `src/i18n/pl.ts`         | Polish translations of the content above, matched by project slug or position                   |
| `src/i18n/ui.ts`         | Interface texts in both languages                                                               |
| `src/components/pages/`  | Pages shared by both languages; `src/pages/` only picks the language                            |
| `src/pages/llms.txt.ts`  | Summary for AI assistants, made from the same data                                              |
| `scripts/og.html`        | Source of the link preview image `public/og.png`; the comment in the file says how to render it |

### Changing the content

1. Edit the English text in `src/data/` and the Polish one in `src/i18n/pl.ts`.
2. Run `pnpm cv:pdf` and commit both PDFs.
3. Run `pnpm check` and `pnpm build` before opening a pull request.

In `projects.ts`, `featured: true` shows a project as a case study and `selected: true` puts it on the home page (keep it to three).

## Dependency updates and performance

1. **Dependabot** opens a pull request: once a month for new versions, right away for security fixes.
2. **Vercel** builds a preview of the site.
3. **update-guard** compares the preview with the live site, and **Lighthouse** measures its speed and quality.
4. If nothing changed and every check is green, a small update is merged and published by itself. Anything else waits for a person, who gets an e-mail saying why.

<details>
<summary><b>Setup and rules in detail</b></summary>

<br>

The project uses pnpm, not bun: Dependabot reads `pnpm-lock.yaml` but not `bun.lock`, so with bun it can't fix a vulnerable dependency of a dependency.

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

</details>
