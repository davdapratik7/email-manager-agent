# Gmail filters (Apps Script)

The Gmail connector has no filter tool, so filters for the fixed senders in
`.claude/skills/email-manager/preferences.md` are made here with the Gmail
advanced service.

- `listFilters()` logs every existing filter: criteria -> labels added / removed.
- `previewFilters()` is a dry run of `createFilters()`. It changes nothing.
- `createFilters()` creates the rules in `Config.js`. It skips a rule when a
  filter with the same criteria already exists, or when none of its labels exist
  (labels are never created). Filters only act on new mail.

Rules marked `verify: true` use a guessed sender address or folder name: check
them against your mail and labels before running `createFilters()`.

## Sync with the repo

Copied from kharch-tracker:

- Repo -> script: a push to `main` that changes this folder runs
  `.github/workflows/gmail-filters-deploy.yml`, which runs `clasp push`. It stops
  if the editor has changes that are not in the repo (run the pull first, or
  run it by hand with `force`).
- Script -> repo: `.github/workflows/gmail-filters-pull.yml` runs every 6 hours
  (or by hand from the Actions tab) and commits editor changes to `main`.

Neither workflow runs any function, so they never touch Gmail.

## One-time setup

1. Create a standalone Apps Script project (script.google.com -> New project),
   or run `clasp create --type standalone --title "Gmail Filters"` in this folder.
2. Put its script id in `.clasp.json` (`scriptId`) and commit it.
3. Add the `CLASPRC_JSON` secret to this repo (the same `~/.clasprc.json` used for kharch-tracker works):
   `Get-Content -Raw "$env:USERPROFILE\.clasprc.json" | gh secret set CLASPRC_JSON -R davdapratik7/email-manager-agent`
4. Enable the Apps Script API for your account: https://script.google.com/home/usersettings
5. First push: run the deploy workflow by hand with `force` = true (the new
   project's empty editor file would otherwise stop the safety check), or run `clasp push` locally.
6. In the editor: run `listFilters`, then `previewFilters`, and authorize the
   Gmail scopes. Run `createFilters` when the preview looks right.
