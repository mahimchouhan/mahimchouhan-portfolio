# AGENT.md — AI Agent Engineering & Git Operations Guide

> **Owner Context:** The repository owner (**Mahim Chouhan**, `mahimbrandslive@gmail.com`) is **not a developer**. As the AI agent, you are **100% responsible** for code quality, build verification, repository cleanliness, branch management, `staging` maintenance, and Git uploads. Never expect the owner to manage Git branches, resolve conflicts, or clean up files.

---

## 1. Core Operating Principles

1. **Full Git Ownership:** You create branches, stage files, write clean commits, maintain `staging`, merge updates, and push to GitHub.
2. **Plain-Language Communication:** Explain changes in simple, non-technical terms (what changed, what the user will see, and whether the build passed). Only give the owner terminal commands when interactive authentication (such as entering a GitHub token) is strictly required.
3. **Production Safety First:** Never make unverified edits directly on `main`. Every change—no matter how small—goes through an update branch and `staging` first.
4. **Leave the Repo Cleaner Than You Found It:** Keep `.gitignore` accurate, delete merged feature branches, and never leave temporary scripts, debug logs, or stray files behind.

---

## 2. Project Overview & Stack

- **Repository:** `https://github.com/mahimchouhan/mahimchouhan-portfolio`
- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript 5.6
- **Rendering Mode:** Static export (`output: "export"` and `images: { unoptimized: true }` in `next.config.ts`)
- **Deployment Config:** `vercel.json` (Next.js static `out/` output, security headers, `/img/*` caching) and `.vercelignore`
- **Structure:**
  - `app/` — App Router entrypoints (`layout.tsx`, `page.tsx`, `globals.css`)
  - `components/` — UI sections (`Hero`, `Totals`, `Case`, `Skills`, `Experience`, `Header`, `Contact`, `LineChart`, `Lightbox`, `ThemeToggle`, `CopyButton`)
  - `data/` — Portfolio content (`projects.json`, `chart.json`)
  - `public/img/` — Optimized WebP proof screenshots and assets
- **Commands (`package.json`):**
  - `npm run dev` — Local development server (`http://localhost:3000`)
  - `npm run build` — Production static build (outputs to `out/`)
  - `npm run start` — Serve production build

---

## 3. Git Branching & Release Workflow

This repository follows a strict three-tier workflow: **Feature Branch -> `staging` -> `main`**.

### Branch Roles
| Branch | Purpose | Direct Commits Allowed? |
| :--- | :--- | :--- |
| `main` | **Production.** Always deployable and verified. | **NO.** Only receives clean merges from `staging`. |
| `staging` | **Pre-production / Integration.** Holds tested updates awaiting final promotion to `main`. | **NO.** Only receives merges from update branches. |
| `<type>/<slug>` | **Update branch.** Isolated workspace for one task or fix. | **YES.** |

### Branch Naming Conventions
Always branch off `staging` (after syncing `staging` with `origin/staging` and `main`):
- `feat/<short-description>` — New UI sections, features, or interactive behavior
- `fix/<short-description>` — Bug fixes, responsive/CSS fixes, broken links
- `content/<short-description>` — Updates to `data/projects.json`, `data/chart.json`, copy, or images
- `chore/<short-description>` — Config, `.gitignore`, dependencies, or documentation (`AGENT.md`, `README.md`)

### Standard Update Lifecycle (Step-by-Step)
1. **Sync & Inspect:**
   ```bash
   git status
   git checkout staging
   git pull origin staging
   ```
   *(Make sure `staging` is up to date with `main` before starting new work.)*
2. **Create Update Branch:**
   ```bash
   git checkout -b <type>/<short-description>
   ```
3. **Implement & Keep Scope Tight:**
   - Reuse existing components, styles, and patterns in `components/` and `app/globals.css`.
   - Keep changes focused on the current request; do not refactor unrelated files.
4. **Verify Before Committing:**
   - Run TypeScript check and production static build:
     ```bash
     npx tsc --noEmit
     npm run build
     ```
   - Both must pass with zero errors before committing or merging.
