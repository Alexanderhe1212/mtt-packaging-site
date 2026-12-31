import { products } from '../../../lib/products';
import DesignLabel from '../../../components/DesignLabel';
import { ProductView } from '../../../components/ProductGallery';
import { SiteNav, SiteFooter } from '../../../components/SiteNav';
import { breadcrumb, organization, siteUrl } from '../../../lib/seo';

export const metadata = {
  title: 'Custom Metal Tins & Metal Containers | MTT Packaging',
  description:
    'Compare custom metal tins, lid options, tooling and matching paper gift boxes. Agree the coating, fill method and sample checks before bulk production.',
  alternates: { canonical: '/packaging/custom-metal-tins' },
  openGraph: {
    type: 'website' as const,
    title: 'Custom Metal Tins & Metal Containers | MTT Packaging',
    description:
      'Compare custom metal tins, lid options, tooling and matching paper gift boxes. Agree the coating, fill method and sample checks before bulk production.',
    url: '/packaging/custom-metal-tins',
    images: ['/products/mtt-r0201-3.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Custom Metal Tins & Metal Containers | MTT Packaging',
    description:
      'Compare custom metal tins, lid options, tooling and matching paper gift boxes. Agree the coating, fill method and sample checks before bulk production.',
    images: ['/products/mtt-r0201-3.webp'],
  },
};

const tinFaq: [string, string][] = [
  [
    'What is the minimum order quantity for custom metal tins and metal containers?',
    'Custom metal tin projects at our Changzhou, Jiangsu, China factory start at MOQ 1,000 pcs per design and US$2,000 per order in product value, excluding freight, sample charges, and other fees. Confirm existing-tooling availability or new-tooling quantity requirements for your exact specification.',
  ],
  [
    'What tinplate gauge should I specify for custom metal tins?',
    'Standard decorative and food-packaging tins use 0.23 mm tinplate for small to medium boxes, stepping up to 0.25 to 0.28 mm tinplate for larger diameters, deeper draws, or rigid gift caddies. Confirm actual wall rigidity and lid engagement on an approved physical sample before bulk production.',
  ],
  [
    'Should I choose existing tin tooling or open a custom mold for a new metal container?',
    'Start by comparing an existing container mold against your usable capacity and external dimension limits. Existing tooling avoids body-and-lid mold charges and shortens sampling; a custom mold makes sense only when your silhouette, filling line, or closure cannot fit an existing format.',
  ],
  [
    'Can MTT coordinate custom metal containers with matching rigid gift boxes?',
    'Yes. MTT Packaging coordinates the metal tin specification and the matching custom rigid outer box, sleeve, or fitted insert as separate line items, verifying finished container tolerances on physical samples before cutting paper insert cavities.',
  ],
  [
    'How do I specify direct food contact or aroma retention for custom metal tins?',
    'State the exact food, tea, or coffee contents, filling method, destination market, and storage conditions in your brief to info@mttpackaging.com so the tinplate grade, internal food-contact lacquer, and lid-closure verification are specified and documented before sample approval.',
  ],
];

export default function Page() {
  return (
    <main id="main-content" className="metal-container-page">
      <SiteNav />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              organization,
              {
                '@type': 'Service',
                name: 'Custom Metal Tins and Tinplate Containers',
                description: metadata.description,
                provider: { '@id': `${siteUrl}/#organization` },
                areaServed: 'Worldwide',
                url: `${siteUrl}/packaging/custom-metal-tins`,
              },
              {
                '@type': 'WebPage',
                name: 'Custom Metal Tins: 0.23-0.28 mm Tinplate',
                url: `${siteUrl}/packaging/custom-metal-tins`,
              },
              breadcrumb([
                ['Home', '/'],
                ['Packaging', '/packaging'],
                ['Custom Metal Tins', '/packaging/custom-metal-tins'],
              ]),
              {
                '@type': 'FAQPage',
                mainEntity: tinFaq.map(([q, a]) => ({
                  '@type': 'Question',
                  name: q,
                  acceptedAnswer: { '@type': 'Answer', text: a },
                })),
              },
            ],
          }),
        }}
      />

      <header className="page-hero">
        <div>
          <p>Changzhou Factory · MOQ 1,000 pcs &amp; US$2,000/order</p>
          <h1>Custom Metal Tins</h1>
          <p>
            Start with the container, the paper outer box or both. Our team in Changzhou, Jiangsu, China can review each item separately. Send the filled size, lid style and intended use so we can check tooling, coating requirements and physical sampling. Minimum 1,000 pieces per design and US$2,000 in product value per order, excluding freight, samples and other fees.
          </p>
          <a
            className="button"
            href="/request-a-quote?product=Custom%20metal%20tin%20container&product_family=metal"
            rel="nofollow"
          >
            Discuss your metal tin →
          </a>
          <p>
            Already have the jars or tins?{' '}
            <a href="/products?contents=jar-tin" rel="nofollow">
              Find paper outer boxes →
            </a>
          </p>
        </div>
        <figure>
          <img
            src="/products/mtt-r0201-3.webp"
            alt="Coordinated two-tin tea gift layout in a plum paper outer box"
            width="500"
            height="500"
          />
          <figcaption>
            Design concept · Paper presentation box for two tins from MTT Packaging (Changzhou, Jiangsu, China). Confirm tinplate gauge, internal lacquer, and outer-box fit on physical samples.
          </figcaption>
        </figure>
      </header>

      <section className="catalogue-shell">
        <h2>Tinplate Gauge, Finish &amp; MOQ Decision Table</h2>
        <div
          className="knowledge-table"
          role="region"
          aria-label="Custom metal tin gauge, finish, and MOQ decision table"
          tabIndex={0}
        >
          <table>
            <caption>
              Verifiable buyer decision matrix for custom metal tins (Changzhou factory · physical sample first · MOQ 1,000 pcs &amp; US$2,000/order)
            </caption>
            <thead>
              <tr>
                <th scope="col">Tin Format &amp; Gauge</th>
                <th scope="col">Finish &amp; Internal Coating</th>
                <th scope="col">Tooling &amp; MOQ Requirement</th>
                <th scope="col">Physical Sample Approval Check</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Slip-lid round or square tin (0.23 to 0.25 mm tinplate)</th>
                <td>CMYK or Pantone litho print, matte/gloss varnish, clear or gold food-contact internal lacquer.</td>
                <td>MOQ 1,000 pcs &amp; US$2,000/order; check existing stock molds before quoting new body-and-lid tooling.</td>
                <td>Lid overlap friction, rolled rim edge smoothness, and seam alignment.</td>
              </tr>
              <tr>
                <th scope="row">Hinged rectangular tin (0.23 to 0.25 mm tinplate)</th>
                <td>Offset print with optional embossed lid logo, spot gloss varnish, and protective internal coating.</td>
                <td>MOQ 1,000 pcs &amp; US$2,000/order; existing rectangular tooling minimizes setup, custom emboss dies quoted separately.</td>
                <td>Hinge durability over repeated opening, latch snap, and print registration on corners.</td>
              </tr>
              <tr>
                <th scope="row">Double-lid or inner-plug tea tin (0.25 to 0.28 mm tinplate)</th>
                <td>Food-contact internal lacquer with tight inner-plug seal; exterior Pantone metallic or matte lacquer.</td>
                <td>MOQ 1,000 pcs &amp; US$2,000/order; confirm stock inner-plug tooling and market-specific food-contact documentation.</td>
                <td>Inner-plug removal force, outer-lid seating, and separate sealing verification if required.</td>
              </tr>
              <tr>
                <th scope="row">Stock tin + custom rigid outer box (0.23 to 0.28 mm tinplate)</th>
                <td>Standard brushed or lacquered tin paired with full-bleed CMYK/foil rigid gift box and fitted insert.</td>
                <td>MOQ 1,000 pcs &amp; US$2,000/order; avoids custom metal mold fees while customizing outer gift presentation.</td>
                <td>Insert cavity clearance around lid rims, finger-lift access, and loaded export carton transit check.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Offset colour tolerances on tinplate and matching paper outer boxes can be referenced against{' '}
          <a href="https://www.iso.org/standard/57833.html" target="_blank" rel="noopener noreferrer">
            ISO 12647-2 offset print colour standards
          </a>
          , while outer export master cartons follow{' '}
          <a href="https://www.fefco.org/technical-information/fefco-code" target="_blank" rel="noopener noreferrer">
            FEFCO corrugated box codes
          </a>
          . For a deeper breakdown of mold ownership and food-grade briefs, read our{' '}
          <a href="/insights/custom-metal-tin-packaging-tooling-moq-food-grade-guide">
            custom metal tin tooling, MOQ, and food-grade guide
          </a>
          .
        </p>

        <h2>Start with the contents and the lid</h2>
        <p>
          Tell us what goes inside, whether it is separately sealed, the intended market, and how the container will be opened and reused. Send a reference sample or drawing where available to info@mttpackaging.com. For tea, coffee, or other filled products, include the filling method and internal-surface requirements in the brief.
        </p>

        <h2>A comparable metal-container specification</h2>
        <ul>
          <li>
            <strong>Material and gauge:</strong> specify 0.23 to 0.28 mm{' '}
            <a href="https://www.iso.org/standard/85098.html" target="_blank" rel="noopener noreferrer">
              ISO 11949 tinplate
            </a>{' '}
            grade and separate body, lid, and internal lacquer requirements so quotes remain comparable.
          </li>
          <li>
            <strong>Size:</strong> provide maximum external diameter or length × width, total height with the lid fitted, and required usable capacity. Dimensions and capacity are different requirements.
          </li>
          <li>
            <strong>Closure:</strong> describe the opening action, lid overlap, and any sealing requirement. A close-fitting lid alone does not establish an airtight or leak-resistant container.
          </li>
          <li>
            <strong>Decoration:</strong> send artwork, colour reference, and preferred surface finish. Identify where raised or recessed embossing should appear and confirm feasibility on the proposed tooling and physical sample.
          </li>
          <li>
            <strong>Quantity and tooling:</strong> state quantity per size and artwork version. Ask for existing-tooling and new-tooling proposals separately where available; bulk orders start at MOQ 1,000 pcs per design and US$2,000 per order in product value, excluding freight, samples, and other fees.
          </li>
        </ul>

        <h2>Existing tooling or a new shape?</h2>
        <p>
          Start by comparing an available container size with the required usable capacity and maximum outer dimensions. Existing tooling avoids a new body-and-lid tooling scope, though availability, condition, decoration options, and minimum quantity still require confirmation. A new shape is worth reviewing when the product, filling process, or presentation cannot work within an existing format.
        </p>
        <ul>
          <li>
            <strong>Existing format:</strong> request the actual drawing and a representative physical sample. Check the rim, seam, usable opening, and lid engagement before designing a paper insert.
          </li>
          <li>
            <strong>New tooling:</strong> identify which components need tools, who owns them, the revision allowance, and the sample approval milestone. Keep tool charges separate from unit price.
          </li>
          <li>
            <strong>Repeat orders:</strong> record the approved drawing revision, tinplate gauge, internal coating, colour reference, and packing method so a reorder can be compared against the exact golden sample.
          </li>
        </ul>

        <h2>Will your food pack fit a shaped tin?</h2>
        <p>
          If the tin holds individually wrapped biscuits or tea sachets, send a filled pack with its folds and seals intact. A shaped tin can meet the overall length and width on the drawing and still pinch a wrapper at a narrow corner. Mark the smallest usable opening under the rim and show how the pack goes in and comes out.
        </p>
        <p>
          For loose contents, give the intended fill weight and a representative sample. During sampling, fill the proposed shape using the intended method, check the space beneath the lid, and inspect the rim after closing. For direct food contact, identify the food, destination, and storage conditions so the body, coating, and lid can be reviewed for that particular use before approval.
        </p>
        <p>
          If the silhouette is mainly for display, request two comparable proposals: an existing tin with a shaped paper sleeve, and a custom-shaped metal body and matching lid. Ask for tooling, sample charges, and unit prices on separate lines. The{' '}
          <a href="/insights/custom-tea-tins-buying-guide">tea tin buying guide</a> explains the container brief; the{' '}
          <a href="/products/custom-tea-tin-sleeve-carton">tea tin sleeve and tray</a> shows how an outer pack can carry the artwork.
        </p>

        <h2>Approve three parts of the pack separately</h2>
        <ol>
          <li>
            <strong>Container:</strong> check body and lid dimensions, opening and closing, edge condition, and the specified internal surface. Define any sealing requirement and its verification separately.
          </li>
          <li>
            <strong>Decoration:</strong> review printed colour, registration, seams, and the placement of embossed or recessed features on a physical sample. Ask whether the sample and production decoration methods differ.
          </li>
          <li>
            <strong>Complete gift set:</strong> fit the finished filled tins into the insert, check removal access and lid clearance, then assess the loaded shipping pack for its distribution route.
          </li>
        </ol>
        <p>
          For transport evaluation,{' '}
          <a href="https://www.ista.org/test_procedures.php" target="_blank" rel="noopener noreferrer">
            ISTA distinguishes early screening from distribution simulation
          </a>
          . Agree the relevant procedure and acceptance criteria with the test provider; listing a procedure is not a test result. Before booking sea or air freight for multi-tin gift sets, estimate carton count and total export volume with our{' '}
          <a href="/tools/freight-cbm-calculator">Packaging CBM &amp; Freight Weight Calculator</a>.
        </p>

        <h2>Keep container approval separate from outer-box fit</h2>
        <p>
          Approve the finished container dimensions before fixing the paper insert cavities. Review support under the body, clearance around the lid rim, and access for removal. If the set includes several tins, confirm each size and position rather than scaling one cavity across the layout. Pair your tins with our{' '}
          <a href="/packaging/custom-rigid-boxes">custom rigid boxes</a> for multi-unit gift presentation.
        </p>
        <p>
          For direct-contact applications, specify the contents and request the relevant material and internal-coating documentation for the intended use. A gift-set image cannot establish those properties.
        </p>

        <h2>Compare three metal containers</h2>
        <p>Choose a body and lid here. If you already have filled tins, use the separate paper packaging list below.</p>
        <div className="product-grid">
          {products.filter(p=>p.family==='metal').map(p=><a className="product-card" key={p.code} href={`/products/${p.slug}`}>
            <ProductView src={p.image} alt={p.structureName} card/>
            <div><DesignLabel item={p}/><h3>{p.structureName}</h3><p>{p.logic}</p></div>
          </a>)}
        </div>
        <h2>Coordinate an existing paper-box design</h2>
        <p>
          Explore the <a href="/products/tea-tin-pairing-lift-off">two-tin lift-off gift box</a>,{' '}
          <a href="/products/custom-tea-tin-sleeve-carton">tea-tin paperboard sleeve and tray</a>, or{' '}
          <a href="/products/custom-tea-tin-mailer">tea-tin corrugated mailer</a>. These existing pages describe the outer packaging; they are not separate metal-container SKUs.
        </p>
        <p>
          <a href="/products?contents=jar-tin" rel="nofollow">
            Compare all jar and tin outer boxes →
          </a>{' '}
          ·{' '}
          <a href="/industries/tea-coffee-chocolate-packaging">
            Explore tea, coffee &amp; chocolate packaging →
          </a>
        </p>

        <h2>Send the brief for review</h2>
        <p>
          Provide contents, a sample or drawing, target dimensions, lid requirements, artwork, quantity, and destination to info@mttpackaging.com. State whether you need the metal container alone or a coordinated outer box and insert. MTT Packaging in Changzhou, Jiangsu, China will review the scope before a physical sample and quotation are agreed.
        </p>
        <a
          className="button"
          href="/request-a-quote?product=Custom%20metal%20tin%20container&product_family=metal"
          rel="nofollow"
        >
          Send your container requirements →
        </a>
      </section>

      <section className="industry-faq" aria-label="Custom metal tins frequently asked questions">
        <div>
          <p className="section-kicker">Metal container FAQ</p>
          <p style={{ fontSize: '1.35rem', fontWeight: 600, margin: '0.25rem 0 0' }}>
            What buyers usually confirm before sampling
          </p>
        </div>
        <div>
          {tinFaq.map(([q, a]) => (
            <article key={q} style={{ padding: '0.9rem 0', borderBottom: '1px solid rgba(0,0,0,0.1)' }}>
              <h2 style={{ fontSize: '1.1rem', margin: '0 0 0.45rem' }}>{q}</h2>
              <p style={{ margin: 0 }}>
                {a}{' '}
                {q.includes('tinplate gauge') ? (
                  <a href="https://www.iso.org/standard/85098.html" target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.85rem' }}>
                    (ISO 11949 reference)
                  </a>
                ) : null}
              </p>
            </article>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
