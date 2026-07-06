# Deploying The Compendium Method — GitHub Pages

Run these once, from your terminal. Prereq: a GitHub account + git installed (`gh` CLI optional but easiest).

## First deploy

```bash
cd "/Users/flux/Cowork OS/Compendium/compendium-method"
git init -b main
git add .
git commit -m "The Compendium Method v1"

# with GitHub CLI (easiest — creates the public repo and pushes):
gh repo create compendium-method --public --source=. --push

# …or without gh: create an empty public repo named compendium-method on github.com, then:
# git remote add origin https://github.com/<YOUR_USERNAME>/compendium-method.git
# git push -u origin main
```

Then on github.com → your repo → **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main`, folder `/ (root)` → Save.

~2 minutes later the site is live at:

```
https://<YOUR_USERNAME>.github.io/compendium-method/
```

That URL is the one link you share with friends.

## Updating later

```bash
cd "/Users/flux/Cowork OS/Compendium/compendium-method"
git add . && git commit -m "describe the change" && git push
```

Pages rebuilds automatically in a minute or two.

## Post-deploy checklist (one time)

1. **Verify the kit fetches:** open `https://<YOUR_USERNAME>.github.io/compendium-method/kit/bootstrap.md` — you should see raw markdown (the `.nojekyll` file makes this work).
2. **Verify the copy button:** on the live site, the Install section's prompt box should show the full bootstrap prompt with your real site URL substituted in (not `{{KIT_BASE_URL}}`).
3. **Notion template sharing (PRIVATE — decided 2026-07-05):** the dashboard is modeled on the paid Headquarters template, so it never goes on the public site. To let a friend duplicate it: Share → Publish → **Publish to web** with **Allow duplicate as template** ON and **search engine indexing OFF**, then send the URL only to the friend directly (or invite their email with duplicate access). The site and bootstrap already tell friends to ask you for the link.
4. **Empty your Notion trash** (Settings → Trash): three trashed pages from the original dashboard still carry real work project names. They're excluded from duplication, but zero-residue is better before sharing.
5. **Keep the embedded bootstrap in sync:** the install section's prompt is embedded inside `index.html` (`<script type="text/plain" id="bootFallback">`) so it renders even without a server, and it self-upgrades from `kit/bootstrap.md` when hosted. If you edit `kit/bootstrap.md`, make the same edit in the embedded block.

## Privacy posture

Public but unlisted: `noindex,nofollow` meta on the page + `robots.txt` disallowing `/kit/`. Only people with the link find it. Anything that ever feels too personal for that belongs back through the sanitizer, not behind a password.
