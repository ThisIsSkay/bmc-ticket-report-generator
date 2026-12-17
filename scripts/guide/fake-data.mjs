// FICTIONAL data for the README's visual guide (scripts/guide/capture.mjs).
// Every person is "… Example" (or a placeholder), companies are Example Pte Ltd / Sample
// Holdings and every address is @example.com. Never put real tickets, names or addresses here.
import { createRequire } from 'node:module';

const XLSX = createRequire(import.meta.url)('xlsx');

const HEADERS = ['Submit Date', 'Submitter', 'Resolved Date', 'Last Modified Date', 'Customer Company', 'Department', 'Customer Name', 'Priority', 'Status', 'Incident Type', 'Contract Number', 'Ticket ID', 'Description ', 'Assigned Group', 'Assigned Engineer'];
const people = ['Alex Example', 'Jamie Example', 'Priya Example', 'Wei Ming Example', 'Siti Example', 'Daniel Example', 'Example, Rachel', 'Chris Example', 'Nora Example', 'Sam Example'];
const groups = ['NCC_EUC', 'NCCS_EUC', 'NCC_EUC', 'EUC', 'NCC_NETWORK', 'NCC_SYSTEM'];
const engineersFor = { NCC_EUC: ['Eng Amber Example', 'Eng Ben Example'], NCCS_EUC: ['Eng Elena Example'], EUC: ['Eng Ben Example'], NCC_NETWORK: ['Eng Dev Example'], NCC_SYSTEM: ['Eng Chandra Example'] };
const summaries = ['Laptop cannot connect to Wi-Fi', 'Outlook keeps asking for password', 'Printer on level 3 jams', 'New staff laptop setup', 'Teams camera not detected', 'Shared drive access request', 'VPN disconnects every hour', 'Monitor flickering', 'Password reset', 'Software install: PDF reader', 'Phone not syncing email', 'Meeting room screen not working', 'Onboarding: new joiner accounts', 'Offboarding: leaver laptop return'];
// Wall-clock times, as Excel stores them (the export has no time zone).
const at = (day, hour, minute) => new Date(Date.UTC(2026, 11, day, hour, minute));
// Tickets resolved on the report day (16 Dec 2026): one of each kind of survey match.
const resolvedToday = [['Alex Example', 'NCC_EUC', 'Resolved'], ['Jamie Example', 'NCCS_EUC', 'Resolved'], ['Priya Example', 'NCC_EUC', 'Resolved'], ['Wei Ming Example', 'EUC', 'Resolved'], ['Example, Rachel', 'NCC_EUC', 'Resolved'], ['Chris Example', 'NCCS_EUC', 'Resolved'], ['Nora Example', 'NCC_EUC', 'Resolved'], ['Visitor Unknown', 'EUC', 'Resolved'], ['Alex Example', 'NCC_EUC', 'Resolved'], ['Siti Example', 'NCC_NETWORK', 'Resolved'], ['Daniel Example', 'NCC_SYSTEM', 'Closed'], ['Jamie Example', 'NCC_EUC', 'Closed']];

/** A 48-ticket BMC-style export (data on the 4th sheet, real Excel dates), as an .xlsx buffer. */
export function exportWorkbook() {
  const rows = [];
  for (let i = 0; i < 48; i++) {
    let person = people[i % people.length], group = groups[i % groups.length], status, submit = at(1 + ((i * 5) % 15), 8 + (i % 9), (i * 7) % 60), resolved = null;
    if (i < resolvedToday.length) { [person, group, status] = resolvedToday[i]; resolved = at(16, 9 + (i % 8), (i * 11) % 60); }
    else if (i < 26) { status = ['Resolved', 'Closed'][i % 2]; resolved = new Date(submit.getTime() + (3 + (i % 20)) * 3600e3); if (resolved > at(15, 18, 0)) resolved = at(15, 18, 0); }
    else if (i < 41) status = ['Assigned', 'In Progress', 'Pending', 'Assigned', 'Waiting User Reply'][i % 5];
    else { status = ['Assigned', 'In Progress'][i % 2]; submit = at(16, 9 + (i % 7), (i * 13) % 60); }
    const summary = i === 30 || i === 44 ? summaries[12] : i === 33 ? summaries[13] : summaries[i % 12];
    rows.push([submit, 'svc_example', resolved, resolved || submit, i % 5 === 4 ? 'Sample Holdings' : 'Example Pte Ltd', ['Finance', 'HR', 'Operations', 'Sales', 'IT'][i % 5], person, ['Low', 'Medium', 'High', 'Medium'][i % 4], status, i % 3 ? 'User Service Request' : 'Incident', 'CN-EXAMPLE-1', `INC${String(100000000 + i * 37).padStart(12, '0')}`, summary, group, engineersFor[group][i % engineersFor[group].length]]);
  }
  const book = XLSX.utils.book_new();
  for (let k = 1; k <= 3; k++) XLSX.utils.book_append_sheet(book, XLSX.utils.aoa_to_sheet([[]]), `${k}-AsiaPac All Tickets Report - `);
  XLSX.utils.book_append_sheet(book, XLSX.utils.aoa_to_sheet([HEADERS, ...rows], { cellDates: true, dateNF: 'dd/mm/yyyy hh:mm:ss' }), '4-AsiaPac All Tickets Report - ');
  return XLSX.write(book, { type: 'buffer', bookType: 'xlsx', cellDates: true });
}

/** A First / Middle / Last Name + E-mail contact list: two people share a name, one row has an email only. */
export function contactsWorkbook() {
  const rows = [['First Name', 'Middle Name', 'Last Name', 'E-mail'], ['Alex', '', 'Example', 'alex@example.com'], ['Jamie', '', 'Example', 'jamie@example.com'], ['Priya', '', 'Example', 'priya@example.com'], ['Wei', 'Ming', 'Example', 'weiming@example.com'], ['Siti', '', 'Example', 'siti@example.com'], ['Daniel', '', 'Example', 'daniel@example.com'], ['Rachel', '', 'Example', 'rachel@example.com'], ['Chris', '', 'Example', 'chris.one@example.com'], ['Chris', '', 'Example', 'chris.two@example.com'], ['', '', '', 'nora.example@example.com']];
  const book = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(book, XLSX.utils.aoa_to_sheet(rows), 'Survey contacts');
  return XLSX.write(book, { type: 'buffer', bookType: 'xlsx' });
}
