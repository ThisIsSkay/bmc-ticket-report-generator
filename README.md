# BMC Ticket Report Generator

🧩 **[Open BMC Ticket Tools — unified app (preview)](https://thisisskay.github.io/bmc-ticket-report-generator/app/)** — **new:** the WhatsApp report, the email reports and the customer survey in one place, with one light/dark theme. Please test it and report problems (see [Testing the unified app](#testing-the-unified-app)).

🌐 **[Open the BMC Ticket Report Generator](https://thisisskay.github.io/bmc-ticket-report-generator/)** — existing NCC screenshot/JPEG dashboard (live, unchanged).

✉️ **[Open Daily Pivot & Email Report (Prototype)](https://thisisskay.github.io/bmc-ticket-report-generator/daily-email/)** — the email reports page on its own (unchanged).

👥 **[Customer Survey matching preview](https://thisisskay.github.io/bmc-ticket-report-generator/customer-survey/)** — upload ticket and directory files, review suggested recipients; no emails are sent. [Review handoff](prototype/customer-survey/HANDOFF.md).

### BMC Ticket Tools — unified app (preview)

The unified app at **`/app/`** puts the three tools behind one tool bar: **WhatsApp Report · Email Reports · Customer Survey**, with one light/dark toggle.

- **WhatsApp Report** is the live app itself. Its report image is byte-identical to the one exported from the original page (checked automatically).
- **Email Reports** and **Customer Survey** are the same pages as the separate links above, shown inside the app and restyled to match. Their code, calculations and generated files are unchanged.
- **One BMC export for all three tabs:** choose or drop the export once on **Load BMC export** in the tool bar. WhatsApp, Email and Survey each load it, exactly as if it had been chosen in that tab, and each tab shows ✓ (loaded) or ! (check this tab: hover for why). Each tab's own upload still works; a tab that then uses a different file shows !. The file stays in this browser tab only.
- Closing or reloading `/app/` while a file is loaded asks "Leave this page?" first.
- Each section keeps its own upload for now. Switching sections keeps your files and selections until you reload or close the tab.
- The original pages stay available while the unified app is tested. The merge plan, safety checks and results are in [docs/merge/](docs/merge/).

#### Testing the unified app

1. Open the unified app link above. Try each section with its fictional sample first (**Load bundled sample workbook**, **Load fictional sample**, **Load fictional tickets** + **Load fictional directory**).
2. Then use the same daily BMC export you normally use and compare with the original pages: the WhatsApp image, email preview, Classic Outlook draft (`.ps1`), `.eml`, Excel attachment and survey matches should be identical.
3. Switch between sections and between light and dark; nothing you loaded should be lost.
4. Report anything that differs, with the section, the steps, and a screenshot without customer data.

### Daily Pivot & Email Report — prototype preview

This is an **early prototype** that is kept apart from the main NCC screenshot tool: a skeleton for automating the daily email, with a human check before anything is sent. Its code is in [`prototype/daily-email/`](prototype/daily-email/). It is published on its own page and inside the unified app.

1. Open **Daily Pivot & Email Report (Prototype)** above and select **Load fictional sample** or upload a BMC Excel/CSV file.
2. Choose the report date and filters. Check the **created today**, **closed/resolved today**, and pivot-style ticket summaries.
3. Select **Email settings** to configure saved To/Cc, subject, sender details or signature, and email client. Pick one of the four email themes (A–D) above the preview.
4. For **Classic Outlook on Windows**, choose **Download Classic Outlook draft (.ps1)**. Right-click the downloaded helper and select **Run with PowerShell**. It uses the user's configured Outlook profile to open an **unsent editable draft** and saves a Unicode `.msg` beside the helper; no email login or automatic sending. If Windows policy blocks the helper, use **Copy formatted email** into a new Outlook message instead.
5. For **New Outlook / Gmail**, use **Download .eml**, **Copy formatted email**, or **Download .html** as applicable. `.eml` is not the preferred Classic Outlook route because it may open as raw MIME/Base64 plain text.
6. To include a company logo, open **Email settings → Signature profiles**, paste a PNG/JPEG into the rich editor or choose **Insert PNG/JPEG**, then save. If copying a signature from Outlook omits the logo, insert the image file separately. The Classic Outlook draft helper creates CID image attachments; `.eml` exports also embed the logo inline.

**Prototype status:** the layout and pivot summary may still change, and the result has not yet been checked in Classic Outlook itself. No emails are sent automatically. The prototype processes ticket uploads locally in the browser; only fictional sample data is committed. The preview is hosted on public GitHub Pages, so check your organization's rules before testing with actual customer information.

The [existing NCC dashboard](https://thisisskay.github.io/bmc-ticket-report-generator/) and its screenshot export remain unchanged.

A local-only React/TypeScript web app for turning the daily AsiaPac/BMC Excel export into the Excel-style landscape report shown in the supplied reference screenshot, with one-click WhatsApp-friendly JPEG export.

[**Test Daily / Monthly email reports**](https://thisisskay.github.io/bmc-ticket-report-generator/daily-email/) — separate prototype with pending-ticket Excel export and Outlook draft preparation.

## Daily workflow

1. Upload the fresh BMC `.xlsx`, `.xls`, or `.csv` export.
2. The app automatically recommends the worksheet containing the largest data table. This is useful for the supplied **AsiaPac All Tickets Report - Dynamic Preview** workbook, where the raw ticket table is not the first worksheet.
3. Confirm the automatically detected BMC columns.
4. Select the engineers who belong to **EUC**, **System**, and **Network**.
5. Confirm/edit status and category rules.
6. Open **Report Dashboard** and save the report as JPEG.

The engineer selection is remembered in browser local storage for the next day's export.

## Engineer selection defines report ownership

The BMC system is shared with teams this report does not cover (for example application or NOC teams). Ownership is decided by **your explicit engineer selection**, never by group names, and no team name is hard-coded anywhere in the source.

**A ticket contributes to EUC/System/Network metrics only if its Assigned Engineer has been explicitly selected for one of those teams.**

- An engineer can be selected for EUC, System, or Network.
- Matching is case-insensitive and trims surrounding spaces.
- One engineer/alias cannot belong to multiple teams.
- The picker is populated from the names in the uploaded file.
- **Use BMC suggestions** is an explicit, optional action: it proposes engineers based on their dominant EUC/System/Network **Assigned Group** during the latest 90 days present in the workbook. Nothing is selected automatically on import.
- Every engineer you do not select stays **Review / Unassigned / out of scope** and is excluded from all three team totals. This is how other BMC teams are kept out of the report without naming them in code.
- A blank Assigned Engineer is never auto-assigned from its Assigned Group; it stays out of scope.
- Advanced aliases/spelling variations can still be edited and imported/exported as JSON or CSV.

### Out-of-scope transparency

Two diagnostics show exactly what the report excluded. Both live in the configuration UI only and never appear in the exported image:

- **Engineer Selection screen** — each unselected engineer with their ticket count and the Assigned Groups they work in.
- **Report Dashboard** — an *Out of Scope / Unassigned by Assigned Group* table (group name, ticket count).

## Internal daily clock

The dashboard contains a live device clock. The clock automatically determines the report day and rolls over when the local date changes.

The exported report uses these daily rules:

- **New Tickets** = unique tickets whose **Submit Date** is the report day, regardless of current BMC status. A ticket may therefore count as both New and Closed if it is raised and resolved on the same day.
- **Closed** = unique tickets whose raw BMC status is **Closed** or **Resolved** and whose **Resolved Date** is the report day. Cancelled/Canceled tickets are never Closed throughput.
- **On/Offboarding** = all active/non-terminal tickets categorized as **Onboarding** or **Offboarding** only.
- **Pending** = every other active/non-terminal ticket after Onboarding and Offboarding are separated. This includes Schedule/FSC work, Pending, Work in Progress/In Progress, Waiting User Reply, On Hold, and other active tickets.
- **Closed** and **Cancelled** are terminal and never contribute to the current Pending bucket.

### Exported Pending Breakdown

The upper-right summary box for each team is intentionally tied to the same Pending number shown in the Pending & Closed chart/table.

For each team:

- **Pending Breakdown — Total** = the report's Pending total.
- **Work in Progress** = tickets normalized to Work in Progress.
- **Waiting User Reply** = tickets normalized to Waiting User Reply.
- **On Hold** = tickets normalized to On Hold.
- **Pending** = all remaining tickets in the report Pending population. This normally represents BMC Pending tickets, but also acts as the summary catch-all for any active status that does not have its own exported line, so the four breakdown lines always add back exactly to the Pending total.

The separate Report Dashboard diagnostic can still split the same Pending population by ticket kind (INC / SRV / other) and Assigned Group. That diagnostic is UI-only and is never included in the exported image.

All dashboard blocks use the same normalized ticket records. Duplicate Ticket IDs are counted once in report metrics — deterministically keeping the row with the most recent lifecycle information (latest Resolved Date, then latest Submit Date, then the later export row) — while every raw row remains visible in the detail screen.

## BMC raw export compatibility

The column detector is tuned for the supplied AsiaPac raw export and recognizes these mappings automatically:

| Report field | AsiaPac/BMC column |
| --- | --- |
| Ticket ID | `Ticket ID` |
| Assigned To | `Assigned Engineer` |
| Status | `Status` |
| Ticket type/category | `Incident Type` |
| Summary/description | `Description` |
| Created date | `Submit Date` |
| Closed date | `Resolved Date` |
| Support group | `Assigned Group` |
| Contract | `Contract Number` / `Contract ID+` |

The mapping screen remains available in case BMC changes column names in a future export.

## Ticket type and category classification

The **Ticket ID prefix** is authoritative — it is the most reliable indicator BMC provides, and it beats any wording found in the description.

| Ticket ID prefix | Ticket type | Category |
| --- | --- | --- |
| `INC…` | Incident | **Incident**, always |
| `SRV…` | Service Request | **Onboarding** / **Offboarding** / **Schedule** from the structured type and description keywords, otherwise **Other** |
| `FSC…` | Forward Schedule | **Schedule**, always |
| `EVT…` | Event | **Other** (monitoring noise, not reportable engineer workload) |
| anything else | Unknown | **Other**, and the prefix is reported in validation rather than guessed at |

Prefix matching is case-insensitive and ignores surrounding whitespace.

An INC ticket stays an Incident even when its description contains words such as "onboarding", "offboarding" or "schedule". Schedule work comes from either an `FSC` ticket or an SRV ticket that matches the schedule rules; only SRV tickets can become Onboarding or Offboarding.

Default description keyword rules for service requests (editable in the UI):

- **Onboarding:** onboarding, onboard, new joiner, joiner
- **Offboarding:** offboarding, terminate access, leaver, termination, resignation
- **Schedule:** forward schedule, preventive maintenance, schedule, scheduling, planned work
- **Incident:** incident, outage, unavailable, error, failure (retained for configuration; the INC prefix decides incidents)

An SRV ticket whose structured Incident Type is `Forward Schedule / Preventive Maintenance` is also classified as Schedule regardless of its description.

## Status defaults

- **New:** new, assigned, created
- **Pending:** pending
- **Closed:** closed, resolved
- **Work in Progress:** work in progress, in progress, wip
- **Waiting User Reply:** waiting user reply, awaiting user, pending user, waiting for user
- **On Hold:** on hold, hold
- **Cancelled:** cancelled, canceled — a separate status that never contributes to Closed throughput or outstanding backlog
- Anything else becomes **Other** until mapped.

Configurations saved by earlier versions that listed cancelled/canceled under Closed are migrated automatically on load.

The supplied AsiaPac raw workbook currently contains BMC values such as Closed, Cancelled, Pending, and Resolved; the editable mapping remains in place for future exports that contain additional states.

## Reference dashboard layout

The export canvas is fixed at **1800×950**, matching the wide proportions of the supplied Excel screenshot:

- upper-left: **New Tickets** column chart;
- lower-left: **Pending & Closed Tickets** chart;
- upper-right: stacked EUC, System, and Network summary boxes;
- lower-right: New Tickets input, Pending and Closed tickets input, and Feedback Form.

The chart panels use the same Excel-like white/grey gradient appearance and team colors:

- EUC — green
- System — dark blue/teal
- Network — purple/magenta

Summary/input blocks use thin black Excel-style borders and compact grey/white cells.

## Image export

The report canvas is the only DOM section captured. Buttons, filters, browser controls, and surrounding application UI are excluded.

- JPEG: **1800×950 × 1.5 = 2700×1425**
- PNG export
- Copy image to clipboard where supported
- Print / Save as PDF
- White background
- Filename: `BMC_Ticket_Report_YYYY-MM-DD.jpg`

## Screens

1. Upload Data
2. Column Mapping
3. Engineer Selection
4. Status & Category Rules
5. Report Dashboard
6. Detailed Ticket Data
7. Configuration Export / Import

## Privacy

There is no application backend. SheetJS reads the workbook in the browser, and all ticket processing stays in the active browser session. Ticket data is not sent to an application API or server. Browser local storage stores only configuration, engineer selections, column mappings, feedback values, the theme, and the email tool's settings (recipients, sender, signatures, logo). The customer survey stores nothing.

The original WhatsApp page uses the Figtree font, bundled with the site (no request to Google Fonts). The unified app at `/app/` uses system fonts. Neither makes requests outside this site.

## Development

Requirements: Node.js 20+.

```bash
npm ci
npm test                 # WhatsApp report (Vitest)
npm run test:email       # email reports
npm run test:survey      # customer survey
npm run golden:check     # every output still matches docs/merge/golden (see docs/merge/BASELINE.md)
npm run dev              # http://localhost:5173/ (WhatsApp report) and /app/ (unified app shell)
```

For a full local preview of every page, including the email and survey pages inside `/app/`:

```bash
npm run build:gh-pages && npm run stage:pages
npx vite preview --mode github-pages      # then open /bmc-ticket-report-generator/app/
NODE_PATH=<dir containing playwright> npm run verify:unified   # 16 browser checks of /app/
```

`package-lock.json` is committed so that CI and local installs are reproducible; use `npm ci` rather than `npm install` unless you are intentionally changing dependencies.

### SheetJS

The project uses **SheetJS 0.20.3**, vendored at `vendor/xlsx-0.20.3.tgz` and referenced from `package.json` as `"xlsx": "file:vendor/xlsx-0.20.3.tgz"`, so `npm ci` installs reproducibly without contacting `cdn.sheetjs.com` on every build.

The committed tarball is the official SheetJS distribution. Its checksum matches the one published by SheetJS:

```bash
md5sum vendor/xlsx-0.20.3.tgz
# aac39517149362ea8123d8a303486c3c
```

Re-verify that checksum after any future dependency update; the npm registry's `xlsx` package is outdated and is deliberately not used.

## Validation behavior

- Empty and invalid workbooks show a clear import error.
- The most likely data worksheet is selected automatically, but can be changed manually.
- Missing required columns block processing.
- Invalid dates are flagged.
- Blank Assigned Engineer values remain unclassified.
- Duplicate engineer aliases across teams block the report until resolved.
- Unknown statuses become Other.
- Service requests matching no category keyword become Other and are counted separately from Event/unknown tickets, which are Other by design.
- Unrecognized Ticket ID prefixes are listed with their counts instead of being treated as INC or SRV.
- Duplicate Ticket IDs remain visible but count once in report totals.
- The detail table retains the original imported columns and rows.

## GitHub Pages

A workflow is included at `.github/workflows/deploy.yml`.

1. Push the repository to GitHub.
2. In **Settings → Pages**, choose **GitHub Actions** as the source.
3. Push to `main` or run the deployment workflow manually.

The workflow tests everything (including the golden check), builds the WhatsApp page and the unified app with Vite, then copies the email and survey pages into `dist/` with `scripts/stage-pages.mjs`. Everything is published from this one branch.

Manual build:

```bash
npm ci
npm test
npm run build:gh-pages
npm run stage:pages
```

## Netlify

- Build command: `npm run build && npm run stage:pages`
- Publish directory: `dist`
- No backend functions or environment variables required.

## Vercel

- Framework preset: Vite
- Build command: `npm run build && npm run stage:pages`
- Output directory: `dist`

## Project structure

```text
src/
  components/ReportCanvas.tsx   Fixed Excel-style export canvas
  config/defaults.ts            BMC column synonyms + default rules
  lib/clock.ts                  Automatic local report date/time
  lib/import.ts                 SheetJS parsing + worksheet recommendation
  lib/normalize.ts              Team suggestions, classification and normalization
  lib/report.ts                 Daily report formulas, filters and validation
  lib/export.ts                 JPEG/PNG/clipboard/print capture
  screens/                      Seven application screens
  test/                         Unit tests
  unified/                      Unified app shell (/app/): tool bar, sections, theme bridge
app/index.html                  Unified app page
prototype/
  daily-email/                  Email reports (daily, outstanding, monthly)
  customer-survey/              Customer survey matching preview
scripts/
  golden/                       Golden output checks (docs/merge/BASELINE.md)
  stage-pages.mjs               Copies the prototype pages into dist/
  verify-*.mjs                  Browser checks
docs/merge/                     Unified app plan, handoff and baseline
public/
  sample-bmc-export.xlsx        Fictional sample data only
  default-team-mapping.json
  default-rules.json
```

The uploaded real BMC workbook is **not** bundled into this repository; the included sample workbook remains fictional.
