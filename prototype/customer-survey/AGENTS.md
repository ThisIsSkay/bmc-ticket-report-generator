# Customer Survey guidance

Read HANDOFF.md and README.md. Owner rules (2026-11-26): the survey covers tickets
with status exactly Resolved whose Resolved date is the chosen day (default: latest),
restricted to explicitly ticked EUC Assigned Group values (2026-12-14); the output is ONE unsent Outlook
draft (.eml, Classic Outlook .ps1, or a Gmail compose tab opened in this browser —
owner, 2026-12-15) with confirmed recipients in BCC only. Never
send, never put customers in To or Cc, no cooldown or other eligibility rules
without a new owner instruction. Matching uses the name only. A 'Unique proposal'
arrives with its person pre-selected but not confirmed; it is confirmed per row or
with the owner-approved 'Confirm all unique proposals' button (asks first, skips
duplicate ticket IDs). Every other row needs an explicit per-row decision.
Use fictional fixtures only. Never commit customer exports, directory data or
stakeholder names. Render source fields as text or HTML-escaped strings.
Keep source data and decisions in tab memory; do not add tracking or external APIs.
The only outside hand-off is the user-clicked Gmail compose link (lib/draft.mjs
gmailComposeUrl): it passes Bcc, To, subject and message to the user's own Gmail and
never sends; too-long lists leave Bcc out of the link and copy it for pasting.
Only lib/settings.mjs may write storage: draft text, survey link, To line, group
ticks and date order. Never store ticket rows, names, directory records or decisions.
Preserve src/ and the separately maintained daily/monthly report prototype.
Run npm run test:survey, npm test, npm run typecheck and npm run build:gh-pages.
Use scripts/verify-survey.mjs for browser flows. Main changes trigger deployment;
follow the owner's current authorization and coordinate with the shared repository.