5. **Stage & Commit Cleanly (Subject + Description Required):**
   - Inspect `git status` and `git diff` to ensure no unintended files or debug code are staged.
   - Every commit **must** include both:
     1. A **Conventional Commit subject line** (imperative mood, <= 72 chars):
        - `feat: ...`, `fix: ...`, `content: ...`, `chore: ...`, `docs: ...`, `release: ...`
     2. A **blank line followed by a clear commit description (body)** explaining *what* changed and *why* (bullet points or concise sentences), so GitHub commit history is easy for anyone to read without opening diffs.
   - Example:
     ```bash
     git commit -m "feat: add Open Graph and sitemap metadata" -m "- Add OG/Twitter cards and Person JSON-LD in app/layout.tsx
     - Add static app/sitemap.ts and app/robots.ts for search indexing"
     ```
6. **Merge into `staging` & Push:**
   ```bash
   git checkout staging
   git merge --no-ff <type>/<short-description> -m "merge: integrate <type>/<short-description> into staging" -m "Summary of the verified changes merged into staging."
   git push -u origin staging
   ```
   - Delete the merged local branch to keep the workspace clean:
     ```bash
     git branch -d <type>/<short-description>
     ```
7. **Promote `staging` -> `main` (Production Release):**
   - Only promote to `main` after `npx tsc --noEmit` and `npm run build` pass on `staging` (and either the owner asks to release or approves the `staging` update):
     ```bash
     git checkout main
     git pull origin main
     git merge --no-ff staging -m "release: promote staging to main" -m "Summary of changes released to production."
     git push origin main
     ```
   - Sync `staging` with `main` afterward (`git checkout staging && git merge --ff-only main && git push origin staging`) or leave `staging` ready for the next branch.
   - **Vercel Auto-Deploy:** Pushing to `staging` updates the Vercel Preview deployment; pushing to `main` updates the live Vercel Production site (`mahimchouhan-portfolio.vercel.app`).

---

## 4. Repository Cleanliness & Security Regulations

1. **Identity Check:** Ensure local Git author is always configured as:
   - `user.name`: `Mahim Chouhan`
   - `user.email`: `mahimbrandslive@gmail.com`
   *(Do not rely on global Git config if it belongs to another account.)*
2. **Forbidden Files (Never Commit):**
   - `node_modules/`, `.next/`, `out/`, `next-env.d.ts`
   - `.DS_Store` or any OS thumbnail/metadata files
   - `.env`, `.env.local`, API keys, tokens, or credentials
   - Temporary scratch scripts or log files
3. **Media & Asset Hygiene:**
   - Store images in `public/img/` in `.webp` format whenever possible.
   - If an image is replaced or a project is removed from `data/projects.json`, remove the orphaned image file in the same branch.
4. **History Protection:**
   - **Never** run `git push --force` on `main` or `staging`.
   - **Never** run `git reset --hard` on uncommitted work without owner approval.

---

## 5. Git Upload & Troubleshooting Guide

- **Remote:** `origin` -> `https://github.com/mahimchouhan/mahimchouhan-portfolio.git`
- **Credential Helper (macOS):** `osxkeychain`

### Pre-Push Checklist
- [ ] `git status` is clean of untracked junk (`.DS_Store`, `.next/`, `out/`, `.env*`).
- [ ] `git config user.email` returns `mahimbrandslive@gmail.com`.
- [ ] `npx tsc --noEmit` and `npm run build` passed after the final edit.
- [ ] Work was committed on a dedicated branch and merged into `staging`.
- [ ] Production (`main`) is only updated when explicitly promoting a verified `staging` state.

### If `git push` Fails with Authentication or `Repository not found`
- GitHub returns `Repository not found` if `osxkeychain` sends stale or wrong-account credentials.
- **Never** store tokens in `.git/config`, scripts, or repo files.
- Inform the owner clearly and ask them to run:
  ```bash
  printf "protocol=https\nhost=github.com\n" | git credential-osxkeychain erase
  git push -u origin <branch>
  ```
  and sign in with username `mahimchouhan` and a GitHub Personal Access Token (`repo` / **Contents: Read and write**).
