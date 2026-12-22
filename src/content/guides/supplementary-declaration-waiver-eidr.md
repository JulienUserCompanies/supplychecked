---
title: "What a supplementary declaration waiver is, and when EIDR movements qualify for one"
description: "A guide to HMRC's supplementary declaration (SD) waiver: the specific EIDR cases where no SD is needed at all, how that differs from aggregation, and the deadlines that still apply when a waiver doesn't."
date: 2026-12-22
specialism: customs-clearance
---

**Short answer:** most EIDR (Entry in the Declarant's Records) movements still need a supplementary declaration (SD) afterwards — a waiver isn't automatic. HMRC only waives the SD entirely in two specific EIDR cases: receipts into a customs warehouse or Freeport, and certain movements between special procedures held by the same authorisation holder. Everything else still needs an SD, though it can usually be combined with others through aggregation rather than filed one at a time. A separate, smaller-value waiver exists for simplified declarations generally — but it explicitly does not apply to EIDR.

Here's how the waiver rules actually work, and what still applies when they don't.

## 1. Start from the default: an SD is still required

The starting assumption, covered in our [EIDR guide](/guides/what-is-eidr-customs/), holds: making an EIDR entry is not the end of the process. HMRC's guidance on supplementary declarations states that SDs must be accepted and finalised by the Customs Declaration Service (CDS) by the standard timescale — the tenth calendar day of the month following the end of the reporting period in which the "base date" occurred. For EIDR, the base date is the date of entry in the records used to release goods to a customs procedure.

A waiver removes that requirement entirely for specific movements. It's different from aggregation, which doesn't remove the requirement but lets you combine several entries into fewer, later SDs — covered in section 4.

## 2. The two EIDR cases where an SD waiver applies

HMRC's guidance sets out certain circumstances in which an SD waiver is applicable with EIDR specifically:

- **Receipts into a customs warehouse (CW) and receipts into a Freeport, where EIDR is used.** No supplementary declaration is required for these entries at all. The legal basis given is Regulation 35 of the Customs (Import Duty) (EU Exit) Regulations 2018 for Great Britain, and Article 167 of the Union Customs Code for Northern Ireland.
- **Movements between customs procedures, where the holder of the authorisation for the first and subsequent special procedure is the same person**, and either the customs declaration for the first special procedure was lodged in standard form, or a supplementary declaration was already submitted for the first special procedure. The legal basis given is the same GB/NI regulations as above, plus Article 183 of the UCC's Delegated Act.

In plain terms: the second case covers moving goods you've already fully declared once (standard declaration or SD) onward into another special procedure you also hold the authorisation for — HMRC doesn't need a second full declaration for the same goods changing procedure under your own authorisations. It's a narrower condition than it might sound: both procedures need the same authorisation holder, and the first leg needs to have already been properly declared.

Outside of these two cases, an EIDR movement defaults to needing an SD — including frontier imports released to free circulation, which is the most common EIDR use case and isn't covered by either waiver above.

## 3. The waiver that does *not* apply to EIDR

HMRC's guidance also sets out a separate, smaller-value waiver for non-regular, non-SCDP-authorised simplified declarations: all three of the following must be met for it to apply —

1. the value of the goods does not exceed £900 and the weight does not exceed 1,000kg,
2. an HMRC officer considers that all the information needed to discharge the goods from the customs procedure has already been provided, and
3. **the simplified customs declaration is not made using the EIDR procedure.**

That third condition rules EIDR out explicitly. If you see a reference to a "simplified declaration waiver" online, check which one it means before assuming it covers an EIDR movement — this smaller waiver and the EIDR-specific waivers in section 2 are different rules with different conditions, and only one of them was ever designed with EIDR in mind.

## 4. Aggregation: not a waiver, but the usual way to cut down on SDs

For the EIDR movements that still need an SD, HMRC lets you combine multiple entries into a single aggregated SD rather than filing one per entry. There are three aggregation types:

- **Daily aggregation** — combines entries from a single day into one SD with a single tax point.
- **Across tax point (10-day) aggregation** — three fixed periods a month (day 1–10, day 11–20, day 21–month end), each with its own aggregated SD.
- **Monthly aggregation** — combines every entry across the whole calendar month into one SD, with the tax point shown as the last day of that month.

Whichever period you use, the aggregated SD is due no later than the 10th calendar day after the end of that aggregation period — the same deadline rhythm as a standalone SD, just applied to the batch. Aggregation needs its own authorisation (historically applied for via box 11 of form C&E48, alongside your simplified-procedures authorisation) — it isn't automatically available just because you hold EIDR authorisation.

Two technical limits worth knowing if your customs agent handles this for you: each declaration file must be 10MB or less (so a high-volume period may need more than one submission), and CDS has specific data-element rules for aggregation — for example, the Declaration Unique Consignment Reference (DUCR) coding differs depending on whether you're aggregating across 39 DUCRs or fewer, or 40 or more.

## 5. The Final Supplementary Declaration still applies regardless

Whether you're filing single SDs or aggregated ones, HMRC's Simplified Customs Declaration Process also requires a Final Supplementary Declaration (FSD) — a monthly summary confirming how many declarations of each type were finalised against how many were due, submitted no later than the 11th calendar day of the month following the reporting period. Nil returns are required even in a month with nothing to report. The FSD carries no duty or VAT values of its own — it's a reconciliation return, not a declaration with its own financial effect.

Neither of the EIDR SD waivers in section 2 removes the FSD requirement. A waiver changes whether you file an SD for specific entries; it doesn't change whether your SCDP authorisation still needs its monthly FSD.

## FAQ

**Does getting an EIDR SD waiver mean I don't have to record anything?**
No. The waiver only removes the supplementary declaration step. You still need the full EIDR record itself — the commodity code, DUCR, value, licensing detail and so on described in our [EIDR guide](/guides/what-is-eidr-customs/) — made before the goods are released, and kept available for HMRC to inspect.

**Can I apply for an SD waiver the same way I apply for EIDR authorisation?**
HMRC's waiver cases in section 2 apply by virtue of the specific regulations cited, not as a separate application you submit — they describe when the SD requirement doesn't arise in the first place for a given movement, rather than a discretionary exemption you request. Aggregation, by contrast, is something you do need to apply for.

**Does the £900/1,000kg waiver ever help an EIDR trader?**
Not directly for an EIDR entry itself — HMRC's guidance explicitly excludes EIDR from that waiver's conditions. It's aimed at smaller, non-regular, non-SCDP-authorised shipments using a different simplified declaration route entirely.

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does getting an EIDR SD waiver mean I don't have to record anything?",
      "acceptedAnswer": { "@type": "Answer", "text": "No. The waiver only removes the supplementary declaration step. You still need the full EIDR record itself — the commodity code, DUCR, value, licensing detail and so on — made before the goods are released, and kept available for HMRC to inspect." }
    },
    {
      "@type": "Question",
      "name": "Can I apply for an SD waiver the same way I apply for EIDR authorisation?",
      "acceptedAnswer": { "@type": "Answer", "text": "HMRC's waiver cases apply by virtue of specific regulations, not as a separate application you submit — they describe when the SD requirement doesn't arise in the first place for a given movement, rather than a discretionary exemption you request. Aggregation, by contrast, is something you do need to apply for." }
    },
    {
      "@type": "Question",
      "name": "Does the £900/1,000kg waiver ever help an EIDR trader?",
      "acceptedAnswer": { "@type": "Answer", "text": "Not directly for an EIDR entry itself — HMRC's guidance explicitly excludes EIDR from that waiver's conditions. It's aimed at smaller, non-regular, non-SCDP-authorised shipments using a different simplified declaration route entirely." }
    }
  ]
}
</script>

Checking whether a forwarder or customs agent actually holds the authorisations to run EIDR and its supplementary declarations correctly is part of the due-diligence the [SupplyChecked index](/forwarders/) is built around — see [how we check listings](/how-we-check/) and [browse forwarders by AEO status](/aeo-status/). If you'd rather describe your shipment and let someone else match you to the right agent, [submit a brief](/#brief).
