# BMC Ticket Tools

One browser app for the daily BMC ticket work: the WhatsApp report image, the daily, monthly and outstanding email reports, and the customer satisfaction survey. Your ticket files never leave the browser.

### [Open BMC Ticket Tools →](https://thisisskay.github.io/bmc-ticket-tools/)

Works in Edge or Chrome, on a computer or a phone. Nothing to install.

![BMC Ticket Tools with a made-up BMC export loaded: three tabs at the top, each with a green tick, and the WhatsApp report dashboard](docs/guide/img/hero.jpg)

**Contents:** [Daily routine](#the-daily-routine) · [Getting started](#1-getting-started) · [WhatsApp Report](#2-whatsapp-report) · [Email Reports](#3-email-reports) · [Customer Survey](#4-customer-survey) · [On a phone](#5-on-a-phone) · [Troubleshooting](#6-troubleshooting) · [Privacy](#privacy) · [Legacy standalone tools](#legacy-standalone-tools) · [For developers](#for-developers)

## The daily routine

1. **Export from BMC:** the All Tickets report, as Excel (`.xlsx`).
2. **Load it once:** open the app and press **Load BMC export**. All three tabs get it.
3. **WhatsApp:** Dashboard → **Save as JPEG** or **Copy image** → post in the group.
4. **Email:** check the date → **Open in Outlook + paste report** → <kbd>Ctrl</kbd>+<kbd>V</kbd> → Send.
5. **Survey:** load the contact list → **Find matches** → Confirm → **Open in Outlook** → Send.

## How to use it

A step-by-step visual guide. Every screenshot uses made-up tickets, names and addresses. The yellow numbers in each picture match the numbered points above it.

### 1. Getting started

One file feeds all three tabs. Load it at the top and each tab reads it in the background, so you never upload the same export three times.

#### Open the app

The bar at the top is always there, whichever tab you are on.

1. **The three tabs:** WhatsApp Report, Email Reports and Customer Survey. Switching tabs keeps your work in each one.
2. **Load BMC export:** choose the Excel file once for all three tabs. You can also drag the file onto this box.
3. **Dark / Light:** switches the whole app, including all three tabs.

"Files stay in this browser": tickets are read on your PC only. Nothing is uploaded to a server.

![The app just opened, with markers on the three tabs, the Load BMC export box and the Dark button](docs/guide/img/s01-open.jpg)

#### Load the BMC export

Press **Load BMC export** and pick the file. Each tab shows a small badge as it reads the file:

| Badge | Meaning |
| --- | --- |
| … | Still reading the file. Wait a moment. |
| ✓ | Loaded and ready in that tab. |
| ! | Needs a look. The file box next to the tabs says what to check. On a computer you can also point at the badge. |

The box then shows the file name, "Loaded in all three tabs" and the time you loaded it.

![Top bar after loading: a green tick on each tab and the file name, loaded in all three tabs](docs/guide/img/s02-loaded.jpg)

#### If a tab shows "!"

Here a team rota was loaded by mistake instead of a BMC export, so every tab shows "!". The box explains: "choose the required columns in Column Mapping".

- **Wrong file:** press **Load BMC export** again and pick the right one.
- **Right file, unusual columns:** open that tab and pick the missing column in its column settings.
- **"This tab now uses a different file":** you uploaded another file inside one tab. Load the export again at the top so all tabs match.

![Top bar with an exclamation mark on each tab after a team rota was loaded instead of a BMC export](docs/guide/img/s03-warning.jpg)

#### Good to know

- **"Leave this page?"** If you close or reload the tab while a file is loaded, the browser asks first. Ticket data is never saved, so a reload means loading the export again.
- **What is remembered** in this browser: column choices, engineer teams, email recipients and text, the survey draft and group ticks. Never ticket rows or customer lists.
- **Dark mode** is easier on the eyes at night. Report images and emails always come out light.

![The Customer Survey tab in dark mode](docs/guide/img/d01-dark.jpg)

### 2. WhatsApp Report

Makes the daily report image for the WhatsApp group: new, pending and closed tickets per team. The first time takes a few minutes of setup. After that it opens straight on the dashboard.

<details>
<summary><b>Show the 7 steps, with screenshots</b></summary>

#### Step 1 · Column Mapping (first time only)

The app matches each BMC column to what the report needs. With a normal BMC export they are all found automatically.

1. Each box names a field (Ticket ID, Status, Submit Date …) and the BMC column it uses. Fields with a red star are required.
2. "Required columns are mapped" means you can carry on.
3. Press **Save Mapping & Continue**. Your choices are remembered for every future export.

![Column Mapping page with every field matched and a Save Mapping and Continue button](docs/guide/img/w01-mapping.jpg)

#### Step 2 · Engineer Selection

Tell the app which engineers belong to EUC, System and Network. The report counts only these engineers' tickets.

1. **Use BMC suggestions** fills the teams from each engineer's usual Assigned Group. Check the result.
2. Each team has an **Add engineer** list and a remove button on every name.
3. **Review / Unassigned** lists engineers who are in no team, so they stay out of every total. Move anyone who belongs to you.

Done once. When someone joins or leaves, come back here. JSON / CSV / Import save or load the team lists.

![Engineer Selection with EUC, System and Network teams filled from BMC suggestions](docs/guide/img/w02-engineers.jpg)

#### Step 3 · Rules (optional)

Rules decide which BMC statuses count as New, Pending, Closed and so on, and which words in a ticket make it Onboarding, Offboarding, Schedule or Incident. The defaults suit a normal BMC export. Change them only if a status or category shows up wrong, then press **Save Rules & Open Dashboard**.

![Status and Category Rules page with editable keyword lists](docs/guide/img/w03-rules.jpg)

#### Step 4 · Dashboard: check and save the image

1. **Save as JPEG** (or Save as PNG) downloads the report image, sized for easy reading in WhatsApp.
2. **Copy image** copies it, so you can paste it straight into WhatsApp Web or WhatsApp Desktop with <kbd>Ctrl</kbd>+<kbd>V</kbd>.
3. **Filters** (created from/to, team, status, category, search) narrow what you see. Reset clears them. "Daily logic" underneath explains exactly how New, Closed and Pending are counted.
4. **Feedback form counts:** type today's numbers per team. They appear in the report's Feedback Form table.

The report date is today. The chip at the top right says "Validation clear" or "N items to review": click it to see what needs checking.

![Report Dashboard with Save as JPEG, Copy image, the filters and the feedback inputs marked](docs/guide/img/w04-dashboard.jpg)

#### Step 5 · The image you post

This is the exact file **Save as JPEG** produced from the made-up export. It is named after the report date, for example `BMC_Ticket_Report_2026-12-16.jpg`. It shows new tickets per team, pending and closed per team, the pending breakdown and the feedback counts.

![The exported WhatsApp report image with bar charts and tables for EUC, System and Network](docs/guide/img/w06-whatsapp-export.jpg)

#### Step 6 · Ticket lists under the report

Below the preview, open any list to check the numbers behind the image: **Pending breakdown**, **Closed on report date**, **Pending tickets** and **Out of scope by Assigned Group**. **Ticket Data** in the left menu shows every imported row in one table.

![The Closed on report date list opened under the report](docs/guide/img/w05-lists.jpg)

![The Ticket Data table with every imported row](docs/guide/img/w07-ticketdata.jpg)

#### Step 7 · Back up your setup

**Configuration** saves your teams, rules and column choices to a JSON file. Ticket rows are never included.

1. **Export configuration** downloads the backup. Keep it, or give it to a colleague.
2. **Choose JSON** loads a backup on a new PC or browser.

![Configuration page with Export configuration and Choose JSON buttons](docs/guide/img/w09-config.jpg)

</details>

### 3. Email Reports

Builds the daily ticket email, the monthly pending report and the outstanding tickets report as an Outlook-safe email. Nothing is sent for you: you always press Send yourself.

<details>
<summary><b>Show the 8 steps, with screenshots</b></summary>

#### Step 1 · Email setup (first time only)

The first time you open the tab, Email setup asks for the usual recipients and wording.

1. **To:** who gets the report. Separate several addresses with `;`.
2. **CC** (and BCC under it) if needed.
3. **Subject template:** `{date}` becomes the report date.
4. **Save settings.** Reopen it any time with **Email settings** at the top right.

The same window also holds the greeting and opening line, an optional header logo, the monthly and outstanding wording, your sign-off details and signatures. Its Export / Import buttons back the settings up.

![Email setup window with To, CC, the subject template and Save settings marked](docs/guide/img/e01-setup.jpg)

#### Step 2 · Report options

1. **Report content:** Daily activity, Monthly pending tickets or Outstanding tickets.
2. **Report date:** the day the email covers.
3. **Assigned group:** all groups, or one.
4. **Contracts:** all, or the customers you pick.
5. **Ticket scope:** leave out or include EVT monitoring tickets.
6. **Lists in the daily email:** tick which ticket lists go under the counts (created, closed/resolved, outstanding). Remembered.
7. **Use latest activity date** jumps to the newest day in the export.

![Source data and report options with seven controls marked](docs/guide/img/e02-options.jpg)

#### Step 3 · Check the numbers

**03 / Daily report** shows the counts (created, closed/resolved, outstanding, in scope) and summaries by assigned group and by ticket type.

1. Press **Show ticket lists** to see the tickets behind each number before you send.

![Daily report counts and summary tables, with the Show ticket lists button marked](docs/guide/img/e03-daily.jpg)

![The ticket lists opened under the daily report](docs/guide/img/e03b-lists.jpg)

#### Step 4 · Choose the look and how to send

1. **Email theme:** four styles (A to D), all safe for Outlook.
2. **Email client:** Classic Outlook, New Outlook or Gmail. The buttons change to suit it.
3. **Signature:** none (use Outlook's own), or a saved profile.
4. **Open in Outlook + paste report:** the everyday button (step 5).
5. **Copy formatted email:** copies the report to paste into any new email (this is the one to use for Gmail).
6. **Download .html:** keeps a copy of the email as a file.

Classic Outlook also offers a `.ps1` draft helper; New Outlook offers an `.eml` file. If a yellow note says sender details are missing, add them in Email settings or choose a signature.

![Email preview and export controls with six items marked, above the To, Cc and Subject preview](docs/guide/img/e04-export.jpg)

#### Step 5 · Send it from Outlook

1. Check the preview: To, Cc, Subject and the email itself.
2. Press **Open in Outlook + paste report**. With "All contracts" the browser first asks you to confirm the customer scope: press OK.
3. Outlook opens a new message with To, Cc, Bcc and the subject filled in. The report is already copied.
4. Click in the message body and press <kbd>Ctrl</kbd>+<kbd>V</kbd>.
5. Check it, then press **Send** in Outlook.

> **If nothing opens,** Outlook is not your default email app. In Windows Settings → Apps → Default apps, choose Outlook for email (MAILTO), or use **Copy formatted email** and paste into a new Outlook message.

![The generated daily email preview with a navy header and three count boxes](docs/guide/img/e05-email.jpg)

#### Step 6 · Monthly pending tickets

Set **Report content** to **Monthly pending tickets** for the month-end list of open tickets with their age.

- **Reporting / export date:** the date the report is "as at".
- **Ticket types** and **Raw statuses:** untick "All" to pick some (<kbd>Ctrl</kbd>+click for several).
- **Assigned groups / teams** and **Email layout** (list order, group by assigned group).
- **Use weekly ageing setup** fills a ready-made choice. **Save report setup** remembers yours.

![Monthly pending tickets options: date, ticket types, statuses and groups](docs/guide/img/e07-monthly-options.jpg)

![The monthly pending tickets email preview](docs/guide/img/e07b-monthly.jpg)

#### Step 7 · Outstanding tickets

**Outstanding tickets** lists every open ticket with how many calendar days it has been open, counted from the **Age reference date**. The same type, status and group choices apply.

![Outstanding tickets options](docs/guide/img/e08-outstanding-options.jpg)

![The outstanding tickets email preview](docs/guide/img/e08b-outstanding.jpg)

#### Step 8 · Your sign-off and signatures

1. In **Email settings**, fill in your name, job title, company and office phone. Blank lines are left out of the sign-off.
2. **Signature profiles:** save one or more signatures (bold, italic, underline, links, an image) and pick one in step 4.

![Email settings scrolled to the sender details and signature profiles, with made-up values](docs/guide/img/e09-signature.jpg)

</details>

### 4. Customer Survey

Finds the customers whose tickets were resolved on a chosen day and prepares one survey email with them all in **BCC**, so nobody sees anyone else's address. It never sends anything: you check the email and press Send.

<details>
<summary><b>Show the 10 steps, with screenshots</b></summary>

#### Step 1 · The Survey tab

1. **Survey draft:** the email text. Its badge says Ready, Link needed or Check.
2. **1 / BMC export:** already filled from the top bar.
3. **2 / Customer directory:** your customer contact list (for example the copy on SharePoint).
4. **Clear all data** removes the files, matches and decisions when you finish.

![Customer Survey tab with the Survey draft button, BMC export, customer directory and Clear all data marked](docs/guide/img/v01-start.jpg)

#### Step 2 · Set up the survey email (once)

Press **Survey draft**. You can do this before loading any file. It is saved in this browser as you type.

1. **To** (optional): for example your team mailbox. Customers always go in BCC, so leave this empty if you like.
2. **Subject.**
3. **Survey link:** the full link to your form, starting with `https://`.
4. **Message:** `{link}` is replaced by the survey link.
5. **Done.** "Forget saved survey settings" resets everything to the defaults.

![Survey email draft window with To, Subject, Survey link, Message and Done marked](docs/guide/img/v02-draft.jpg)

#### Step 3 · Load the customer contact list

Press **Choose directory file** (or drop the file). Excel, CSV and tab-separated TXT all work.

1. The file name and the number of rows read.
2. **File settings and columns:** the columns found. Only the email column is required.

Accepted layouts:

- **Name** and **Email** (two columns).
- **First Name**, **Middle Name**, **Last Name** and **E-mail**, as in an Outlook contacts export.
- Rows with **only an email**: the name is guessed from the address (`nora.example@…` → Nora Example).
- A company after the name ("Alex Example - Example Pte Ltd") is ignored for matching.

![Customer directory loaded, with the file name and the First, Middle, Last Name and E-mail column choices marked](docs/guide/img/v03-directory.jpg)

#### Step 4 · Choose the day and groups

1. **Survey day:** the latest day with resolved tickets is picked for you. Change it if needed.
2. **EUC assigned groups:** tick EUC, NCC_EUC and/or NCCS_EUC. Your ticks are remembered.
3. The summary says how many tickets will be matched.
4. Press **Find matches**.

Only tickets with status **Resolved** on that day are included. Closed tickets and other teams are left out.

![Survey scope with the day, EUC group ticks, summary and Find matches marked](docs/guide/img/v04-scope.jpg)

#### Step 5 · Review the matches

1. The check of the contact list: records read, names guessed from email addresses, duplicates merged, invalid rows.
2. **Filter** to show one kind of row at a time.
3. **Confirm all unique proposals** confirms every clear match in one go (it asks first). The number shows how many.

Matching uses the **name only**. A clear match arrives with the person already selected but **not yet confirmed**.

![Directory check, filter and Confirm all unique proposals marked](docs/guide/img/v05-review-top.jpg)

#### Step 6 · What each row tells you

| Status | What it means | What to do |
| --- | --- | --- |
| Unique proposal | One person in the list has this name. Already selected. | Covered by Confirm all, or press Confirm selected person. |
| Ambiguous | Two or more people share the name (here, two Chris Examples). | Pick the right person yourself, then Confirm selected person. |
| No match | Nobody in the list has this name. | Search by name or email. If they are not there, press No suitable match or Exclude ticket. |
| "name guessed from the email address" | The contact row had no name, so it was read from the address. | Check the address looks right, then confirm. |
| Duplicate ticket ID | The same ticket number appears twice in the export. | Check the source row. Confirm all skips it. |

Each row has four buttons: **Confirm selected person**, **Exclude ticket**, **No suitable match** and **Reset decision**. A name written surname-first ("Example, Rachel") still finds Rachel Example.

![Review rows with clear matches already selected](docs/guide/img/v05b-review-rows.jpg)

In the next picture: (1) a name guessed from the email address, (2) a ticket with no match.

![A row with a name guessed from the email address and a No match row](docs/guide/img/v05d-review-hard.jpg)

#### Step 7 · Pick the right person when names clash

1. "Ambiguous": two Chris Examples in the contact list.
2. **Search all directory records** by name or email.
3. Choose the right **Recipient**. The address shows underneath.
4. **Confirm selected person.**

> **Customer's BMC name differs from the contact list?** On that person's row in the contact list, put the name as BMC writes it in First Name and Last Name (for example First "Mei Ling", Last "Example"). Next time they match by themselves.

![An ambiguous row with the search box, recipient list and Confirm selected person marked](docs/guide/img/v06-ambiguous.jpg)

#### Step 8 · Check the list and open the email

1. Every confirmed ticket with the person and address it will go to.
2. The BCC count. Someone with two tickets is counted once.
3. **Open in Outlook (desktop app):** the everyday button.
4. **Open in Gmail:** a new Gmail message in a new tab, for the Gmail account signed in to this browser.
5. **.eml:** a draft file for New Outlook or Outlook on the web.
6. **.ps1:** Classic Outlook helper. Right-click → Run with PowerShell.
7. **Copy BCC addresses:** for any other mail app. Paste into Bcc only.

At most 500 people per email. Long lists (over about 50 for Outlook, about 200 for Gmail) do not fit in one link: the BCC addresses are copied for you to paste into Bcc.

![Confirmed recipients, the BCC count and the five send buttons marked](docs/guide/img/v07-step5.jpg)

#### Step 9 · Confirm, then send from Outlook

1. A last check: survey day, groups, BCC count, To and subject.
2. **Open in Outlook** opens a new, unsent message with the customers in **Bcc**.

In Outlook, check the Bcc line and the message, then press **Send**. **Cancel** opens nothing.

> If a new file starts loading, the send buttons turn grey until it has loaded, and any open confirmation closes. That way the old list can never be sent by mistake.

![Open a new message in Outlook confirmation window with the summary and the Open in Outlook button marked](docs/guide/img/v08-send.jpg)

#### Step 10 · Why To is refused sometimes

Anyone in To can be seen by every customer who receives the survey. So To can never hold an address from the customer contact list, even a customer from another day.

1. A customer's address was typed in To.
2. The draft window explains the problem.
3. The badge changes to **Check**, and every send button refuses until To is fixed.

Fix: delete it from To, or leave To empty. Your own team mailbox is fine, as long as it is not in the contact list.

![Survey draft window refusing a customer address in To, with the warning and the Check badge marked](docs/guide/img/v09-to-refused.jpg)

</details>

### 5. On a phone

The same link works on a phone. The tabs sit in a row under the file box, and each tab stacks into one column. Load the export from the phone's Files app.

<img src="docs/guide/img/m01-phone-top.jpg" width="250" alt="The app on a phone with the file loaded and the Survey tab open"> <img src="docs/guide/img/m02-phone-review.jpg" width="250" alt="Survey review rows stacked on a phone"> <img src="docs/guide/img/m03-phone-email.jpg" width="250" alt="The Email Reports daily report on a phone">

Sending works best on the work PC: Open in Outlook needs the Outlook desktop app, and the Gmail button needs Gmail signed in to the same browser.

### 6. Troubleshooting

| What you see | Why | What to do |
| --- | --- | --- |
| A tab shows "!" | Wrong file, or a required column is missing. | Read the file box at the top (on a computer, point at the badge). Load the right export, or pick the column in that tab's column settings. |
| "This tab now uses a different file" | A file was uploaded inside one tab only. | Load the export again with **Load BMC export** at the top. |
| "Could not decode this CSV" | The CSV was saved by older Windows Excel. | Open **File settings and columns**, choose Windows-1252, or save the file again as CSV UTF-8. |
| Open in Outlook does nothing | Outlook is not the default email app. | Windows Settings → Apps → Default apps → set Outlook for email. Or use **Copy formatted email** / **Copy BCC addresses**. |
| The Gmail tab does not open | The browser blocked the pop-up. | Allow pop-ups for this site (icon at the right of the address bar), then press the button again. |
| `.ps1` window flashes and closes | Your PC blocks PowerShell scripts. | Use **Open in Outlook** instead. |
| "The To line has a customer address" | A customer would see that address. | Remove it from To, or leave To empty. |
| Survey send buttons are grey | A new file is still loading. | Wait until it has loaded, then check the recipients again. |
| A customer shows No match | Their BMC name differs from the contact list. | Search by email in that row, and fix their row in the contact list (First / Last Name as BMC writes it). |
| Survey draft badge says "Link needed" | The message has `{link}` but no link is set. | **Survey draft** → paste the full `https://` link. |
| Over 500 recipients | Outlook's usual limit for one email. | Tick fewer groups and send in two emails. |
| Email shows the wrong day | The report date is not the day you want. | Change **Report date**, or press **Use latest activity date**. |
| Settings gone on a new PC | Settings live in each browser. | WhatsApp: **Configuration** → Export / Choose JSON. Email: **Email settings** → Export / Import. |

## Privacy

- Ticket files are read in your browser only. There is no server and nothing is uploaded; closing or reloading the tab clears them.
- The browser remembers settings only: column choices, engineer teams, rules, feedback counts and the theme (WhatsApp); recipients, wording, sender details, signatures and the logo (Email); the draft text, survey link, To line, group ticks and date order (Survey). Never ticket rows, contact lists or survey decisions.
- Nothing is sent for you. Every email opens as an unsent draft that you check and send yourself.
- The app makes no requests outside this site (fonts are bundled or system fonts). The only hand-offs are the ones you click: opening Outlook or Gmail with a draft.
- The app is hosted on public GitHub Pages. Your files are still read only in your browser, but check your organization's rules before using real customer information.
- This repository holds fictional sample data only. Never commit a real BMC export, a contact list, real names or screenshots of real tickets.

## Legacy standalone tools

Before the unified app, each tool had its own page. They now live under `/legacy/`, still work and are kept for reference, but use **[BMC Ticket Tools](https://thisisskay.github.io/bmc-ticket-tools/)** for daily work: it has the same three tools plus one shared upload.

| Tool | Standalone page | More information |
| --- | --- | --- |
| WhatsApp report (the original NCC dashboard) | [Open](https://thisisskay.github.io/bmc-ticket-tools/legacy/whatsapp/) | [How the report counts tickets](docs/whatsapp-report.md) |
| Daily Pivot & Email Report | [Open](https://thisisskay.github.io/bmc-ticket-tools/legacy/daily-email/) | [prototype/daily-email/README.md](prototype/daily-email/README.md) |
| Customer Survey matching | [Open](https://thisisskay.github.io/bmc-ticket-tools/legacy/customer-survey/) | [prototype/customer-survey/README.md](prototype/customer-survey/README.md) |

Only these separate pages are legacy. The app's tabs run the same code: the WhatsApp Report tab is the original page's code (`src/`), and its report image is byte-identical to the original page's (checked automatically). The Email Reports and Customer Survey tabs load the `prototype/` pages inside the app. None of that code can be removed.

## For developers

Requirements: Node.js 20+.

```bash
npm ci
npm test && npm run test:email && npm run test:survey && npm run typecheck
npm run dev        # http://localhost:5173/ (the app) and /legacy/whatsapp/ (old WhatsApp page)
```

- Builds, browser checks, deployment and project structure: [docs/development.md](docs/development.md)
- How the WhatsApp report counts tickets (rules, column mapping, classification, export): [docs/whatsapp-report.md](docs/whatsapp-report.md)
- How the project got here, from the first commit to today: [TIMELINE.md](TIMELINE.md)
- Work in progress, decisions and the golden baseline: [docs/merge/](docs/merge/), starting with [HANDOFF.md](docs/merge/HANDOFF.md)
- The screenshots in this README come from `scripts/guide/capture.mjs` with made-up data: see [README screenshots](docs/development.md#readme-screenshots).

## License

BMC Ticket Tools is open source under the [MIT License](LICENSE): anyone may use, copy, change and share it, including commercially, as long as the copyright notice and license text stay with it. It comes with no warranty.

Third-party code keeps its own license. SheetJS 0.20.3 (the Excel reader, in `vendor/` and `prototype/*/vendor/`) is under the Apache License 2.0; its license file sits beside it. Packages installed from npm (React, html-to-image, the Figtree font and others) are under their own licenses, listed in `package-lock.json`.
