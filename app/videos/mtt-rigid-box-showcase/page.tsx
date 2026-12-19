import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../../components/SiteNav";
import { breadcrumb, organization, siteUrl } from "../../../lib/seo";
import { mttShowcaseVideoSchema } from "../../../components/MttShowcaseVideo";

const pageTitle = "Custom Rigid Box Factory Video Showcase | MTT Packaging";
const pageDescription =
  "Watch MTT Packaging's Changzhou OEM custom rigid box showcase: V-grooved magnetic closures, fitted inserts, and physical white-dummy sampling. MOQ 1,000 pcs.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/videos/mtt-rigid-box-showcase" },
  openGraph: {
    type: "video.other",
    title: pageTitle,
    description: pageDescription,
    url: `${siteUrl}/videos/mtt-rigid-box-showcase`,
    images: [
      {
        url: "/videos/mtt-rigid-showcase-poster.jpg",
        width: 1280,
        height: 720,
        alt: "MTT Packaging Changzhou custom rigid box factory showcase video",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/videos/mtt-rigid-showcase-poster.jpg"],
  },
};

const faqs = [
  [
    "What does the MTT Packaging custom rigid box factory video show?",
    "The showcase walks through V-grooved greyboard rigid box structures, magnetic book-style closures, shoulder-neck gift sets, fitted interior cavities, and physical white-dummy fit verification at MTT Packaging in Changzhou, Jiangsu, China before bulk cutting dies are approved.",
  ],
  [
    "Can we approve a physical white-dummy sample before mass production?",
    "Yes. Every custom rigid box project starts with a physical structural white-dummy or printed sample around your actual bottle, jar, or accessory set before mass production begins.",
  ],
  [
    "What is the minimum order quantity shown in the showcase?",
    "Custom rigid box production at MTT Packaging starts at 1,000 pieces per design and US$2,000 product value per order (excluding freight, sample charges, and third-party fees).",
  ],
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/videos/mtt-rigid-box-showcase#webpage`,
      url: `${siteUrl}/videos/mtt-rigid-box-showcase`,
      name: pageTitle,
      description: pageDescription,
      inLanguage: "en",
      mainEntity: { "@id": mttShowcaseVideoSchema["@id"] },
      about: { "@id": organization["@id"] },
    },
    mttShowcaseVideoSchema,
    {
      "@type": "Article",
      "@id": `${siteUrl}/videos/mtt-rigid-box-showcase#article`,
      headline:
        "Custom Rigid Box Factory Video Showcase: V-Grooved Structures & White-Dummy Sampling",
      description: pageDescription,
      image: [`${siteUrl}/videos/mtt-rigid-showcase-poster.jpg`],
      datePublished: "2026-12-12T08:00:00+08:00",
      dateModified: "2026-12-19T08:00:00+08:00",
      author: {
        "@type": "Person",
        name: "Hugo He",
        url: `${siteUrl}/author`,
      },
      publisher: { "@id": organization["@id"] },
      mainEntityOfPage: `${siteUrl}/videos/mtt-rigid-box-showcase`,
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
    organization,
    breadcrumb([
      ["Home", "/"],
      ["Custom Rigid Boxes", "/packaging/custom-rigid-boxes"],
      ["Factory Video Showcase", "/videos/mtt-rigid-box-showcase"],
    ]),
  ],
};

