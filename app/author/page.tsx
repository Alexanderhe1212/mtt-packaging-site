import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../components/SiteNav";
import { breadcrumb, organization, siteUrl } from "../../lib/seo";

const authorDescription =
  "Hugo He is Custom Packaging Consultant at MTT Packaging in Changzhou, Jiangsu, China, reviewing rigid box, carton, insert, AQL QC, and EU PPWR guides.";

export const metadata: Metadata = {
  title: "Hugo He | Custom Packaging Author & Consultant | MTT",
  description: authorDescription,
  alternates: { canonical: "/author" },
  openGraph: {
    type: "profile",
    title: "Hugo He | Custom Packaging Author & Consultant | MTT",
    description: authorDescription,
    url: "/author",
    images: ["/design/rigid-editorial.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hugo He | Custom Packaging Author & Consultant | MTT",
    description: authorDescription,
    images: ["/design/rigid-editorial.webp"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/author#profilepage`,
      url: `${siteUrl}/author`,
      name: "Hugo He | Custom Packaging Author & Consultant | MTT Packaging",
      description: authorDescription,
      mainEntity: { "@id": `${siteUrl}/#hugo-he` },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#hugo-he`,
      name: "Hugo He",
      jobTitle: "Custom Packaging Consultant",
      url: `${siteUrl}/author`,
      email: "info@mttpackaging.com",
      telephone: "+86 17207110964",
      worksFor: { "@id": organization["@id"] },
      knowsAbout: [
        "Custom rigid gift box engineering",
        "Greyboard caliper and V-groove construction",
        "FEFCO 0201 export carton CBM calculation",
        "EU PPWR 2026-2030 packaging compliance",
        "ISO 2859-1 AQL pre-shipment packaging inspection",
        "Physical white-dummy structural sampling",
      ],
      sameAs: ["https://zenodo.org/records/25275245"],
    },
    organization,
    breadcrumb([
      ["Home", "/"],
      ["About", "/about"],
      ["Author", "/author"],
    ]),
  ],
};

const flagshipGuides = [
  [
    "Custom Gift Box Freight CBM & EU PPWR 2026-2030 Benchmark Data",
    "/insights/custom-gift-box-freight-cbm-eu-ppwr-benchmark-data",
    "Reproducible FEFCO 0201 export carton volume and EU PPWR empty-space math archived with Zenodo DOI 10.5281/zenodo.25275245.",
  ],
  [
    "Greyboard vs. MDF Rigid Gift Box Engineering Guide",
    "/insights/greyboard-vs-mdf-rigid-gift-box-guide",
    "Board density, wall stiffness, surface wrapping, and landed freight trade-offs for luxury rigid structures.",
  ],
  [
    "Pre-Shipment AQL QC Inspection Checklist (ISO 2859-1)",
    "/insights/mtt-pre-shipment-aql-qc-inspection-checklist-guide",
    "Defect classification (Critical / Major AQL 2.5 / Minor AQL 4.0) and sign-off workflow before final balance.",
  ],
  [
    "Custom Packaging Quotation Checklist: 10 RFQ Specs",
    "/insights/custom-packaging-rfq-specification-checklist-accurate-quote-guide",
    "The 10 engineering inputs required for an itemized 24-hour factory quote and opening-video pre-check.",
  ],
  [
    "Custom Packaging Sampling Process (White-Dummy First)",
    "/insights/custom-packaging-sampling-process",
    "Why every bulk order starts with a physical white-dummy fit check before cutting dies and print plates.",
  ],
];

export default function AuthorPage() {
  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />
      <header className="page-hero">
        <div>
          <p>Editorial Author &amp; Packaging Consultant</p>
          <h1>Hugo He · MTT Packaging</h1>
          <p>
            Custom Packaging Consultant at MTT Packaging in Changzhou, Jiangsu, China.
            Responsible for structural RFQ review, physical white-dummy sampling coordination,
            export carton CBM verification, and technical buyer documentation across rigid boxes,
            folding cartons, corrugated mailers, paper bags, and custom inserts.
          </p>
        </div>
        <img
          src="/design/rigid-editorial.webp"
          srcSet="/design/rigid-editorial-480.webp 480w, /design/rigid-editorial-800.webp 800w, /design/rigid-editorial.webp 1440w"
          sizes="(max-width: 850px) 91vw, 46vw"
          alt="Custom rigid presentation box developed by MTT Packaging in Changzhou, China"
          width="900"
          height="900"
        />
      </header>

      <section className="catalogue-shell" aria-labelledby="editorial-standards-title">
        <div className="purchase-guide">
          <p className="section-kicker">Editorial &amp; Verification Policy</p>
          <h2 id="editorial-standards-title">How Technical Guides Are Verified</h2>
          <p>
            Every engineering guide published on mttpackaging.com is written for brand founders,
            packaging engineers, and B2B procurement teams sourcing from China. All specifications
            follow three strict verification rules:
          </p>
          <ul>
            <li>
              <strong>Standards-backed engineering math:</strong> Board grammage (ISO 536), caliper
              (ISO 534), transit screening (ISTA), carton sizing (FEFCO / ISO 3394), and pre-shipment
              sampling (ISO 2859-1 AQL) are referenced to their published standards.
            </li>
            <li>
              <strong>Zero unverified factory claims:</strong> We never publish unverified headcount,
              floor-area, or third-party certificate claims. Commercial terms are stated plainly: MOQ
              1,000 pieces per design and US$2,000 product value per order (excluding freight, sample
              charges, and third-party fees), with a physical white-dummy sample verified before mass
              production.
            </li>
            <li>
              <strong>Open benchmark data:</strong> Our FEFCO 0201 freight CBM and EU PPWR empty-space
              benchmark dataset is publicly archived on CERN Zenodo (
              <a
                href="https://zenodo.org/records/25275245"
                target="_blank"
                rel="noopener noreferrer"
              >
                DOI 10.5281/zenodo.25275245
              </a>
              ).
            </li>
          </ul>
        </div>
      </section>

      <section className="catalogue-shell" aria-labelledby="selected-guides-title">
        <div className="purchase-guide">
          <p className="section-kicker">Selected Engineering Guides</p>
          <h2 id="selected-guides-title">Flagship Technical Documentation by Hugo He</h2>
          <ul>
            {flagshipGuides.map(([title, href, note]) => (
              <li key={href}>
                <a href={href}>
                  <strong>{title}</strong>
                </a>:{" "}
                {note}
              </li>
            ))}
          </ul>
          <p>
            Explore the full <a href="/insights">Packaging Insights library</a>, review our{" "}
            <a href="/about/changzhou-rigid-box-factory">Changzhou factory workflow</a>, or inspect
            our <a href="/samples">physical white-dummy sampling process</a>.
          </p>
        </div>
      </section>

      <section className="catalogue-shell" aria-labelledby="direct-contact-title">
        <div className="purchase-guide">
          <p className="section-kicker">Direct Project Review</p>
          <h2 id="direct-contact-title">Contact Hugo He for a 24-Hour Specification Review</h2>
          <p>
            Share your capped product dimensions (L x W x H), filled weight, target box structure,
            order quantity (MOQ 1,000 pcs/design; US$2,000 product value/order), and destination
            country for an itemized factory quotation.
          </p>
          <p>
            <a className="button" href="/request-a-quote">
              Request a 24h Factory Quote →
            </a>{" "}
            <a href="mailto:info@mttpackaging.com">info@mttpackaging.com</a> ·{" "}
            <a href="https://wa.me/8617207110964" target="_blank" rel="noopener noreferrer">
              WhatsApp +86 17207110964
            </a>
          </p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
