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
      {item.slug === "perfume-fragrance-packaging" && <FragrancePlanning />}
      {item.slug === "cosmetics-skincare-packaging" && <CosmeticsPlanning />}
      {item.slug === "wine-spirits-packaging" && (
        <section className="purchase-guide" aria-labelledby="wine-engineering-specs">
          <p className="section-kicker">Heavy-bottle engineering specs</p>
          <h2 id="wine-engineering-specs">
            Compare wine &amp; spirits box structures by bottle weight and shipping route
          </h2>
          <p>
            A filled 750 ml glass wine or spirits bottle weighs roughly 1.1 to 1.6 kg, and twin-bottle sets exceed 2.5 kg before outer packing. Confirm wall caliper, neck collar support and corrugated outer clearance on a loaded white-dummy sample before production.
          </p>
          <div style={{ overflowX: "auto" }} role="region" aria-label="Wine and spirits packaging specifications" tabIndex={0}>
            <table>
              <caption>Engineering specification matrix for custom wine and spirits presentation boxes</caption>
              <thead>
                <tr>
                  <th scope="col">Structure</th>
                  <th scope="col">Recommended board core</th>
                  <th scope="col">Retention &amp; insert system</th>
                  <th scope="col">Critical sample check</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Double-door hinged wine box</th>
                  <td>2.5–3.0 mm dense greyboard (1,500–1,800 gsm) or MDF for ultra-heavy decanters</td>
                  <td>Rigid center divider + neck collar &amp; base well (EVA or folded board)</td>
                  <td>Door seam alignment, dual-hinge flex, magnet pull balance and finger-lift clearance</td>
                </tr>
                <tr>
                  <th scope="row">Lift-off lid spirits box</th>
                  <td>2.0–3.0 mm greyboard with V-grooved walls</td>
                  <td>Die-cut EVA foam, molded fiber or double-wall paperboard cradle</td>
                  <td>Lid drop friction under bottle weight and base-corner scuff resistance</td>
                </tr>
                <tr>
                  <th scope="row">Collapsible magnetic wine kit</th>
                  <td>2.0–2.5 mm greyboard with fold-flat corner tabs</td>
                  <td>Flat-packed paperboard partitions for accessories &amp; tasting tools</td>
                  <td>Corner magnetic lock rigidity and complete CBM savings including inserts</td>
                </tr>
                <tr>
                  <th scope="row">Reinforced bottle paper bag</th>
                  <td>250–300 gsm art/kraft body + 450 gsm top turnover &amp; base card</td>
                  <td>Knotted cotton rope or wide ribbon handles</td>
                  <td>Loaded hang test with filled glass bottle to verify handle eyelet load</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Compare structural details on our <a href="/packaging/double-door-rigid-boxes">double-door rigid boxes page</a> or calculate outer shipping volume with the <a href="/tools/freight-cbm-calculator">freight CBM calculator</a>.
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
            Review board grades in our <a href="/materials">materials library</a>, compare blind debossing and satin foil in our <a href="/finishes">finishes library</a>, or estimate flat-pack vs. rigid freight volume in the <a href="/tools/freight-cbm-calculator">freight CBM calculator</a>.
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
      <aside>
        <p>Custom project · MTT Packaging</p>
        <h2>
          Share the product size, quantity and presentation target with Hugo.
        </h2>
        <a className="button" href={`https://wa.me/8617207110964?text=${encodeURIComponent(`Hi Hugo! I'm looking for custom ${item.eyebrow.toLowerCase()} packaging. I have a project to discuss.`)}`} target="_blank" rel="noreferrer">
          WhatsApp Hugo ↗
        </a>
        <p style={{ marginTop: '12px', fontSize: '12px', color: '#8a9a8d' }}>Message Hugo on WhatsApp for a quick response about your project.</p>
      </aside>
      {item.slug === "perfume-fragrance-packaging" && <BuyerPlanning kind="perfume" />}
      <PackagingDetailNotes kind={item.slug.startsWith("perfume") ? "fragrance" : item.slug.startsWith("cosmetics") ? "skincare" : item.slug.startsWith("jewelry") ? "jewelry" : "gift"}/><RelatedPackagingStudies ids={item.slug.startsWith("perfume") ? ["fragrance","modular"] : item.slug.startsWith("cosmetics") ? ["skincare"] : item.slug.startsWith("jewelry") ? ["jewelry"] : item.slug.startsWith("wine") ? ["glass","collector"] : item.slug.startsWith("tea") ? ["tea","collector"] : ["collector","tea"]}/><SiteFooter />
    </main>
  );
}
