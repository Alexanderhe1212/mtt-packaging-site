import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../components/SiteNav";
import { breadcrumb, organization, siteUrl } from "../../lib/seo";
import MttShowcaseVideo, { mttShowcaseVideoSchema } from "../../components/MttShowcaseVideo";

const reviewsDescription =
  "Verify MTT Packaging (Changzhou, Jiangsu, China) through independent third-party profiles: Trustpilot, Clutch, Google Business Profile, CERN Zenodo DOI, and AQL QC.";

export const metadata: Metadata = {
  title: "MTT Packaging Reviews & Third-Party Verification | China OEM",
  description: reviewsDescription,
  alternates: { canonical: "/reviews" },
  openGraph: {
    type: "website",
    title: "MTT Packaging Reviews & Third-Party Verification | China OEM",
    description: reviewsDescription,
    url: "/reviews",
    images: ["/design/rigid-editorial.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "MTT Packaging Reviews & Third-Party Verification | China OEM",
    description: reviewsDescription,
    images: ["/design/rigid-editorial.webp"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/reviews#webpage`,
      url: `${siteUrl}/reviews`,
      name: "MTT Packaging Reviews & Third-Party Verification",
      description: reviewsDescription,
      about: { "@id": organization["@id"] },
    },
    organization,
    mttShowcaseVideoSchema,
    breadcrumb([
      ["Home", "/"],
      ["About", "/about"],
      ["Reviews & Verification", "/reviews"],
    ]),
  ],
};

const verificationChannels = [
  [
    "Trustpilot Independent Reviews",
    "https://www.trustpilot.com/review/mttpackaging.com",
    "Public third-party customer review profile for mttpackaging.com. We never publish anonymous or unverified on-site testimonials.",
  ],
  [
    "Clutch B2B Agency & Supplier Profile",
    "https://clutch.co/profile/mtt-packaging",
    "Independent B2B directory profile listing MTT Packaging's Changzhou, Jiangsu manufacturing focus and core packaging capabilities.",
  ],
  [
    "CERN Zenodo Open Engineering Dataset (DOI 10.5281/zenodo.25275245)",
    "https://zenodo.org/records/25275245",
    "Publicly archived FEFCO 0201 export carton CBM and EU PPWR 2026-2030 empty-space benchmark dataset published by MTT Packaging.",
  ],
  [
    "Official YouTube Factory & Craft Showcase",
    "https://www.youtube.com/watch?v=Lr7bnp42ag8",
    "41-second visual overview of custom rigid gift box structures, surface finishes, and fitted interiors from Changzhou.",
  ],
];

export default function ReviewsPage() {
  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />
      <header className="page-hero">
        <div>
          <p>Zero-Fabrication Proof &amp; Third-Party Verification</p>
          <h1>MTT Packaging Reviews &amp; Supplier Verification</h1>
          <p>
            Before wiring a sample fee or production deposit to any packaging factory in China,
            verify the supplier across independent platforms, reproducible technical data, and
            physical white-dummy samples. Below are MTT Packaging&apos;s verified external profiles
            and pre-shipment inspection protocols.
          </p>
        </div>
        <img
          src="/design/rigid-editorial.webp"
          srcSet="/design/rigid-editorial-480.webp 480w, /design/rigid-editorial-800.webp 800w, /design/rigid-editorial.webp 1440w"
          sizes="(max-width: 850px) 91vw, 46vw"
          alt="Custom rigid gift box developed by MTT Packaging in Changzhou, Jiangsu, China"
          width="900"
          height="900"
        />
      </header>

      <section className="catalogue-shell" aria-labelledby="third-party-profiles-title">
        <div className="purchase-guide">
          <p className="section-kicker">Independent External Profiles</p>
          <h2 id="third-party-profiles-title">Where to Verify MTT Packaging Off-Site</h2>
          <ul>
            {verificationChannels.map(([name, href, desc]) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  <strong>{name} ↗</strong>
                </a>
                : {desc}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="catalogue-shell" aria-labelledby="physical-proof-title">
        <div className="purchase-guide">
          <p className="section-kicker">Pre-Production &amp; Pre-Shipment Proof</p>
          <h2 id="physical-proof-title">How Buyers Verify Quality Before Paying Final Balance</h2>
          <ol>
            <li>
              <strong>Physical White-Dummy Sample First:</strong> Every custom OEM project starts
              with an unprinted structural sample in your target board caliper so you can check
              loaded product fit, corner sharpness, and magnet or drawer action before bulk tooling.
              See our <a href="/samples">sampling process</a>.
            </li>
            <li>
              <strong>ISO 2859-1 AQL Pre-Shipment Inspection:</strong> Mass production lots are
              inspected against Critical 0 / Major AQL 2.5 / Minor AQL 4.0 criteria, and buyers may
              appoint third-party inspection agencies prior to balance release. Read our{" "}
              <a href="/insights/mtt-pre-shipment-aql-qc-inspection-checklist-guide">
                pre-shipment AQL QC checklist
              </a>
              .
            </li>
            <li>
              <strong>Transparent Commercial Terms:</strong> Custom OEM production starts at 1,000
              pieces per design and US$2,000 product value per order (excluding freight, sample
              charges, and third-party fees). Review full{" "}
              <a href="/terms">sales and order terms</a> and our{" "}
              <a href="/author">editorial author profile</a>.
            </li>
          </ol>
        </div>
      </section>

      <MttShowcaseVideo />

      <section className="catalogue-shell" aria-labelledby="reviews-cta-title">
        <div className="purchase-guide">
          <p className="section-kicker">Start With a Structural Review</p>
          <h2 id="reviews-cta-title">Request a 24-Hour Specification &amp; Sample Plan</h2>
          <p>
            Send your product dimensions (L x W x H), filled weight, quantity per design, and
            destination country to our Changzhou team.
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
