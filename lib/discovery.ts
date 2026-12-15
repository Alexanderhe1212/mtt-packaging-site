import {articles} from './articles';
import {businessSummary,siteUrl} from './seo';

// Build from the same article records used by the visible site; no separate AI claims.
export function discoveryText(){
 const pages=[
  ['Products','/products','Browse designs by industry and packaging family.'],
  ['Rigid boxes','/packaging/custom-rigid-boxes','Lift-off lids, magnetic closures, drawers and presentation structures.'],
  ['Double-door rigid boxes','/packaging/double-door-rigid-boxes','Symmetrical side-hinged rigid gift boxes, engineering tolerances and 16 catalog designs.'],
  ['Custom drawer boxes','/packaging/drawer-boxes','Single-drawer and multi-drawer rigid boxes with calibrated slide clearance, thumb-notch vs. ribbon-pull tolerances and 46 catalog designs.'],
  ['Magnetic book boxes','/packaging/magnetic-book-boxes','Book-style magnetic and hinged rigid boxes with magnet pull-force and greyboard caliper engineering specs across 28 catalog designs.'],
  ['Collapsible rigid boxes','/packaging/collapsible-rigid-boxes','Fold-flat collapsible magnetic rigid boxes comparing FEFCO 0201 flat-pack vs. set-up freight CBM across 24 catalog designs.'],
  ['Lift-off lid boxes','/packaging/lift-off-lid-boxes','Two-piece and two-tier lift-off lid rigid boxes with friction-drop clearance and thumb-cut tolerances across 34 catalog designs.'],
  ['Shoulder-neck rigid boxes','/packaging/shoulder-neck-boxes','Three-piece shoulder-neck rigid boxes with calibrated neck-reveal clearance and friction-fit lid tolerances across 14 catalog designs.'],
  ['Round & hexagonal rigid boxes','/packaging/round-hexagonal-boxes','Spiral-wound round cylinder boxes and mitered-wall hexagonal rigid boxes with precision lid tolerances across 31 catalog designs.'],
  ['DTC mailer boxes','/packaging/mailer-boxes','Branded E-flute and B-flute roll-end tuck-front (FEFCO 0427) DTC mailers and divided mailers with inside-print unboxing across 22 catalog designs.'],
  ['Anti-tarnish jewelry gift boxes','/packaging/anti-tarnish-jewelry-gift-boxes','Changzhou OEM suede-lined and velvet-lined anti-tarnish jewelry rigid boxes with sulfur-free adhesives, ISO 18916 screening and EU PPWR removable trays.'],
  ['Wine & spirits packaging','/industries/wine-spirits-packaging','Double-bottle hinged wine boxes, heavy spirits presentation cases and load-tested inserts.'],
  ['Tea, coffee & chocolate packaging','/industries/tea-coffee-chocolate-packaging','Secondary gift boxes, tasting drawers and outer packs engineered around moisture-barrier tins and pouches.'],
  ['Bakery & food packaging','/industries/bakery-food-packaging','Window bakery cartons, pastry gift boxes and secondary packs engineered around food-contact and grease-resistant barriers.'],
  ['Corporate gift packaging','/industries/corporate-gift-packaging','B2B executive, client onboarding and annual corporate gift boxes with understated logo branding and foam-free dividers.'],
  ['Supplement & wellness packaging','/industries/supplement-wellness-packaging','Secondary gift boxes, sachet drawers and bottle-pocket inserts for vitamins, collagen and nutrition programmes across 26 catalog designs.'],
  ['Candle & home fragrance packaging','/industries/candle-home-fragrance-packaging','Heavy glass-jar candle rigid boxes, reed diffuser drawer sets and divided drop-protection mailers across 11 catalog designs.'],
  ['Christmas & seasonal gift packaging','/industries/christmas-seasonal-gift-packaging','Multi-drawer advent calendars, foil-stamped holiday rigid gift boxes and divided ornament mailers with Q4 lead-time planning across 9 catalog designs.'],
  ['Medical & precision instrument packaging','/industries/medical-precision-instrument-packaging','Non-sterile secondary protective rigid and corrugated presentation boxes with custom-cut EVA or paperboard inserts for diagnostic and metrology instruments across 15 catalog designs.'],
  ['Packaging engineering glossary (A–Z)','/glossary','39 citation-ready B2B packaging definitions covering Greyboard Caliper, GSM, FEFCO 0201/0427, CIEDE2000 Delta E, White Dummy, Golden Sample, AQL 2.5/4.0, EU PPWR Annex VII and more.'],
  ['Packaging materials library & GSM to mm converter','/materials','Greyboard (800–2,000 gsm), SBS C1S paperboard, E/B-flute corrugated, specialty wraps, tinplate and interactive GSM to mm caliper converter.'],
  ['Packaging surface finishes library','/finishes','Engineering guide to hot foil stamping, blind debossing, embossing, spot UV, matte/soft-touch/anti-scratch lamination and flocking wraps.'],
  ['Folding cartons','/packaging/folding-cartons','Printed folding paperboard packaging.'],
  ['Corrugated boxes','/packaging/corrugated-boxes','Mailers, dividers and shipping-pack review.'],
  ['Paper bags','/packaging/custom-paper-bags','Custom handles, printing and coordinated retail bags.'],
  ['Custom inserts','/packaging/custom-inserts','Compare paperboard, molded pulp, foam and other insert options.'],
  ['Design Your Box','/tools/gift-box-solution-builder','Choose a structure and prepare a design brief; engineering review is required.'],
  ['Box size calculator','/tools/box-size-calculator','Plan size and handling clearance before a physical sample.'],
  ['Freight CBM and chargeable weight calculator','/tools/freight-cbm-calculator','Estimate export master cartons, total CBM, air volumetric chargeable weight, sea container share and collapsible rigid box flat-pack savings.'],
  ['Pallet loading and container calculator','/tools/pallet-loading-calculator','Calculate cartons per layer, stack height, gross pallet weight and 20GP/40GP/40HQ container pallet counts for US 48x40 in GMA and EU 1200x800 mm Euro pallets.'],
  ['EU PPWR 2026-2030 packaging compliance self-check','/tools/eu-ppwr-compliance-checklist','Score 8 Regulation (EU) 2025/40 engineering controls (mono-material inserts, magnet separation, PFAS-free barriers, <=50% empty space, Grade A-C BOM, FSC CoC, EU sorting symbols, white-dummy testing) and export a printable PDF spec sheet.'],
  ['Request a quote','/request-a-quote','Send dimensions, quantity, destination and artwork or reference links.'],
  ['Contact MTT Packaging','/contact','Changzhou factory location, direct email, WhatsApp and MOQ terms.'],
  ['B2B Packaging FAQ','/faq','Verified answers on MOQ (1,000 pcs / US$2,000), white-dummy sampling, greyboard vs. MDF, Pantone Delta E, lead times, EU PPWR and freight CBM.'],
  ['How we work','/how-we-work','Specification review, sampling, production and delivery.'],
  ['Physical packaging samples','/samples','Structural white-dummy and decorated printed proof sampling workflow before mass production.'],
  ['Commercial B2B sales & order terms','/terms','MOQ (1,000 pcs / US$2,000), sample sign-off gate, artwork preflight, AQL inspection and EXW/FOB/CIF/DDP Incoterms.'],
  ['Quality control','/quality-control','Fit, opening, surface and packing checks.'],
  ['About MTT','/about','Business background and contact details.'],
  ['Sustainability','/sustainability','Project-specific material and environmental claim review.'],
 ];
 return `# MTT Packaging\n\n> ${businessSummary}\n\n## Contact\nHugo He · info@mttpackaging.com · WhatsApp +86 17207110964\nWebsite: ${siteUrl}\nFull technical dossier: ${siteUrl}/llms-full.txt\n\n## Buyer paths\n${pages.map(([name,path,description])=>`- [${name}](${siteUrl}${path}): ${description}`).join('\n')}\n\n## Packaging guides\n${articles.map(a=>`- [${a.title}](${siteUrl}/insights/${a.slug})`).join('\n')}\n\n## Before requesting production pricing\nShare product length × width × height, weight, quantity, delivery country, opening preference, artwork and accessories. Distinguish product dimensions, finished internal box size and external shipping dimensions. Confirm the actual product fit and finishes with a physical sample. Sample/tooling charges and freight are confirmed separately.\n\n## Scope and evidence\nThe minimum order quantity is 1,000 pieces per design and the minimum product value is US$2,000 per order, excluding freight, sample charges and other fees. The final specification and quotation depend on the structure and process. Images can show custom design visualizations and are not evidence of a delivered client order. Certification, food-contact suitability and environmental claims require project-specific review and supporting documentation. The linked website pages provide the full context.\n`;
}
