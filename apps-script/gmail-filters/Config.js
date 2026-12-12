/**
 * Fixed senders from .claude/skills/email-manager/preferences.md, as Gmail filters.
 *
 * Each rule:
 *   name     - shown in the logs
 *   criteria - Gmail filter criteria (from / subject / query)
 *   labels   - candidate label names; the first one that already exists is used.
 *              Labels are never created: a rule whose labels are all missing is skipped.
 *   tags     - extra labels added if they exist (e.g. "Action Required")
 *   archive  - true = skip the inbox. Left false for anything preferences.md keeps
 *              in the inbox (bills, card statements, alerts).
 *   verify   - true = sender address / subject is a best guess; check it with
 *              previewFilters() and a Gmail search before running createFilters().
 */
var FILTER_RULES = [
  { name: 'LIC Reminder (self)', criteria: { query: 'from:me subject:"LIC Reminder"' },
    labels: ['Insurance/LIC'], archive: true },
  { name: 'Design Cafe', criteria: { from: 'designcafe.com' },
    labels: ['Flat'], archive: true },
  { name: 'UGVCL electricity bill', criteria: { query: 'UGVCL bill' },
    labels: ['Flat'], tags: ['Action Required'], archive: false, verify: true },
  { name: 'OneCard', criteria: { from: 'getonecard.app' },
    labels: ['Credit Card/One Card'], archive: false },
  { name: 'NSE funds and securities balance', criteria: { query: 'from:nse.co.in subject:"Funds and Securities Balance"' },
    labels: ['Demat/NSE Funds and Securities Balance'], archive: true, verify: true },
  { name: 'CDSL statement', criteria: { query: 'from:{cdslstatement.com cdslindia.com cdslindia.co.in}' },
    labels: ['Demat/CDSL Statement'], archive: true, verify: true },
  { name: 'Dhan', criteria: { from: 'dhan.co' },
    labels: ['Demat/Dhan'], archive: true, verify: true },
  { name: 'NPS', criteria: { query: 'from:{npscra.nsdl.co.in proteantech.in} NPS' },
    labels: ['Investment/NPS'], archive: true, verify: true },
  { name: 'UptimeRobot', criteria: { from: 'uptimerobot.com' },
    labels: ['Alerts'], archive: false },
  { name: 'Render', criteria: { from: 'render.com' },
    labels: ['Alerts'], archive: false },

  // Banks and cards: addresses taken from kharch-tracker's BudgetAutomation.js.
  // Folder names are guesses at "that institution's existing folder"; fix them to
  // your real label names. Never archived (bills and statements stay in the inbox).
  { name: 'Axis Bank', criteria: { from: '{axis.bank.in axisbank.com}' },
    labels: ['Bank/Axis', 'Axis Bank', 'Axis'], archive: false, verify: true },
  { name: 'HDFC Bank', criteria: { from: '{hdfcbank.bank.in hdfcbank.net}' },
    labels: ['Bank/HDFC', 'HDFC Bank', 'HDFC'], archive: false, verify: true },
  { name: 'Kotak', criteria: { from: 'kotak.bank.in' },
    labels: ['Bank/Kotak', 'Kotak Bank', 'Kotak'], archive: false, verify: true },
  { name: 'ICICI', criteria: { from: 'icici.bank.in' },
    labels: ['Bank/ICICI', 'ICICI Bank', 'ICICI'], archive: false, verify: true },
  { name: 'Yes Bank', criteria: { from: 'yes.bank.in' },
    labels: ['Bank/Yes Bank', 'Yes Bank'], archive: false, verify: true },
  { name: 'RBL', criteria: { from: 'rbl.bank.in' },
    labels: ['Bank/RBL', 'RBL Bank', 'RBL'], archive: false, verify: true },
  { name: 'SBI Card', criteria: { from: 'sbicard.com' },
    labels: ['Credit Card/SBI Card', 'Credit Card/SBI', 'SBI Card'], archive: false, verify: true }
];
