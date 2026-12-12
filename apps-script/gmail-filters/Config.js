/**
 * Fixed senders from .claude/skills/email-manager/preferences.md, as Gmail filters.
 *
 * Each rule:
 *   name     - shown in the logs
 *   criteria - Gmail filter criteria (from / subject / query)
 *   labels   - candidate label names; the first one that already exists is used.
 *              Labels are never created: a rule whose labels are all missing is skipped.
 *              Names match the real Gmail labels as of 12 Dec 2026.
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
  { name: 'UGVCL electricity bill', criteria: { from: 'no-reply@ugvcl.com' },
    labels: ['Flat'], tags: ['Action Required'], archive: false },
  { name: 'OneCard', criteria: { from: 'getonecard.app' },
    labels: ['Credit Card/One Card'], archive: false },
  // nse-direct@nse.co.in ("Trades executed at NSE") is a different sender and is not matched.
  { name: 'NSE funds and securities balance', criteria: { from: 'nse_alerts@nse.co.in' },
    labels: ['Demat/NSE Funds and Securities Balance'], archive: true },
  { name: 'CDSL statement', criteria: { query: 'from:{cdslstatement.com cdslindia.com cdslindia.co.in}' },
    labels: ['Demat/CDSL Statement'], archive: true, verify: true },
  { name: 'Dhan', criteria: { from: '{statements@dhan.co no-reply@dhan.co}' },
    labels: ['Demat/Dhan'], archive: true },
  // Only the NPS CRA address: the rest of kfintech.com also sends mutual fund mail.
  { name: 'NPS', criteria: { from: 'kcra@kfintech.com' },
    labels: ['Investment/NPS'], archive: true },
  // "Alerts" does not exist yet: these two are skipped until the label is created.
  { name: 'UptimeRobot', criteria: { from: 'uptimerobot.com' },
    labels: ['Alerts'], archive: false },
  { name: 'Render', criteria: { from: 'render.com' },
    labels: ['Alerts'], archive: false },

  // Banks and cards: sender addresses from kharch-tracker's BudgetAutomation.js.
  // Never archived (bills and statements stay in the inbox).
  { name: 'Axis credit card statements',
    criteria: { from: '{cc.statements@axis.bank.in ccstatements@axis.bank.in ccstatements@axisbank.com}' },
    labels: ['Credit Card/AxisBank Rupay'], archive: false },
  { name: 'Axis Bank',
    criteria: { query: 'from:{axis.bank.in axisbank.com} -from:{cc.statements@axis.bank.in ccstatements@axis.bank.in ccstatements@axisbank.com}' },
    labels: ['Banking/Axis'], archive: false },
  { name: 'HDFC credit card statements',
    criteria: { from: '{emailstatements.cards@hdfcbank.bank.in emailstatements.cards@hdfcbank.net}' },
    labels: ['Credit Card/HDFC'], archive: false },
  { name: 'HDFC Bank',
    criteria: { query: 'from:{hdfcbank.bank.in hdfcbank.net} -from:{emailstatements.cards@hdfcbank.bank.in emailstatements.cards@hdfcbank.net}' },
    labels: ['Banking/HDFC'], archive: false },
  { name: 'Kotak Bank', criteria: { from: 'kotak.bank.in' },
    labels: ['Banking/Kotak'], archive: false },
  { name: 'Amazon Pay ICICI credit card', criteria: { from: 'credit_cards@icici.bank.in' },
    labels: ['Credit Card/Amazon Pay ICICI Bank Credit Card'], archive: false },
  { name: 'Yes Bank Rupay card', criteria: { from: 'yes.bank.in' },
    labels: ['Credit Card/YesBank Rupay'], archive: false },
  { name: 'RBL Bank card', criteria: { from: 'rbl.bank.in' },
    labels: ['Credit Card/RBL Bank'], archive: false }

  // Left out (no verified sender, or the sender cannot tell two labels apart):
  //   SBI Card (sbicard.com) - one sender for SimplyCLICK SBI and SimplySave SBI
  //   Banking/SBI, Banking/SBM, Banking/Pratik_Davda(HUF), Credit Card/Citibank - no known sender
];
