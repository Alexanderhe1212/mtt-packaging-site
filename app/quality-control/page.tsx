import RelatedPackagingStudies from "../../components/RelatedPackagingStudies";
import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../components/SiteNav";
import { breadcrumb, organization, siteUrl } from "../../lib/seo";

export const metadata: Metadata = {
  title: "Packaging Quality Control & AQL Inspection | MTT Packaging",
  description:
    "Compare empty and loaded rigid boxes, inspect board and finishes, and agree on an AQL sampling plan and defect categories before production.",
  alternates: { canonical: "/quality-control" },
  openGraph: { type: 'website' as const,
    title: "Packaging Quality Control & AQL Inspection | MTT Packaging",
    description:
      "Compare empty and loaded rigid boxes, inspect board and finishes, and agree on an AQL sampling plan and defect categories before production.",
    url: "/quality-control",
    images: [{url:"/design/customization/greyboard.webp",alt:"Greyboard material illustration for planning a packaging inspection"}],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      name: "Quality Control at MTT Packaging",
      description:
        "Quality control checkpoints for custom packaging production at MTT Packaging.",
      url: `${siteUrl}/quality-control`,
    },
    organization,
    breadcrumb([
      ["Home", "/"],
      ["Quality Control", "/quality-control"],
    ]),
  ],
};

/*
 * QUALITY CONTROL PAGE — CONTENT POLICY
 *
 * This page describes quality control checkpoints that are standard in
 * custom packaging production. The checkpoints listed below are industry-standard
 * and apply to the types of packaging MTT produces.
 *
 * TODO: Owner must verify and provide:
 * 1. Specific QC inspection criteria and tolerances
 * 2. Real QC photos from actual production
 * 3. Any certifications (ISO 9001, etc.) — only if actually held
 * 4. Specific defect rates or quality statistics — only if verified
 * 5. Third-party inspection capabilities
 * 6. Customer-approved QC standards
 */

