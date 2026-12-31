import {IndustryPair} from '../../../components/RigidStudy';
import CosmeticsPlanning from '../../../components/CosmeticsPlanning';
import IndustryProducts from '../../../components/IndustryProducts';
import PackagingDetailNotes from "../../../components/PackagingDetailNotes";
import RelatedPackagingStudies from "../../../components/RelatedPackagingStudies";
import FragrancePlanning from "../../../components/FragrancePlanning";
import BuyerPlanning from "../../../components/BuyerPlanning";
import { SiteNav, SiteFooter } from '../../../components/SiteNav';
import type { Metadata } from "next";
import { getIndustry, industries } from "../../../lib/industries";
import { breadcrumb, organization, siteUrl } from "../../../lib/seo";

export function generateStaticParams() {
  return industries.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const item = getIndustry((await params).slug);
  if (!item) return {};
  const metaDesc = item.seoDescription ?? item.summary;
  return {
    title: item.seoTitle ?? `${item.eyebrow} Packaging | MTT Packaging`,
    description: metaDesc,
    alternates: { canonical: `/industries/${item.slug}` },
    openGraph: {
      title: item.seoTitle ?? `${item.eyebrow} Packaging | MTT Packaging`,
      description: metaDesc,
      url: `/industries/${item.slug}`,
      type: "website",
      images: [{ url: item.image, alt: item.imageAlt }],
    },
    twitter: { card: "summary_large_image", title: item.seoTitle ?? `${item.eyebrow} Packaging | MTT Packaging`, description: metaDesc, images: [item.image] },
  };
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const item = getIndustry((await params).slug);
  if (!item)
    return (
      <main id="main-content" className="article-page">
        <p>Industry page not found.</p>
        <a href="/">Return to MTT Packaging</a>
      </main>
    );
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `Custom ${item.eyebrow} Packaging`,
        description: item.seoDescription ?? item.summary,
        provider: {
          "@id": `${siteUrl}/#organization`,
        },
        areaServed: "Worldwide",
        url: `${siteUrl}/industries/${item.slug}`,
      },
      organization,
      breadcrumb([["Home", "/"], ["Packaging", "/packaging"], [item.eyebrow, `/industries/${item.slug}`]]),
      {
        "@type": "FAQPage",
        mainEntity: item.faq.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };
  return (
    <main id="main-content" className="industry-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      />
      <SiteNav />
      <header className="page-hero">
        <div>
          <p>{item.eyebrow} packaging</p>
          <h1>{item.title}</h1>
          <p>{item.summary}</p>
          <div className="tag-row">
            {item.products.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </div>
        </div>
        <img src={item.image} alt={item.imageAlt} width="900" height="900" />
      </header>
      <IndustryPair slug={item.slug} quoteIndustry={item.quoteIndustry}/>
      {item.slug==='gift-set-pr-kit-packaging'&&
       <section className="mtt-action-guide" aria-labelledby="gift-pack-sequence">
         <p className="mtt-overline">PR kit packing trial</p>
         <h2 id="gift-pack-sequence">Will the recipient see the intended gift first?</h2>
         <p>Request one complete set with the mailing protection, campaign card, gifts and any bag. Give the packer the same version of the packing sequence used for the sample.</p>
         <div className="mtt-table-wrap" tabIndex={0} role="region" aria-labelledby="kit-trial"><table className="mtt-buy-table">
           <caption id="kit-trial">Plan the trial in the order the recipient opens the kit</caption>
           <thead><tr><th scope="col">Moment</th><th scope="col">Trial action</th><th scope="col">Revision to request</th></tr></thead>
           <tbody>
             <tr><th scope="row">Unpacking</th><td>Lift the gift box out of the mailer by hand.</td><td>Add hand clearance where a tight outer wall scuffs the printed wrap.</td></tr>
             <tr><th scope="row">First view</th><td>Open with the card and tissue in place.</td><td>Relocate the card if it hides the main gift or presses on a cap.</td></tr>
             <tr><th scope="row">Removal</th><td>Take out the smallest item before the largest.</td><td>Change a finger recess or pull direction if a neighbouring item shifts.</td></tr>
             <tr><th scope="row">Second version</th><td>Pack the heaviest variant using the same insert.</td><td>Separate the insert drawings if one version leaves an unsupported gap.</td></tr>
           </tbody>
         </table></div>
         <p>Flag each version and quantity in the <a href="/request-a-quote?via=industry&amp;industry=gift&amp;product_family=rigid" rel="nofollow">gift set brief</a>. Include the actual delivery route before specifying the transit pack.</p>
       </section>}
      {item.slug === "perfume-fragrance-packaging" && <FragrancePlanning />}
      {item.slug === "cosmetics-skincare-packaging" && <CosmeticsPlanning />}
      {item.slug === "wine-spirits-packaging" && (
        <section className="purchase-guide" aria-labelledby="wine-engineering-specs">
          <p className="section-kicker">Heavy-bottle engineering specs</p>
          <h2 id="wine-engineering-specs">
            How do custom wine and spirits packaging structures compare by bottle load?
          </h2>
          <p>
            A filled 750 ml glass wine or spirits bottle weighs roughly 1.1 to 1.6 kg, and twin-bottle or crystal decanter sets exceed 2.5 kg before outer transit packing (<a href="https://ista.org/test_procedures.php" target="_blank" rel="noopener noreferrer">ISTA 3A</a> parcel simulation scope). Confirm structural board caliper under <a href="https://www.iso.org/standard/53060.html" target="_blank" rel="noopener noreferrer">ISO 534</a>, dual neck-and-base insert retention, and outer shipper clearance on a loaded Changzhou physical sample before production from 1,000 pieces per design and US$2,000 product value per order.
          </p>
          <div style={{ overflowX: "auto" }} role="region" aria-label="Wine and spirits packaging specifications" tabIndex={0}>
            <table className="comparison-table">
              <caption>Engineering specification matrix for custom wine and spirits packaging (Changzhou OEM, MOQ 1,000 pcs/design)</caption>
              <thead>
                <tr>
                  <th scope="col">Packaging structure</th>
                  <th scope="col">Structural core (<a href="https://www.iso.org/standard/53060.html" target="_blank" rel="noopener noreferrer">ISO 534</a>)</th>
                  <th scope="col">Retention &amp; insert system</th>
                  <th scope="col">MOQ &amp; Changzhou sample check</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Double-door hinged wine box</th>
                  <td>2.5 to 3.0 mm dense greyboard (1,500 to 1,800 gsm) wrapped in specialty stock</td>
                  <td>Rigid center divider plus neck collar and base well (EVA or folded board)</td>
                  <td>1,000 pcs/design (US$2,000/order); check door seam alignment, magnet pull, and finger-lift clearance</td>
                </tr>
                <tr>
                  <th scope="row">Piano-lacquer MDF decanter cabinet</th>
                  <td>6.0 to 9.0 mm multi-coat MDF with recessed metal plaque and quadrant hinges</td>
                  <td>Micro-suede lined high-density EVA cradle isolating heavy crystal decanter &amp; stopper</td>
                  <td>1,000 pcs/design (US$2,000/order); verify hinge torque, plaque recess depth, and corner foam buffers</td>
                </tr>
                <tr>
                  <th scope="row">Lift-off lid spirits presentation box</th>
                  <td>2.0 to 3.0 mm V-grooved greyboard with anti-scuff wrap</td>
                  <td>Die-cut EVA foam, wet-press molded fiber, or double-wall paperboard cradle</td>
                  <td>1,000 pcs/design (US$2,000/order); test lid drop friction under bottle mass and base scuff resistance</td>
                </tr>
                <tr>
                  <th scope="row">Reinforced bottle carrier bag</th>
                  <td>250 to 300 gsm art/kraft body (<a href="https://www.iso.org/standard/77583.html" target="_blank" rel="noopener noreferrer">ISO 536</a>) + 450 gsm turnover &amp; base cards</td>
                  <td>Knotted cotton cord or wide grosgrain ribbon anchored through top card</td>
                  <td>1,000 pcs/design (US$2,000/order); run loaded hang check with actual filled glass bottle</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Compare flagship collector hardware on our <a href="/products/double-door-lacquer-wooden-silver-plaque-gift-box">double-door lacquer wooden gift box with metal logo plaque</a>, explore <a href="/packaging/double-door-rigid-boxes">custom double-door rigid boxes</a>, review <a href="/insights/paperboard-gsm-to-micron-pt-mil-caliper-conversion-guide">GSM to micron paperboard caliper conversion</a>, or calculate EU-bound master cartons with our <a href="/insights/eu-ppwr-article-24-empty-space-ratio-rigid-box-calculation">EU PPWR Article 24 empty-space calculation guide</a> and <a href="/tools/freight-cbm-calculator">freight CBM calculator</a>. Pre-shipment inspections follow <a href="https://www.iso.org/standard/2859-1" target="_blank" rel="noopener noreferrer">ISO 2859-1</a> AQL plans, <a href="https://www.fefco.org/technical-information/fefco-code" target="_blank" rel="noopener noreferrer">FEFCO</a> outer carton codes, <a href="https://www.astm.org/d0642-20.html" target="_blank" rel="noopener noreferrer">ASTM D642</a> compression testing, and <a href="https://eur-lex.europa.eu/eli/reg/2025/40/oj" target="_blank" rel="noopener noreferrer">Regulation (EU) 2025/40 (EU PPWR)</a> packaging minimization rules.
          </p>
        </section>
      )}
      {item.slug === "tea-coffee-chocolate-packaging" && (
        <section className="purchase-guide" aria-labelledby="moisture-barrier-comparison">
          <p className="section-kicker">Barrier &amp; structure comparison</p>
          <h2 id="moisture-barrier-comparison">
            Moisture-barrier metal tins vs. rigid gift boxes vs. folding cartons
          </h2>
          <p>
            Paperboard rigid boxes and folding cartons provide structural protection and shelf branding, not an oxygen or moisture barrier. Pair sensitive loose-leaf tea, roasted coffee and artisan chocolate with a sealed primary barrier—then engineer the secondary box around the actual sealed container.
          </p>
          <div style={{ overflowX: "auto" }} role="region" aria-label="Moisture barrier tin vs rigid box comparison" tabIndex={0}>
            <table>
              <caption>Primary barrier vs. secondary paperboard comparison for tea, coffee and chocolate</caption>
              <thead>
                <tr>
                  <th scope="col">Packaging layer</th>
                  <th scope="col">Moisture &amp; aroma barrier</th>
                  <th scope="col">Typical role in gift &amp; retail sets</th>
                  <th scope="col">Tooling &amp; sample verification</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row"><a href="/packaging/custom-metal-tins">Custom metal tin</a> (tinplate)</th>
                  <td>High light &amp; moisture protection with food-grade internal lacquer and double/plug lid</td>
                  <td>Primary canister for loose-leaf tea, specialty coffee beans or wrapped confections</td>
                  <td>Check existing stock tin molds vs. custom embossing tooling and rolled-seam OD</td>
                </tr>
                <tr>
                  <th scope="row">Rigid gift box (secondary)</th>
                  <td>None on its own; protects sealed tins, foil sachets, capsules or blister trays</td>
                  <td>Double-door tea collections, multi-drawer coffee flights, luxury chocolate assortments</td>
                  <td>Verify tin/pouch cavity clearance, finger notches and small-print label legibility</td>
                </tr>
                <tr>
                  <th scope="row">Sleeve &amp; tray / folding carton</th>
                  <td>Relies on sealed inner foil pouch, flow-wrap or grease-resistant food-contact liner</td>
                  <td>Retail chocolate bars, drip-coffee cartons, single-tin outer sleeves</td>
                  <td>Ships flat for lower export CBM; confirm tuck-flap retention and board stiffness</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Planning box dimensions around your tins or pouches? Use our <a href="/tools/box-size-calculator">box size calculator</a> or review the <a href="/packaging/custom-metal-tins">custom metal tins guide</a> before sampling.
          </p>
        </section>
      )}
      {item.slug === "bakery-food-packaging" && (
        <section className="purchase-guide" aria-labelledby="bakery-barrier-specs">
          <p className="section-kicker">Food-contact barrier &amp; board engineering</p>
          <h2 id="bakery-barrier-specs">
            Food-contact barrier vs. grease-resistant board specifications for bakery packaging
          </h2>
          <p>
            Bakery items release butter fats, sugar glazes and moisture that quickly stain or soften standard uncoated paperboard. Separate the primary food-contact barrier from the outer retail or gift structure, then verify grease resistance, window-patch adhesion and nutrition-panel legibility on a physical white-dummy sample.
          </p>
          <div style={{ overflowX: "auto" }} role="region" aria-label="Bakery food-contact barrier and board specifications" tabIndex={0}>
            <table>
              <caption>Engineering matrix for bakery &amp; food box substrates, grease barriers and sampling checks</caption>
              <thead>
                <tr>
                  <th scope="col">Bakery application</th>
                  <th scope="col">Recommended board &amp; weight</th>
                  <th scope="col">Grease &amp; moisture barrier plan</th>
                  <th scope="col">Critical white-dummy check</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Window macaron &amp; pastry carton</th>
                  <td>300–400 gsm virgin SBS (C1S) or food-grade kraft board</td>
                  <td>Clear PET/PLA window patch + inner food-contact tray or sealed flow-wrap</td>
                  <td>Panel stiffness around window cutout and corner lock stability under load</td>
                </tr>
                <tr>
                  <th scope="row">Wrapped cookie &amp; biscuit drawer box</th>
                  <td>1.5–2.0 mm greyboard core + wrapped exterior + 350 gsm SBS divider grid</td>
                  <td>Individual flow-wrap or grease-resistant glassine/liner inside each cell</td>
                  <td>Drawer slide clearance when loaded and partition slot fit around wrappers</td>
                </tr>
                <tr>
                  <th scope="row">Festive mooncake &amp; hamper rigid box</th>
                  <td>2.0–2.5 mm dense greyboard (or collapsible magnetic shell)</td>
                  <td>Sealed individual primary blisters, tins or pillow pouches per cavity</td>
                  <td>Loaded base sag, finger-lift notches and export master carton CBM</td>
                </tr>
                <tr>
                  <th scope="row">Honey jar &amp; gourmet food sleeve</th>
                  <td>350–400 gsm SBS or E-flute corrugated outer sleeve with crash-lock base</td>
                  <td>Primary glass jar seal; E-flute or double-wall cradle absorbs transit shock</td>
                  <td>Jar neck retention, crash-lock base load and barcode/allergen print clarity</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Compare board calipers and GSM equivalents in our <a href="/materials">packaging materials library</a>, check print and lamination scuff behavior in the <a href="/finishes">surface finishes library</a>, or explore <a href="/packaging/drawer-boxes">custom drawer boxes</a> for multi-flavor pastry assortments.
          </p>
        </section>
      )}
      {item.slug === "corporate-gift-packaging" && (
        <section className="purchase-guide" aria-labelledby="corporate-gift-engineering">
          <p className="section-kicker">B2B corporate gifting specifications</p>
          <h2 id="corporate-gift-engineering">
            Executive branding, foam-free dividers and freight CBM for corporate gift programs
          </h2>
          <p>
            Unlike influencer PR kits built for one-off social campaigns, B2B corporate gift boxes must protect mixed-weight merchandise (insulated tumblers, hardcover notebooks, metal pens, apparel), project understated brand authority and ship predictably to regional offices or directly to clients.
          </p>
          <div style={{ overflowX: "auto" }} role="region" aria-label="Corporate gift box engineering specifications" tabIndex={0}>
            <table>
              <caption>Engineering specification table for B2B executive, onboarding and annual corporate gift boxes</caption>
              <thead>
                <tr>
                  <th scope="col">Corporate program</th>
                  <th scope="col">Recommended structure</th>
                  <th scope="col">Foam-free divider &amp; branding spec</th>
                  <th scope="col">Fulfillment &amp; freight check</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Executive notebook &amp; pen set</th>
                  <td>Lift-off lid or collapsible magnetic rigid box (2.0–2.5 mm greyboard)</td>
                  <td>Die-cut 350–400 gsm dyed paperboard platform + blind debossed or matte foil crest</td>
                  <td>Verify notebook corner clearance and pen clip retention on white dummy</td>
                </tr>
                <tr>
                  <th scope="row">Employee onboarding welcome kit</th>
                  <td>Collapsible magnetic book box or corrugated-core kit</td>
                  <td>Folded paperboard or E-flute partitions separating heavy tumbler from apparel/tech</td>
                  <td>Flat-pack export CBM savings vs. regional office assembly speed</td>
                </tr>
                <tr>
                  <th scope="row">Client appreciation desk &amp; accessory set</th>
                  <td>Single or two-drawer rigid box with ribbon pull</td>
                  <td>Removable 350 gsm SBS or molded-pulp compartments + understated linen wrap</td>
                  <td>Drawer slide tolerance with loaded items and optional outer courier mailer</td>
                </tr>
                <tr>
                  <th scope="row">Annual milestone &amp; VIP hamper</th>
                  <td>Double-door rigid box or heavy two-piece presentation case</td>
                  <td>Reinforced double-wall paperboard or molded fiber cavities + satin hot foil</td>
                  <td>Master carton gross weight limit and drop-test outer shipper sizing</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Review board grades in our <a href="/materials">materials library</a>, compare blind debossing and satin foil in our <a href="/finishes">finishes library</a>, or estimate flat-pack vs. rigid freight volume in the <a href="/tools/freight-cbm-calculator">freight CBM calculator</a>. Outer shipping cartons and void-fill ratios follow <a href="https://eur-lex.europa.eu/eli/reg/2025/40/oj" target="_blank" rel="noopener noreferrer">Regulation (EU) 2025/40 (EU PPWR)</a> Article 24 where shipped to the EU, <a href="https://www.iso.org/standard/50990.html" target="_blank" rel="noopener noreferrer">ISO 3394</a> dimensional standards for palletization, and <a href="https://www.iso.org/standard/2859-1" target="_blank" rel="noopener noreferrer">ISO 2859-1</a> AQL sampling checks before dispatch.
          </p>
        </section>
      )}
      {item.slug === "candle-home-fragrance-packaging" && (
        <section className="purchase-guide" aria-labelledby="candle-jar-engineering">
          <p className="section-kicker">Heavy glass-jar base &amp; divider protection</p>
          <h2 id="candle-jar-engineering">
            Glass-jar base support and divider drop-protection specs for candles &amp; diffusers
          </h2>
          <p>
            Poured glass candle vessels and reed diffuser bottles concentrate heavy mass onto a narrow footprint. Engineer base load support, interlocking divider clearance and vessel rim protection together before cutting bulk dies.
          </p>
          <div style={{ overflowX: "auto" }} role="region" aria-label="Candle and home fragrance glass-jar packaging specifications" tabIndex={0}>
            <table>
              <caption>Engineering specification table for heavy glass candle jar and reed diffuser packaging</caption>
              <thead>
                <tr>
                  <th scope="col">Home fragrance format</th>
                  <th scope="col">Recommended structure &amp; core</th>
                  <th scope="col">Base support &amp; divider drop spec</th>
                  <th scope="col">Critical white-dummy check</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Single luxury candle jar (200–500 g)</th>
                  <td><a href="/packaging/shoulder-neck-boxes">Shoulder-neck rigid box</a> (2.0–2.5 mm greyboard) or <a href="/packaging/round-hexagonal-boxes">round/hexagonal box</a></td>
                  <td>Reinforced corrugated or 2.5 mm greyboard base pad + snug lower collar</td>
                  <td>Verify jar does not punch through base or scuff neck wrap during lift-off</td>
                </tr>
                <tr>
                  <th scope="row">Reed diffuser + reed sticks set</th>
                  <td><a href="/packaging/drawer-boxes">Custom drawer box</a> or magnetic book box (2.0–2.5 mm greyboard)</td>
                  <td>Dedicated side stick channel + stepped paperboard collar locking glass shoulder</td>
                  <td>Confirm sticks do not bend at end stops and capped bottle cannot tip sideways</td>
                </tr>
                <tr>
                  <th scope="row">Twin candle jar gift / DTC parcel</th>
                  <td><a href="/packaging/mailer-boxes">Divided roll-end mailer</a> (B-flute or E-flute) or rigid box + outer shipper</td>
                  <td>Double-wall corrugated center divider + 10–15 mm recessed perimeter bumper walls</td>
                  <td>Check corner-drop buffer clearance and glass-to-glass separation under transit load</td>
                </tr>
                <tr>
                  <th scope="row">Retail shelf candle carton</th>
                  <td>350–400 gsm virgin SBS hexagonal or square crash-lock bottom carton</td>
                  <td>Auto-lock bottom + corrugated E-flute inner liner or bottom cushion disk</td>
                  <td>Test crash-lock bottom retention with filled jar held 30 cm above worktable</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Explore structure tolerances on <a href="/packaging/shoulder-neck-boxes">shoulder-neck boxes</a>, <a href="/packaging/round-hexagonal-boxes">round &amp; hexagonal boxes</a> and <a href="/packaging/mailer-boxes">DTC mailer boxes</a>, or check board weights in our <a href="/materials">materials library</a> and <a href="/glossary">packaging glossary</a>.
          </p>
        </section>
      )}
      {item.slug === "christmas-seasonal-gift-packaging" && (
        <section className="purchase-guide" aria-labelledby="christmas-seasonal-planning">
          <p className="section-kicker">Seasonal lead-time &amp; festive finish engineering</p>
          <h2 id="christmas-seasonal-planning">
            Advent calendar &amp; Christmas gift production lead-time planning and foil/emboss specs
          </h2>
          <p>
            Holiday campaigns fail when sampling starts too late or multi-process festive finishes bridge on dark wraps. Align structural sign-off, foil/emboss tooling and ocean-freight schedules using the planning matrix below.
          </p>
          <div style={{ overflowX: "auto" }} role="region" aria-label="Christmas and seasonal gift packaging timeline and finish specifications" tabIndex={0}>
            <table>
              <caption>Production schedule and finish specification matrix for Christmas &amp; seasonal gift packaging</caption>
              <thead>
                <tr>
                  <th scope="col">Seasonal format</th>
                  <th scope="col">Target sampling &amp; production window</th>
                  <th scope="col">Foil, emboss &amp; wrap tolerances</th>
                  <th scope="col">Freight &amp; assembly check</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">12- or 24-drawer advent calendar</th>
                  <td>Sample May–June; lock bulk production by July (30–40 days factory run)</td>
                  <td>Anti-scratch matte lamination + ≥0.3 mm foil strokes on numbered drawer fronts</td>
                  <td>Check cumulative drawer grid tolerance across all rows &amp; master carton CBM</td>
                </tr>
                <tr>
                  <th scope="row">Foil-stamped magnetic holiday gift set</th>
                  <td>Sample June–July; bulk production 20–35 days after golden sample sign-off</td>
                  <td>Deep red/forest/navy wrap + hot foil stamping + blind or registered embossing</td>
                  <td>Consider <a href="/packaging/collapsible-rigid-boxes">collapsible rigid boxes</a> to cut peak-season ocean freight CBM</td>
                </tr>
                <tr>
                  <th scope="row">Divided Christmas ornament mailer</th>
                  <td>Sample July–Aug; bulk production 18–25 days</td>
                  <td>Inside-lid festive flexo or litho print on E/B-flute <a href="/packaging/mailer-boxes">divided roll-end mailer</a></td>
                  <td>Ships flat; verify cell wall height clears ornament hangers and finials</td>
                </tr>
                <tr>
                  <th scope="row">Festive crash-lock &amp; pillow cartons</th>
                  <td>Sample July–Aug; bulk production 15–25 days</td>
                  <td>350–400 gsm C1S SBS with spot UV or metallic foil accents</td>
                  <td>Verify fold-crease score cracking on dark full-bleed holiday prints</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Review foil and embossing rules in our <a href="/finishes">surface finishes library</a>, calculate Q4 container volume in the <a href="/tools/freight-cbm-calculator">freight CBM calculator</a>, or confirm white-dummy lead times on our <a href="/samples">sampling service page</a>.
          </p>
        </section>
      )}
      {item.slug === "medical-precision-instrument-packaging" && (
        <section className="purchase-guide" aria-labelledby="instrument-secondary-specs">
          <p className="section-kicker">Secondary protective presentation &amp; transit specs</p>
          <h2 id="instrument-secondary-specs">
            Secondary protective box and custom-cut insert specifications for diagnostic &amp; metrology instruments
          </h2>
          <p>
            MTT Packaging engineers <strong>non-sterile secondary protective presentation, storage and transit packaging</strong> for cleaned or primary-pouched diagnostic instruments and precision metrology tools. Sterile-barrier or regulatory primary medical device packaging is outside scope and must be validated separately by the device manufacturer.
          </p>
          <div style={{ overflowX: "auto" }} role="region" aria-label="Medical and precision instrument secondary packaging specifications" tabIndex={0}>
            <table>
              <caption>Secondary protective rigid/corrugated box and custom-cut insert matrix for instruments</caption>
              <thead>
                <tr>
                  <th scope="col">Instrument category</th>
                  <th scope="col">Recommended secondary box structure</th>
                  <th scope="col">Custom-cut insert &amp; retention spec</th>
                  <th scope="col">Critical white-dummy check</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Ultrasound probes, ECG recorders &amp; handhelds</th>
                  <td><a href="/packaging/magnetic-book-boxes">Hinged book rigid case</a> or <a href="/packaging/drawer-boxes">drawer box</a> (2.5–3.0 mm greyboard)</td>
                  <td>Multi-depth high-density EVA foam with separate coiled-cable well &amp; lid pad</td>
                  <td>Verify cable bend radius, connector pin clearance and manual/certificate pocket</td>
                </tr>
                <tr>
                  <th scope="row">Digital calipers, micrometers &amp; dial gauges</th>
                  <td>Hinged rigid case or heavy <a href="/packaging/lift-off-lid-boxes">lift-off lid box</a> (2.5–3.0 mm greyboard)</td>
                  <td>Precision-routed EVA foam or reinforced paperboard cradle with finger-lift notches</td>
                  <td>Confirm zero jaw/spindle impact when box is inverted and secure setting-standard slot</td>
                </tr>
                <tr>
                  <th scope="row">Microscope objectives &amp; trial lens sets</th>
                  <td><a href="/packaging/round-hexagonal-boxes">Round drum or hexagonal rigid box</a></td>
                  <td>Radial die-cut EVA or laminated paperboard ring separating capped optical barrels</td>
                  <td>Check uniform radial slot spacing, lid drop clearance and zero barrel contact</td>
                </tr>
                <tr>
                  <th scope="row">Machinist levels &amp; field-service gauges</th>
                  <td><a href="/packaging/mailer-boxes">Roll-end corrugated mailer</a> (B-flute) with folded-saddle cradle</td>
                  <td>Suspended double-wall corrugated saddle isolating spirit vials and machined faces</td>
                  <td>Verify end-cap bumper clearance and closure tab retention under courier handling</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Compare EVA foam and paperboard insert trade-offs on our <a href="/packaging/custom-inserts">custom inserts hub</a>, review inspection tolerances in our <a href="/glossary">packaging glossary</a>, or start a dimensional review on our <a href="/samples">white-dummy sampling page</a>.
          </p>
        </section>
      )}
      <IndustryProducts industry={item.slug} />
      <section className="industry-section">
        <div>
          <p className="section-kicker">Structure directions</p>
          <h2>Match the box to the product and the experience.</h2>
        </div>
        <div className="structure-list">
          {item.structures.map(([title, copy], i) => (
            <article key={title}>
              <b>0{i + 1}</b>
              {item.structureImages?.[i] && <img src={item.structureImages[i]} alt={`${title}: packaging structure example`} width="720" height="720" loading="lazy" decoding="async" style={{display:"block",width:"100%",height:"auto",marginTop:18}}/>}
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="industry-priorities">
        <div>
          <p className="section-kicker light">Engineering priorities</p>
          <h2>Premium presentation must still perform.</h2>
        </div>
        <div>
          {item.priorities.map(([title, copy]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="brief-list">
        <div>
          <p className="section-kicker">A useful first brief</p>
          <h2>Send these details for a focused review.</h2>
        </div>
        <ol>
          {item.brief.map((line, i) => (
            <li key={line}>
              <b>0{i + 1}</b>
              {line}
            </li>
          ))}
        </ol>
      </section>
      <section className="buyer-planning" aria-labelledby="industry-buying-guides">
        <p className="section-kicker">Packaging buying guides</p>
        <h2 id="industry-buying-guides">Resolve the specifications before ordering.</h2>
        <nav className="buyer-guides" aria-label={`${item.eyebrow} buying guides`}>
          {item.guides.map(([label, slug]) => <a key={slug} href={`/insights/${slug}`}>{label} →</a>)}
        </nav>
      </section>
      <section className="industry-faq">
        <div>
          <p className="section-kicker">Specific questions</p>
          <h2>What buyers usually need to confirm.</h2>
        </div>
        <div>
          {item.faq.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <span>+</span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      {item.slug === 'perfume-fragrance-packaging' && (
        <aside className="page-cta">
          <p>Perfume insert guide</p>
          <h2>Learn how to support glass bottles without compromising presentation.</h2>
          <a className="button" href="/insights/perfume-box-insert-design">Read the Perfume Insert Guide →</a>
        </aside>
      )}
      <aside data-application-brief={item.slug} aria-labelledby="industry-brief-heading">
        <p>Custom project · MTT Packaging</p>
        <h2 id="industry-brief-heading">
          Share the product size, quantity and presentation target with Hugo.
        </h2>
        <div className="industry-brief-actions">
          <a className="button" href={`/request-a-quote?via=industry&industry=${item.quoteIndustry}`} rel="nofollow">
            Request a quote →
          </a>
          <a href={`https://wa.me/8617207110964?text=${encodeURIComponent(`Hi Hugo! I'm looking for custom ${item.eyebrow.toLowerCase()} packaging. I have a project to discuss.`)}`} target="_blank" rel="noreferrer">
            WhatsApp Hugo ↗
          </a>
        </div>
        <p className="industry-brief-hint">You can change the industry on the quote form.</p>
      </aside>
      {item.slug === "perfume-fragrance-packaging" && <BuyerPlanning kind="perfume" />}
      <PackagingDetailNotes kind={item.slug.startsWith("perfume") ? "fragrance" : item.slug.startsWith("cosmetics") ? "skincare" : item.slug.startsWith("jewelry") ? "jewelry" : "gift"}/><RelatedPackagingStudies ids={item.slug.startsWith("perfume") ? ["fragrance","modular"] : item.slug.startsWith("cosmetics") ? ["skincare"] : item.slug.startsWith("jewelry") ? ["jewelry"] : item.slug.startsWith("wine") ? ["glass","collector"] : item.slug.startsWith("tea") ? ["tea","collector"] : ["collector","tea"]}/><SiteFooter />
    </main>
  );
}
