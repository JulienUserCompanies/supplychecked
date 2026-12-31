---
title: "How to check whether a freight forwarder's EORI number is genuine and currently registered"
description: "A step-by-step guide to validating a UK (GB), Northern Ireland (XI) or EU EORI number against the issuing customs authority's own checker, not just taking the number on trust."
date: 2026-12-31
specialism: customs-clearance
---

**Short answer:** don't just read the EORI number off a certificate or an email signature — run it through the issuing customs authority's own free checker. For a GB-prefixed number, that's [gov.uk's "Check an EORI number" service](https://www.gov.uk/check-eori-number); for an XI (Northern Ireland) or any other EU member state's number, it's the European Commission's EORI validation tool. Either one tells you, in seconds, whether the number is currently valid — which a certificate, a PDF or a website claim can't.

EORI is the identifier that every other customs check hangs off. A forwarder's AEO authorisation number is tied to their EORI number, so if you can't confirm the EORI itself is real and current, the AEO check behind it is only as good as the number you started with. Here's how to actually verify one.

## 1. Know what an EORI number is for

An EORI (Economic Operators Registration and Identification) number is the unique ID HMRC or an EU customs authority assigns to any business carrying out customs activity — importing, exporting, or acting as someone's customs agent or freight forwarder. A business needs a valid one to move goods between Great Britain and other countries, and the equivalent applies across the EU. It isn't optional paperwork: without it, a forwarder can't lodge a customs declaration on your behalf at all, so a working EORI is the baseline, not an extra credential.

## 2. Recognise the format before you check it

EORI numbers follow a predictable shape, which is worth knowing so you can spot an obviously wrong one before you even reach a checker:

- **GB** — the two-letter prefix, followed by 12 digits, e.g. `GB123456789000`. If the business is VAT-registered in the UK, the first 9 digits match their VAT registration number.
- **XI** — used for customs activity in Northern Ireland, under EU legislation. An XI number contains the same digits as the equivalent GB number, just with the prefix swapped.
- **EU member states** — each uses its own two-letter country code (FR, DE, NL, and so on) followed by up to 15 alphanumeric characters; the exact length varies by issuing country.

A business cannot legitimately hold both an XI number and a separate EU-27 EORI number at the same time — if a forwarder shows you both and claims they're both independently "theirs," that's worth querying directly with them.

## 3. Check a GB number against HMRC's own checker

For any number starting with GB, use [gov.uk's Check an EORI number service](https://www.gov.uk/check-eori-number). It confirms whether the number is currently valid and, only where the holder has specifically consented to share it, shows the registered business name and address alongside the result. This service only checks GB-prefixed numbers — it won't validate an XI or other EU number.

## 4. Check an XI or EU number against the European Commission's checker

For XI numbers and any EORI issued by an EU member state, use the European Commission's EORI validation tool, linked from the Commission's own [EORI overview page](https://taxation-customs.ec.europa.eu/customs/customs-procedures-import-and-export/customs-operations/economic-operators-registration-and-identification-number-eori_en). HMRC's own guidance on [finding and checking an EORI](https://www.gov.uk/guidance/economic-operators-registration-and-identification-eori/finding-and-checking-an-eori) confirms the EU database covers "all EORI numbers issued by the 27 EU member states," plus any XI numbers registered to Northern Ireland — so it's the right place to check either.

## 5. Treat "valid" as necessary, not sufficient

A checker confirming a number is valid tells you it's real and currently active — it doesn't tell you the forwarder is good at their job, holds AEO status, or is the right fit for your shipment. EORI validity is the floor every legitimate customs operator clears, not a mark of distinction. Don't stop at "the EORI checks out" and assume everything else is fine; it's one input alongside [AEO status](/aeo-status/) and the forwarder's actual track record on your commodity or route.

## 6. Don't mistake an old document for a live answer

A certificate, decision letter or even a correctly-formatted number on an invoice only tells you what was true when it was issued or written. EORI numbers don't expire on a schedule, but they can be invalidated — on request, or if a business stops trading — so the only way to know a number is live right now is to run it through the checker yourself, not to rely on a document, however official it looks.

## FAQ

**Does a valid EORI number mean a forwarder holds AEO status?**
No. EORI is the baseline identifier every customs operator needs; AEO is a separate, additional authorisation layered on top of it. A forwarder can have a perfectly valid EORI number and no AEO status at all.

**Can I check someone else's EORI number, or only my own?**
You can check someone else's. Both the GB checker and the EU checker are built for exactly this — confirming whether a number presented to you by another party is valid, with the business's name and address shown only if they've consented to share it.

**What if the EORI number doesn't match the format I'd expect?**
Treat it as a red flag worth raising directly with the forwarder before relying on anything else they've told you. A GB number should be exactly 12 digits after the prefix; if what you've been given is noticeably shorter, longer, or doesn't match the issuing country's pattern, it may simply be mistyped — but it's worth confirming rather than assuming.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does a valid EORI number mean a forwarder holds AEO status?",
      "acceptedAnswer": { "@type": "Answer", "text": "No. EORI is the baseline identifier every customs operator needs; AEO is a separate, additional authorisation layered on top of it. A forwarder can have a perfectly valid EORI number and no AEO status at all." }
    },
    {
      "@type": "Question",
      "name": "Can I check someone else's EORI number, or only my own?",
      "acceptedAnswer": { "@type": "Answer", "text": "You can check someone else's. Both the GB checker and the EU checker are built for exactly this — confirming whether a number presented to you by another party is valid, with the business's name and address shown only if they've consented to share it." }
    },
    {
      "@type": "Question",
      "name": "What if the EORI number doesn't match the format I'd expect?",
      "acceptedAnswer": { "@type": "Answer", "text": "Treat it as a red flag worth raising directly with the forwarder before relying on anything else they've told you. A GB number should be exactly 12 digits after the prefix; if what you've been given is noticeably shorter, longer, or doesn't match the issuing country's pattern, it may simply be mistyped — but it's worth confirming rather than assuming." }
    }
  ]
}
</script>

Every listing in the [SupplyChecked index](/forwarders/) carries the AEO status we've checked against a published source — see [how we check listings](/how-we-check/) for the full method, or [browse forwarders by AEO status](/aeo-status/) directly. If you'd rather hand the verification work to us, [submit a brief](/#brief) and we'll point you to forwarders that check out on both EORI and AEO status for your route.
