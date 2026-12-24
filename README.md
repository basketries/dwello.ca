# Dwello — dwello.ca

Home search + business lead-generation site for Charles Sebastian, REALTOR® at Real Brokerage.
Plain static HTML/CSS/JS — no build step. Charles owns this code; host it anywhere static.

## Pages

| Route | Purpose |
|---|---|
| `/` | Full-page landing, Homes / Business doors |
| `/clients-search` | Home search request form + featured homes |
| `/sell-your-home` | Free home evaluation request |
| `/business` | Buyer requirements, teaser check, sell/buy enquiry |
| `/business-listings` | Business listings only |
| `/business/valuation` | Free business valuation estimate + $69.99 detailed report (register interest) |

Aliases (in `vercel.json`): `/homes` → `/clients-search`, `/business-valuation` and `/value` → `/business/valuation`.

## Lead forms — IMPORTANT first step

Forms POST via FormSubmit AJAX to **theyesrealtor@gmail.com** (see `assets/js/site.js`).

**The very first form submission triggers a FormSubmit activation email to
theyesrealtor@gmail.com. Charles must open it and click the activation link once** —
until then, leads will not be delivered. After activation, every submission arrives
as an email with a subject like "Dwello — Home search request". If a submission fails,
the visitor is shown a WhatsApp fallback link.

The $69.99 detailed report is register-interest only — no payment is taken on the site.
Set up checkout (e.g. Stripe payment link) before advertising it as buyable, and confirm
report contents, review-call inclusion, credit-on-listing terms, refunds and taxes.

## Deploy (GitHub + Vercel)

1. Push this folder to a GitHub repo under Charles's account (`basketries`).
2. In Vercel, import that repo — framework preset "Other", no build command, output = root.
3. Verify the test URL: every route, every form (then do the FormSubmit activation above),
   WhatsApp links, valuation worked example.
4. Add `dwello.ca` + `www.dwello.ca` in Vercel project → Settings → Domains.
5. In GoDaddy DNS for dwello.ca, set the records Vercel shows (check existing MX/TXT
   records first — do not delete email records). HTTPS is automatic once DNS verifies.
6. Only after dwello.ca is live and verified, point charlessebastian.ca buttons/redirects at it.

## Editing notes

- Prices: always show the struck-off original beside the reduced price, including in
  WhatsApp prefilled text. Recheck listing prices/status before launch and whenever they change.
- Design: light Apple frosted glass; primary buttons `#0071E3`, WhatsApp `#6E5BFF`.
  No gold/green buttons. Homes and business content never mix on a page.
- Valuation math (`assets/js/valuation.js`): SDE = revenue − COGS − labour − rent −
  other + add-backs; likely = SDE × multiple (default 2.30); range = SDE × (multiple ± 0.50).
  Worked example: $143K SDE → $329K likely, $257K–$400K range. Labelled estimate, not an appraisal.
- Images are embedded as base64 data URIs in `assets/js/images.js`
  (`window.DWELLO_IMAGES.villa` / `.charles`) because the GitHub push tool only
  accepts UTF-8 text files — there are no binary image files in this repo. To change an
  image, replace its data URI in that file. Landing villa photo supplied by
  Charles; confirm licence/provenance before heavy commercial promotion.
  Note: no `og:image` (social previews can't use data URIs) — add a hosted
  image URL later if link previews matter.