export default function QualityControlPage() {
  return (
    <main id="main-content" className="qc-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <header className="page-hero">
        <div>
          <p>Quality Control</p>
          <h1>Packaging quality control &amp; AQL inspection</h1>
          <p>
            Which sample sets the standard for your order? Agree on a signed sample, a drawing revision and a packing method with our Changzhou team. Record what to measure, how to classify a defect and who can release the shipment.
          </p>
        </div>
        <figure className="qc-material">
          <img src="/design/customization/greyboard.webp" alt="Exposed greyboard edges" width="1440" height="1080"/>
          <figcaption>Material illustration · Check the board grade and thickness against the approved specification.</figcaption>
        </figure>
      </header>
      <nav className="mtt-panel mtt-action-row" aria-label="Review a sample with the factory">
        <a href="#door-gap-example">See the loaded box check ↓</a>
        <a href="/about/changzhou-rigid-box-factory#review-stations">View the factory evidence checklist →</a>
        <a href="/briefs/mtt-rigid-review-record.csv" download>Download a blank inspection record</a>
      </nav>

      <section className="mtt-panel qc-door-check" id="door-gap-example" aria-labelledby="door-gap-heading">
        <div>
          <p className="mtt-overline">Double-door rigid box</p>
          <h2 id="door-gap-heading">Worked example of a door gap under load</h2>
          <p>The doors can meet evenly on an empty box, then shift when the product presses against its support. The average gap can stay the same. Check three positions on the same sample before you change the hinges.</p>
          <p><a href="/products/double-door-upright-frame-gift-box">View the MTT-R1307 support frame concept →</a></p>
        </div>
        <div className="qc-reading">
          <p id="qc-units">Illustrative readings in millimetres</p>
          <span id="qc-scroll">Scroll sideways to compare the readings.</span>
          <div role="region" aria-labelledby="qc-units" className="qc-read-scroll" tabIndex={0}>
          <table aria-labelledby="qc-units">
            <thead>
              <tr><th scope="col">Box</th><th scope="col">Top</th><th scope="col">Middle</th><th scope="col">Base</th><th scope="col">Range</th></tr>
            </thead>
            <tbody>
              <tr><th scope="row">Empty</th><td>1.0</td><td>1.0</td><td>1.0</td><td>0.0</td></tr>
              <tr><th scope="row">Loaded</th><td>0.6</td><td>1.0</td><td>1.4</td><td>0.8</td></tr>
            </tbody>
          </table>
          </div>
          <p>Both rows average <strong>1.0 mm</strong>. For the loaded box, subtract the smallest reading from the largest. The range is <strong>1.4 − 0.6 = 0.8 mm</strong>. These hypothetical values set no pass or fail limit. Agree the allowable variation on your signed sample.</p>
          <ol>
            <li>Mark the three points and photograph the empty seam with a scale.</li>
            <li>Seat the actual product and any accessories. Close both doors without squeezing and measure at the same marks.</li>
            <li>If one edge rubs, record where it first touches. Change one detail at a time and repeat with the same load.</li>
          </ol>
          <a className="button" href="/briefs/trials/MTT-R1307.csv" download>Download the door check sheet (CSV)</a>
        </div>
      </section>

      <section className="qc-section">
        <div>
          <p className="section-kicker">Quality checkpoints</p>
          <h2>What should the inspection plan cover?</h2>
        </div>
        <div className="knowledge-table" role="region" aria-label="Quality checks by stage" tabIndex={0} style={{ gridColumn: "1 / -1", marginBottom: 28 }}>
          <table>
            <caption>Three inspection stages to agree before production</caption>
            <thead>
              <tr>
                <th scope="col">QC Stage</th>
                <th scope="col">Timing</th>
                <th scope="col">Checks to specify</th>
                <th scope="col">Agreed reference</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">IQC (Incoming Quality Control)</th>
                <td>Before printing &amp; die-cutting</td>
                <td>Greyboard caliper and rigidity, SBS/specialty paper GSM (see our <a href="/materials">materials library</a>), surface cleanliness, foil roll and insert foam density.</td>
                <td>Confirmed bill of materials &amp; approved physical white-dummy sample</td>
              </tr>
              <tr>
                <th scope="row">IPQC (In-Process Quality Control)</th>
                <td>During printing, finishing &amp; assembly</td>
                <td>Pantone color delta, foil/emboss/spot-UV registration (see our <a href="/finishes">surface finishes library</a>), crease fold alignment, corner wrap adhesion and magnet pull strength.</td>
                <td>Signed press proof, Pantone reference &amp; golden production sample</td>
              </tr>
              <tr>
                <th scope="row">Pre-Shipment AQL Inspection</th>
                <td>After finished assembly &amp; export packing</td>
                <td>Visual defects (Critical / Major / Minor), dimensional fit with product or mock-up, master carton count, shipping marks and transit protection.</td>
                <td>Lot definition, sampling plan, defect classes and release authority agreed with the buyer</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="qc-grid">
          <article>
            <b>01</b><h3>Board and wrap</h3>
            <p>Check the board thickness and paper weight separately. A matching paper weight alone cannot tell you how a wrapped lid will fit.</p>
          </article>
          <article>
            <b>02</b><h3>Colour reference</h3>
            <p>Compare the proof on the specified paper under agreed lighting. Keep a finished swatch for comparison if the coating changes the colour.</p>
          </article>
          <article>
            <b>03</b><h3>Printed details</h3>
            <p>Read the smallest text at actual size. Check alignment across folds and scan the final barcode on the finished surface if the pack uses one.</p>
          </article>
          <article>
            <b>04</b><h3>Surface finish</h3>
            <p>Inspect foil edges, fine details in the emboss and the position of spot UV against the print. Record the first visible lift or crack with a close-up.</p>
          </article>
          <article>
            <b>05</b><h3>Cut and crease</h3>
            <p>Match the flat sheet to the approved drawing. Fold a sample and check for exposed edges, a shifted crease or cracking along the score.</p>
          </article>
          <article>
            <b>06</b><h3>Box assembly</h3>
            <p>Set the empty box on a level surface. Look for rocking corners, lifted wrap and uneven reveals, then open and close it with the product inside.</p>
          </article>
          <article>
            <b>07</b><h3>Insert fit</h3>
            <p>Include caps, cards and accessories. Check whether items move, mark the lining or require excessive force to remove. Note any substitute load.</p>
          </article>
          <article>
            <b>08</b><h3>Lot decision</h3>
            <p>Agree which defects are critical, major or minor. Use the <a href="/insights/packaging-aql-sampling-plan-defect-classification-guide">AQL sampling and defect classification guide</a> to discuss how many units to inspect and when to hold a lot.</p>
          </article>
          <article>
            <b>09</b><h3>Export packing</h3>
            <p>Count units in the packed carton. Record its outer dimensions, gross weight, internal protection and shipping marks against the packing list.</p>
          </article>
        </div>
      </section>

      <section className="qc-section qc-approach">
        <div>
          <p className="section-kicker">Approval record</p>
          <h2>Who can release the shipment?</h2>
        </div>
        <div>
          <p>Identify the person who can accept the lot, ask for rework or request a new inspection. Keep the lot number, sample ID, artwork version and drawing revision on the same record.</p>
          <p>If a check falls outside the agreed limits, record the affected quantity, attach the evidence and agree on the next action. Keep the original readings when you add the recheck.</p>
          <p>If you plan to use an independent inspector, share the scope, location and timing before placing the order. Confirm access, fees and reporting arrangements in writing.</p>
        </div>
      </section>

      {/*
       * TODO: The following require owner-verified information.
       *
       * SECTION: Certifications
       * - Only add if MTT Packaging holds verified certifications
       * - Examples: ISO 9001, BSCI, Sedex
       * - Include certificate numbers and validity
       *
       * SECTION: Inspection equipment
       * - Only add if owner provides verified equipment list
       * - Examples: spectrophotometer, caliper, drop test equipment
       *
       * SECTION: QC statistics
       * - Only add verified defect rates or quality metrics
       * - Never fabricate numbers
       *
       * SECTION: Real QC photos
       * - Add actual inspection photos when available
       * - Replace placeholder images with real production evidence
       */}

      <aside className="page-cta">
        <p>Planning a production order?</p>
        <h2>Share the sample revision and the checks that matter for your order.</h2>
        <a className="button" href="/request-a-quote">
          Request a Quote →
        </a>
      </aside>

      <RelatedPackagingStudies ids={["glass", "modular"]}/><SiteFooter />
    </main>
  );
}
