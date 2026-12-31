import type { Metadata } from "next";
import { SiteFooter, SiteNav } from "../../../components/SiteNav";
import { breadcrumb, organization, siteUrl } from "../../../lib/seo";
import ShowcaseChapters from "../../../components/ShowcaseChapters";
import { mttShowcaseVideoSchema, showcaseChapters } from "../../../components/MttShowcaseVideo";

const pageTitle = "Custom Rigid Box Video | Structure & Sample Fit | MTT Packaging";
const pageDescription =
  "Watch a 41-second illustrated guide to rigid box closures, fitted inserts and white-dummy checks. See what to confirm before you approve a packaging sample.";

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
        width: 960,
        height: 540,
        alt: "MTT Packaging rigid box and sample fit video",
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
    "What does this rigid box video show?",
    "This illustrated overview explains V-grooved board, magnetic closures, shoulder-neck sets, fitted inserts and a plain sample check. The visuals illustrate design choices. Ask for a dated photo or video of your own sample loaded with your product before approval.",
  ],
  [
    "Can we approve a physical white-dummy sample before mass production?",
    "Yes. Request a plain structural sample for your actual bottle, jar or accessory set. Agree on the dimensions, removal test and lid clearance in writing. If you need to assess print or foil, ask for a separate finish proof.",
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
        "A 41-second guide to rigid box structure and sample fit",
      description: pageDescription,
      image: [`${siteUrl}/videos/mtt-rigid-showcase-poster.jpg`],
      datePublished: "2026-12-12T08:00:00+08:00",
      dateModified: "2026-12-30T13:00:00+08:00",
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
      ["Rigid box video", "/videos/mtt-rigid-box-showcase"],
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
        <p className="section-kicker">Illustrated guide · Changzhou, China</p>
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
          A 41-second guide to rigid box structure and sample fit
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
          Illustrative video from MTT Packaging in Changzhou, Jiangsu, China. The sequence explains structure and sample checks. Request a dated record of your own sample for approval. MTT Packaging requires 1,000 pieces per design and US$2,000 in product value per order, excluding freight, sample charges and other fees.
        </p>
        <p
          className="article-byline"
          style={{
            fontSize: "13.5px",
            color: "#536158",
            margin: "0 0 24px",
          }}
        >
          By <a href="/author" style={{ color: "#253c2e", textDecoration: "underline" }}>Hugo He</a> · Updated 2026-12-30
        </p>

        <p id="sample-records" style={{ maxWidth: "72ch", fontSize: "1rem", lineHeight: 1.55, margin: "0 0 18px", color: "#31483c" }}>
          <strong>Before tooling</strong> · Confirm your sampling plan in writing.
          For EU orders, ask which material records cover your specific box.
          This video does not establish compliance.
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
            id="rigid-showcase"
            aria-describedby="sample-records"
            controls
            playsInline
            preload="metadata"
            poster="/videos/mtt-rigid-showcase-poster.jpg"
            width={1280}
            height={720}
            aria-label="MTT Packaging illustrated rigid box showcase with English and Chinese on-screen text"
            style={{
              display: "block",
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          >
            <source src="/videos/mtt-rigid-showcase.mp4" type="video/mp4" />
            <track kind="captions" src="/videos/mtt-rigid-showcase.en.vtt" srcLang="en" label="English" />
            Your browser does not support HTML5 video.{" "}
            <a href="/videos/mtt-rigid-showcase.mp4">
              Download the MTT Packaging custom rigid box showcase MP4
            </a>
            .
          </video>
        </div>
        <ShowcaseChapters chapters={showcaseChapters} />
        <details className="showcase-copy">
          <summary>Read the English narration</summary>
          <p>Before a customer ever smells your fragrance or tests your formula, their hands already judge the box.</p>
          <p>At MTT Packaging in Changzhou, we engineer V-grooved rigid boxes, magnetic closures, shoulder-neck sets, and custom inserts from the ground up.</p>
          <p>Every order starts with a real, physical white dummy sample tested around your exact bottle or jar before tooling ever begins.</p>
          <p>Bulk OEM orders start at 1,000 pieces per design and 2,000 US dollars per order, backed by EU PPWR material specs.</p>
          <p>Try our free freight CBM calculator or request your white dummy today at mttpackaging.com.</p>
        </details>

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
          The table separates the narration from checks you can request. For a project review, agree how to document board thickness with{" "}
          <a
            href="https://www.iso.org/standard/53060.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            ISO 534
          </a>, discuss sampling with{" "}
          <a
            href="https://www.iso.org/standard/2859-1"
            target="_blank"
            rel="noopener noreferrer"
          >
            ISO 2859-1
          </a>{" "}
          and identify which component records you need to review for{" "}
          <a
            href="https://eur-lex.europa.eu/eli/reg/2025/40/oj"
            target="_blank"
            rel="noopener noreferrer"
          >
            Regulation (EU) 2025/40 (EU PPWR)
          </a>.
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
            alt="Design concept for a forest green gift box with a separate lift-off lid"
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
            Design concept for a lift-off lid. On your physical sample, check that the lid clears the bottle and lifts without pulling up the base.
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
                <th scope="col">Checks to request</th>
                <th scope="col">Related specification guide</th>
              </tr>
            </thead>
            <tbody>
              <tr id="clip-structures">
                <th scope="row">0:00–0:07 · First impressions</th>
                <td>How the box feels before the buyer sees the product</td>
                <td>Where do the fingers grip the lid? Can you open the box without squeezing the walls?</td>
                <td><a href="/packaging/magnetic-book-boxes">Magnetic book boxes</a></td>
              </tr>
              <tr id="clip-inserts">
                <th scope="row">0:07–0:16 · Closures and inserts</th>
                <td>V-grooves, magnets, shoulder-neck sets and fitted inserts</td>
                <td>Check corner alignment, closure resistance and space to lift the product out.</td>
                <td><a href="/packaging/custom-inserts">Custom box inserts</a></td>
              </tr>
              <tr id="clip-sampling">
                <th scope="row">0:16–0:25 · Physical sample</th>
                <td>The plain structural prototype</td>
                <td>Load the capped bottle or jar, close the lid and check for contact. Record any movement.</td>
                <td><a href="/samples">White-dummy sampling service</a></td>
              </tr>
              <tr id="clip-moq">
                <th scope="row">0:25–0:41 · Ordering</th>
                <td>Order minimums, material records and the freight calculator</td>
                <td>Confirm units per design, product value, packing count and master carton dimensions.</td>
                <td><a href="/quality-control">Pre-shipment quality control</a></td>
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
