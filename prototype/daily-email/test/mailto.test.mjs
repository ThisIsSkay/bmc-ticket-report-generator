// Outlook desktop without a script (owner, 2026-12-15): mailto with recipients and subject;
// the report is pasted from the clipboard. Fictional addresses only.
import test from 'node:test';import assert from 'node:assert/strict';
import {mailtoUrl,MAILTO_URL_LIMIT} from '../lib/mail.mjs';

test('mailto opens a new message with To, Cc, Bcc and the dated subject',()=>{
 const m=mailtoUrl({to:'team@example.com; not an address',cc:'lead@example.com',bcc:'audit@example.com',subject:'Daily BMC Ticket Report - {date}'},'2026-12-15');
 assert.equal(m.recipientsInUrl,true);
 assert.match(m.url,/^mailto:team%40example\.com\?/);
 const q=new URLSearchParams(m.url.slice(m.url.indexOf('?')+1));
 assert.equal(q.get('cc'),'lead@example.com');assert.equal(q.get('bcc'),'audit@example.com');
 assert.equal(q.get('subject'),'Daily BMC Ticket Report - 2026-12-15');assert.equal(q.get('body'),null,'the report is pasted, not put in the link');
 assert.doesNotMatch(m.url,/\+/);
});
test('subject cannot add fields; empty lists add nothing',()=>{
 const m=mailtoUrl({to:'',cc:'',bcc:'',subject:'A & B\r\nBcc: evil@example.com'},'x');
 assert.equal(m.url,'mailto:?subject=A%20%26%20B%20Bcc%3A%20evil%40example.com');
});
test('too many recipients for an Outlook link: subject only, flagged',()=>{
 const to=Array.from({length:90},(_,i)=>`person.number${i}@example.com`).join(';');
 const m=mailtoUrl({to,subject:'S'},'d');
 assert.equal(m.recipientsInUrl,false);assert.equal(m.url,'mailto:?subject=S');assert.ok(m.url.length<=MAILTO_URL_LIMIT);
});
