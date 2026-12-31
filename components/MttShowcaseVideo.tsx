import { siteUrl } from "../lib/seo";

export const showcaseChapters = [
  { id: "clip-structures", start: 0, end: 7, label: "First impressions", name: "How the box feels in hand" },
  { id: "clip-inserts", start: 7, end: 16, label: "Closures & inserts", name: "Rigid structures, closures and fitted inserts" },
  { id: "clip-sampling", start: 16, end: 25, label: "Sample fit", name: "Checking the actual bottle or jar in a plain sample" },
  { id: "clip-moq", start: 25, end: 41, label: "Order & freight", name: "Order minimums, material records and freight volume" },
];

export const mttShowcaseVideoSchema = {
  "@type": "VideoObject",
  "@id": `${siteUrl}/videos/mtt-rigid-box-showcase#video`,
  url: `${siteUrl}/videos/mtt-rigid-box-showcase`,
  mainEntityOfPage: `${siteUrl}/videos/mtt-rigid-box-showcase`,
  name: "Custom Rigid Boxes and White-Dummy Sampling | MTT Packaging",
  description:
    "Illustrative video by MTT Packaging in Changzhou, China. The overview covers V-grooved rigid boxes, magnetic closures, shoulder-neck sets, custom fitted inserts, physical white-dummy sampling before tooling, MOQ 1,000 pcs per design and US$2,000 minimum order, and material specifications to review for each project.",
  thumbnailUrl: [`${siteUrl}/videos/mtt-rigid-showcase-poster.jpg`],
  uploadDate: "2026-12-12T08:00:00+08:00",
  duration: "PT41S",
  contentUrl: `${siteUrl}/videos/mtt-rigid-showcase.mp4`,
  embedUrl: `${siteUrl}/videos/mtt-rigid-box-showcase`,
  isFamilyFriendly: true,
  width: 1280,
  height: 720,
  publisher: { "@id": `${siteUrl}/#organization` },
  inLanguage: ["en", "zh-Hans"],
  hasPart: showcaseChapters.map(({ name, start, end, id }) => ({
    "@type": "Clip",
    name,
    startOffset: start,
    endOffset: end,
    url: `${siteUrl}/videos/mtt-rigid-box-showcase#${id}`,
  })),
};

export default function MttShowcaseVideo({
  compact = false,
  chapterLinks = false,
}: {
  compact?: boolean;
  chapterLinks?: boolean;
}) {
  return (
    <section
      id="official-showcase"
      aria-labelledby="mtt-showcase-heading"
      style={{
        maxWidth: "1240px",
        margin: compact ? "0 auto 64px" : "0 auto 80px",
        padding: "0 clamp(20px, 4vw, 48px)",
      }}
    >
      <div
        style={{
          background: "#132019",
          color: "#f5f2eb",
          borderRadius: "16px",
          padding: "clamp(24px, 3.6vw, 44px)",
          border: "1px solid rgba(214, 180, 112, 0.28)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
          gap: "clamp(24px, 3.5vw, 44px)",
          alignItems: "center",
        }}
      >
        <div>
          <p
            style={{
              margin: "0 0 10px",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#d6b470",
            }}
          >
            Illustrative video · EN / 中文双语字幕
          </p>
          <h2
            id="mtt-showcase-heading"
            style={{
              margin: "0 0 14px",
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontWeight: 400,
              fontSize: "clamp(26px, 3vw, 38px)",
              lineHeight: 1.15,
              color: "#ffffff",
            }}
          >
            Where should your bottle sit inside the box?
          </h2>
          <p
            style={{
              margin: "0 0 18px",
              fontSize: "15px",
              lineHeight: 1.65,
              color: "#d2dbd5",
            }}
          >
            {chapterLinks ? (
              <>Watch the opening sequence and compare the plain sample with the fitted insert. The video explains the process. Request a separate record for your own sample.</>
            ) : <>Follow the lid and insert as the box opens. For your own project, ask for a physical sample with the filled bottle. Check the grip, cap clearance and lid movement before you approve the design.</>}
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              marginBottom: "22px",
              fontSize: "12px",
              color: "#ead7ad",
            }}
          >
            {chapterLinks ? (
              <nav aria-label="Rigid box video chapters" className="about-chapters">
                {showcaseChapters.map(({ id, label }) => (
                  <a key={id} href={`/videos/mtt-rigid-box-showcase#${id}`}>{label}</a>
                ))}
              </nav>
            ) : [
              "White-Dummy First",
              "MOQ 1,000 pcs / US$2,000",
              "Ask for a material list",
              "Direct Changzhou OEM",
            ].map((pill) => (
              <span
                key={pill}
                style={{
                  padding: "5px 10px",
                  borderRadius: "999px",
                  border: "1px solid rgba(214, 180, 112, 0.4)",
                  background: "rgba(214, 180, 112, 0.08)",
                }}
              >
                {pill}
              </span>
            ))}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", alignItems: "center" }}>
            <a
              className="button"
              href="/request-a-quote?product_family=rigid"
                rel="nofollow"
              style={{ background: "#d6b470", color: "#132019", borderColor: "#d6b470" }}
            >
              Request White-Dummy Quote →
            </a>
            <a
              href="/tools/freight-cbm-calculator"
              style={{
                color: "#ead7ad",
                fontSize: "14px",
                fontWeight: 600,
                textDecoration: "underline",
                textUnderlineOffset: "4px",
              }}
            >
              Estimate Freight CBM
            </a>
            <a
              href="/videos/mtt-rigid-box-showcase"
              style={{
                color: "#d2dbd5",
                fontSize: "13px",
                textDecoration: "underline",
                textUnderlineOffset: "4px",
              }}
            >
              Full video &amp; chapters →
            </a>
          </div>
        </div>

        <div
          style={{
            position: "relative",
            width: "100%",
            aspectRatio: "16 / 9",
            borderRadius: "12px",
            overflow: "hidden",
            background: "#0d1611",
            border: "1px solid rgba(214, 180, 112, 0.35)",
            boxShadow: "0 18px 42px rgba(0, 0, 0, 0.35)",
          }}
        >
          <video
            controls
            playsInline
            preload="none"
            poster="/videos/mtt-rigid-showcase-poster.jpg"
            width={1280}
            height={720}
            aria-label="MTT Packaging illustrative rigid box and sampling video with English and Chinese subtitles"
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
            <a href="/videos/mtt-rigid-showcase.mp4">Download the MTT Packaging overview</a>.
          </video>
        </div>
      </div>
    </section>
  );
}