export default function MttRigidBoxShowcaseWatchPage() {
  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteNav />

      <section
        style={{
          maxWidth: "1120px",
          margin: "0 auto",
          padding: "clamp(32px, 5vw, 64px) clamp(20px, 4vw, 48px)",
        }}
      >
        <p className="section-kicker">Official Watch Page · Changzhou OEM Showcase</p>
        <h1
          style={{
            fontFamily: "Georgia, serif",
            fontWeight: 400,
            fontSize: "clamp(32px, 4.2vw, 54px)",
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            margin: "10px 0 18px",
          }}
        >
          Custom Rigid Box Factory Video Showcase: V-Grooved Structures &amp; White-Dummy Sampling
        </h1>
        <p
          style={{
            maxWidth: "780px",
            fontSize: "17px",
            lineHeight: 1.65,
            color: "#445249",
            margin: "0 0 12px",
          }}
        >
          Custom rigid box manufacturing at MTT Packaging in Changzhou, Jiangsu, China combines 1.5 to 3 mm V-grooved greyboard shells, fitted inserts, and physical white-dummy verification before cutting bulk production dies, starting at 1,000 pieces per design and US$2,000 product value per order.
        </p>
        <p
          className="article-byline"
          style={{
            fontSize: "13.5px",
            color: "#536158",
            margin: "0 0 24px",
          }}
        >
          By <a href="/author" style={{ color: "#253c2e", textDecoration: "underline" }}>Hugo He</a> · Updated 2026-12-19
        </p>

        <div
          style={{
            position: "relative",
            width: "100%",
            aspectRatio: "16 / 9",
            borderRadius: "14px",
            overflow: "hidden",
            background: "#0d1611",
            border: "1px solid rgba(37, 60, 46, 0.2)",
            boxShadow: "0 18px 44px rgba(16, 32, 22, 0.18)",
          }}
        >
          <video
            controls
            playsInline
            preload="metadata"
            poster="/videos/mtt-rigid-showcase-poster.jpg"
            width={1280}
            height={720}
            aria-label="MTT Packaging official custom rigid box factory showcase with English and Chinese subtitles"
            style={{
              display: "block",
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          >
            <source src="/videos/mtt-rigid-showcase.mp4" type="video/mp4" />
            Your browser does not support HTML5 video.{" "}
            <a href="/videos/mtt-rigid-showcase.mp4">
              Download the MTT Packaging custom rigid box showcase MP4
            </a>
            .
          </video>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "14px",
            alignItems: "center",
            marginTop: "24px",
          }}
        >
          <a className="button" href="/request-a-quote?product_family=rigid">
            Request White-Dummy Quote →
          </a>
          <a
            href="/packaging/custom-rigid-boxes"
            style={{
              fontWeight: 600,
              color: "#253c2e",
              textDecoration: "underline",
              textUnderlineOffset: "4px",
            }}
          >
            Explore Custom Rigid Box Structures
          </a>
          <a
            href="/tools/freight-cbm-calculator"
            style={{
              fontWeight: 600,
              color: "#253c2e",
              textDecoration: "underline",
              textUnderlineOffset: "4px",
            }}
          >
            Estimate Export Freight CBM
          </a>
        </div>
      </section>

      <section
        className="purchase-guide"
        style={{
          maxWidth: "1120px",
          margin: "0 auto 48px",
        }}
        aria-labelledby="video-key-moments"
      >
        <p className="section-kicker">Key Moments &amp; Engineering Summary</p>
        <h2 id="video-key-moments">
          What stages of custom rigid box engineering are covered in this video?
        </h2>
        <p>
          Each segment below maps to a verification checkpoint used during structural sampling,{" "}
          <a
            href="https://www.iso.org/standard/53060.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            ISO 534
          </a>{" "}
          board caliper checks, and pre-shipment quality control under{" "}
          <a
            href="https://www.iso.org/standard/1141.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            ISO 2859-1
          </a>{" "}
          and{" "}
          <a
            href="https://eur-lex.europa.eu/eli/reg/2025/40/oj"
            target="_blank"
            rel="noopener noreferrer"
          >
            Regulation (EU) 2025/40 (EU PPWR)
          </a>{" "}
          component BOM documentation.
        </p>
        <figure
          style={{
            margin: "20px 0 24px",
            padding: "16px",
            background: "#fffdf8",
            border: "1px solid #d4d0c5",
            borderRadius: "10px",
          }}
        >
          <img
            src="/design/rigid-editorial-800.webp"
            srcSet="/design/rigid-editorial-480.webp 480w, /design/rigid-editorial-800.webp 800w"
            sizes="(max-width: 800px) calc(100vw - 64px), 760px"
            alt="Custom forest green rigid gift box with V-grooved corners and separate lift-off lid"
            width={800}
            height={600}
            loading="lazy"
            decoding="async"
            style={{
              display: "block",
              width: "100%",
              maxWidth: "720px",
              height: "auto",
              margin: "0 auto",
              borderRadius: "6px",
            }}
          />
          <figcaption
            style={{
              marginTop: "10px",
              fontSize: "13px",
              color: "#536158",
              textAlign: "center",
            }}
          >
            Figure 1: Precision V-grooved greyboard rigid box shell verified on a physical white-dummy sample before mass-production tooling.
          </figcaption>
        </figure>
        <div
          style={{ overflowX: "auto" }}
          role="region"
          aria-label="Video showcase chapters and engineering checkpoints"
          tabIndex={0}
        >
          <table>
            <caption>
              Video chapter breakdown for custom rigid box sampling and OEM production
            </caption>
            <thead>
              <tr>
                <th scope="col">Segment</th>
                <th scope="col">Focus area</th>
                <th scope="col">What buyers verify</th>
                <th scope="col">Related specification guide</th>
              </tr>
            </thead>
            <tbody>
              <tr id="clip-structures">
                <th scope="row">Part 1 · Rigid structures</th>
                <td>V-grooved greyboard &amp; magnetic closures</td>
                <td>90-degree corner crispness, flap alignment, and magnet pull force</td>
                <td>
                  <a href="/packaging/magnetic-book-boxes">Magnetic book boxes</a>
                </td>
              </tr>
              <tr id="clip-sampling">
                <th scope="row">Part 2 · White-dummy check</th>
                <td>Unprinted structural prototype</td>
                <td>Physical bottle or jar clearance before cutting mass-production dies</td>
                <td>
                  <a href="/samples">White-dummy sampling service</a>
                </td>
              </tr>
              <tr id="clip-inserts">
                <th scope="row">Part 3 · Fitted inserts</th>
                <td>Paperboard, molded pulp &amp; EVA cavities</td>
                <td>Drop retention, finger-lift access, and foam-free recyclability options</td>
                <td>
                  <a href="/packaging/custom-inserts">Custom box inserts</a>
                </td>
              </tr>
              <tr id="clip-moq">
                <th scope="row">Part 4 · Export &amp; QC</th>
                <td>Changzhou OEM production &amp; packing</td>
                <td>MOQ 1,000 pcs/design, US$2,000 min order, and master-carton CBM</td>
                <td>
                  <a href="/quality-control">Pre-shipment quality control</a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section
        className="buyer-faq"
        style={{ maxWidth: "1120px", margin: "0 auto" }}
      >
        <div>
          <p className="section-kicker">Video FAQ</p>
          <h2 style={{ font: "400 clamp(30px, 3.6vw, 46px)/1.1 Georgia, serif", margin: 0 }}>
            Questions about our rigid box showcase?
          </h2>
        </div>
        <div>
          {faqs.map(([q, a], i) => (
            <details
              key={q}
              open={i === 0}
              style={{
                borderTop: "1px solid rgba(23,32,25,.17)",
                padding: "20px 0",
              }}
            >
              <summary
                style={{
                  cursor: "pointer",
                  listStyle: "none",
                  font: "600 18px/1.35 Arial,Helvetica,sans-serif",
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "12px",
                }}
              >
                {q}
                <span aria-hidden="true">+</span>
              </summary>
              <p
                style={{
                  maxWidth: "650px",
                  lineHeight: 1.7,
                  color: "#536158",
                  fontSize: "15px",
                  marginTop: "12px",
                }}
              >
                {a}
              </p>
            </details>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
