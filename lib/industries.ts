export type Industry = {
  slug: string;
  eyebrow: string;
  title: string;
  summary: string;
  seoTitle?: string;
  seoDescription?: string;
  image: string;
  imageAlt: string;
  products: string[];
  guides: Array<[string, string]>;
  structures: Array<[string, string]>;
  structureImages?: string[];
  priorities: Array<[string, string]>;
  brief: string[];
  faq: Array<[string, string]>;
};

export const industries: Industry[] = [
  {
    structureImages: ["/design/industry-structures/perfume-shoulder.webp", "/design/rigid-structures/magnetic.webp", "/products/mtt-r0101-0.webp", "/products/mtt-r0102-0.webp"],
    guides: [["Perfume discovery set spacing and presentation", "perfume-discovery-set-packaging"], ["Plan book-style magnetic box construction", "book-style-magnetic-box-design"], ["Coordinate perfume boxes and paper bags", "perfume-box-and-bag-packaging"], ["Reed diffuser and room spray inserts", "reed-diffuser-room-spray-gift-box-insert"], ["Approve foil across boxes and bags", "match-gold-foil-perfume-box-paper-bag"]],
    slug: 'perfume-fragrance-packaging', eyebrow: 'Perfume & fragrance',
    image: "/design/fragrance-premium.webp", imageAlt: "Concept: ivory fragrance box with deep blue insert for a bottle and three travel sprays",
    seoTitle: 'Custom Perfume & Fragrance Boxes OEM | MOQ 1,000 | MTT',
    seoDescription: 'OEM custom perfume & fragrance rigid boxes with fitted glass-bottle inserts & discovery sets. Physical white-dummy first, MOQ 1,000 pcs (US$2,000/order).',
    title: 'Custom perfume packaging and fragrance packaging boxes with fitted inserts.',
    summary: 'Custom perfume packaging boxes, fitted bottle inserts, discovery sets and coordinated paper bags. Physical sample before production. MOQ 1,000 pieces per design (US$2,000 minimum order value).',
    products: ['Eau de parfum bottles', 'Travel sprays', 'Discovery sets', 'Fragrance gift sets'],
    structures: [['Shoulder-neck rigid box', 'A controlled lift-off reveal with a visible neck that can introduce a second brand color.'], ['Book-style magnetic box', 'A presentation-led opening suited to gift sets, launches and multi-piece arrangements.'], ['Lift-off lid box', 'A refined, versatile structure for single bottles and coordinated collections.'], ['Drawer box', 'A sleeve-and-tray format that creates a deliberate reveal and works well with ribbon pulls.']],
    priorities: [['Bottle security', 'The insert should control movement without marking the bottle, cap or decoration.'], ['Opening feel', 'Lid friction, magnet strength and drawer tolerance influence perceived quality.'], ['Finish durability', 'Soft-touch, foil and dark colors need scuff risk considered before production.']],
    brief: ['Bottle dimensions and weight', 'Cap width and fragile details', 'Single bottle or set layout', 'Retail, gifting or PR use', 'Quantity and delivery country'],
    faq: [
      ['Which insert works best for heavy glass perfume bottles?', 'The right choice depends on filled bottle weight, cap clearance, surface finish and recyclability target. Compare folded paperboard, wet-press molded pulp and EVA foam on a physical sample with the filled bottle before approving bulk tooling.'],
      ['Can you produce custom fragrance packaging boxes for perfume discovery sets?', 'Yes. Share the vial diameter, height, count and reading sequence so cavity spacing, finger-lift access, scent card pockets and lid clearance can be engineered on a sample.'],
      ['What is the minimum order quantity for custom perfume packaging?', 'Custom perfume packaging orders start at 1,000 pieces per design and US$2,000 in product value per order, excluding freight, sample charges and other fees. MTT responds to project briefs within 24 hours.'],
      ['How do you match color and foil across a perfume box and paper bag?', 'Because textured rigid-box wrap papers and smooth bag stocks absorb ink and foil differently, review both finished components side by side under consistent lighting during the physical sample stage before mass production.'],
    ],
  },
  {
    structureImages: ["/products/mtt-r0103-0.webp", "/products/mtt-c0104-0.webp", "/products/mtt-r0112-0.webp", "/products/mtt-r0106-0.webp"],
    guides: [["Plan one box for multiple cosmetic SKUs", "shared-box-multiple-cosmetic-skus"], ["Dropper serum shoulder-neck box fit", "dropper-serum-shoulder-neck-box-fit"], ["Wet-press vs. dry-press molded pulp inserts", "wet-press-vs-dry-press-molded-pulp-inserts-guide"], ["Tamper-evident cosmetic folding cartons", "tamper-evident-folding-carton-seal-tear-strip-guide"], ["Packaging color tolerance & ΔE2000 proofs", "packaging-color-tolerance-delta-e-pantone-proof-guide"], ["Check skincare pump bottle clearance", "cosmetic-pump-bottle-gift-box-clearance"]],
    slug: 'cosmetics-skincare-packaging', eyebrow: 'Cosmetics & skincare',
    image: "/design/cosmetics-editorial.webp", imageAlt: "Concept: dusty rose skincare presentation box with ivory insert and matching cartons",
    seoTitle: 'Custom Skincare & Cosmetic Boxes OEM | MOQ 1,000 | MTT',
    seoDescription: 'OEM custom cosmetic & skincare packaging boxes with fitted inserts. Physical white-dummy sample first, 1,000 pcs MOQ (US$2,000/order), 24h factory quote.',
    title: 'Custom cosmetic packaging and skincare packaging boxes with fitted inserts.',
    summary: 'OEM custom cosmetic packaging boxes, skincare rigid gift sets, tamper-evident folding cartons and fitted inserts engineered around measured containers at our Changzhou factory. Physical white-dummy sample first. MOQ 1,000 pieces per design and US$2,000 product value per order (excluding freight, samples and fees).',
    products: ['Serums and droppers', 'Cream jars', 'Biotech skincare kits', 'Makeup & PR sets'],
    structures: [['Magnetic rigid box', 'A strong option for launch kits, influencer mailers and multi-SKU presentations.'], ['Premium folding carton', 'Efficient for individual retail units while supporting foil, embossing and tactile finishes.'], ['Drawer box', 'Creates a controlled reveal for sets, palettes and accessories.'], ['Multi-level presentation kit', 'Separates products, samples and printed information into an intentional sequence.']],
    priorities: [['Mixed product heights', 'Insert levels and lid clearance should be planned from actual containers, not nominal fill volume.'], ['Surface protection', 'Glass, metallic caps and printed components need separation to reduce rubbing in transit.'], ['Range consistency', 'A shared outer format with adapted inserts can help unify several SKUs.']],
    brief: ['Container dimensions and weights', 'Number of SKUs per pack', 'Retail carton or gift-set purpose', 'Artwork and finish references', 'Quantity by SKU'],
    faq: [
      ['What is the minimum order quantity for custom cosmetic packaging and skincare boxes?', 'Custom cosmetic packaging orders start at 1,000 pieces per design and US$2,000 in product value per order, excluding freight, sample charges and other fees. Share measured container dimensions for a quote review within 24 hours.'],
      ['How do you customize a skincare packaging box with a brand logo?', 'Brand marks are applied via metallic hot foil stamping, blind debossing, raised embossing or spot UV over anti-scuff matte BOPP or uncoated specialty paper, verified on a physical sample before production.'],
      ['What insert works best for glass dropper serums and cream jars?', 'High-density EVA foam, smooth wet-press molded pulp or folded 350 to 400 gsm SBS paperboard cradles suspend dropper pipettes and separate glass jars to reduce label scuffing during transit.'],
      ['Should I choose a rigid box or folding carton for skincare SKUs?', 'Rigid boxes suit multi-piece gift sets, biotech kits and PR launches where unboxing weight matters. Folding cartons ship flat and suit single retail bottles, jars and refills. Order volume and shipping route determine the better option.'],
    ],
  },
  {
    structureImages: ["/products/mtt-r0413-0.webp", "/products/mtt-r0402-0.webp", "/products/mtt-r0401-0.webp", "/design/industry-structures/jewelry-sleeve.webp"],
    guides: [["Slim letterbox & postal-weight jewellery boxes", "slim-letterbox-postal-weight-jewellery-box-guide"], ["Align logo proofs across box and earring card", "jewelry-box-and-earring-card-logo-alignment"], ["Blind debossed logo tolerances on rigid wraps", "blind-debossed-logo-packaging-boxes"], ["Anti-tarnish jewelry inserts & sulfur-free glue", "anti-tarnish-jewelry-packaging-velvet-suede-glue-guide"], ["Prevent necklace chain tangling", "necklace-packaging-chain-management"], ["Earring card post clearance in gift boxes", "earring-card-post-clearance-gift-box"]],
    slug: 'jewelry-watch-packaging', eyebrow: 'Jewelry & Watches',
    image: "/design/jewelry-editorial.webp", imageAlt: "Concept: burgundy ring and necklace boxes with ivory linings and a matching bag",
    seoTitle: 'Custom Jewelry & Watch Boxes OEM | MOQ 1,000 | MTT',
    seoDescription: 'OEM custom jewelry & watch rigid boxes, slim postal drawers, and anti-tarnish inserts. Physical white-dummy sample first, MOQ 1,000 pcs (US$2,000/order).',
    title: 'Custom jewelry packaging and watch presentation boxes with fitted inserts.',
    summary: 'Compact rigid jewelry boxes, slim postal drawer cases, and soft-touch inserts engineered at our Changzhou factory to hold rings, earrings, necklaces, and watches securely. Physical sample first. MOQ 1,000 pieces per design and US$2,000 product value per order (excluding freight, samples, and fees).',
    products: ['Rings and earrings', 'Necklaces and bracelets', 'Watches', 'Luxury accessories'],
    structures: [['Hinged rigid box', 'A classic presentation format for rings, earrings and small valuables.'], ['Drawer box', 'A clean sliding reveal for jewelry collections and low-profile postal mailers.'], ['Lift-off lid box', 'A versatile two-piece structure for necklaces, bracelets and coordinated ranges.'], ['Presentation case with sleeve', 'Adds protection and a second reveal layer for watches or collectible pieces.']],
    priorities: [['Fine tolerances', 'Small gaps, exposed board edges and insert fit are especially visible at jewelry-box scale.'], ['Product contact', 'Velvet, microfiber, paper or foam surfaces should suit the metal finish and retention method.'], ['Range architecture', 'Consistent proportions and colors can connect ring, earring, necklace and watch packaging.']],
    brief: ['Product type and dimensions', 'Display angle and retention method', 'Insert surface preference', 'Outer sleeve or bag requirement', 'Quantity per box size'],
    faq: [
      ['What is the minimum order quantity for custom jewelry and watch packaging boxes?', 'Custom jewelry and watch packaging orders start at 1,000 pieces per design and US$2,000 in product value per order, excluding freight, sample charges, and other fees. Every order begins with a physical sample before mass production.'],
      ['Can custom jewelry boxes be engineered to fit flat-rate postal letterbox slots?', 'Yes. Pairing shallow rigid drawer or sleeve-and-tray geometry with thinner greyboard and low-profile inserts helps D2C jewelry parcels stay within postal height gauges, confirmed on a loaded white-dummy sample.'],
      ['Does velvet or suede lining automatically prevent silver jewelry from tarnishing?', 'Fabric texture alone does not guarantee anti-tarnish protection. Discuss low-sulfur paperboards, neutral adhesives, and sealed pouch barriers during physical sampling and verify material compatibility with your jewelry supplier.'],
      ['How do you match foil or blind-debossed logos across a textured jewelry box and smooth earring card?', 'Because textured rigid-box wrap paper and smooth display card stock absorb ink and stamping pressure differently, approve paired physical proofs side by side under consistent lighting before production.'],
    ],
  },
  {
    structureImages: ["/products/mtt-r0603-0.webp", "/products/mtt-r0602-0.webp", "/products/mtt-r0601-0.webp", "/design/rigid-structures/fold-flat.webp"],
    guides: [["Custom gift box freight CBM & EU PPWR benchmark", "custom-gift-box-freight-cbm-eu-ppwr-benchmark-data"], ["Custom influencer PR gift box design", "influencer-pr-gift-box-structure-mailing-guide"], ["12 vs. 24 drawer advent calendar grid guide", "custom-advent-calendar-packaging-drawer-grid-guide"], ["PR kit packing checklist", "pr-kit-packaging-packout-checklist"], ["Christmas drawer gift box pack-out checks", "christmas-drawer-gift-box-packout-review"], ["Greyboard vs. MDF rigid gift box guide", "greyboard-vs-mdf-rigid-gift-box-guide"]],
    slug: 'gift-set-pr-kit-packaging', eyebrow: 'Gift sets & PR kits',
    image: "/design/giftset-editorial.webp", imageAlt: "Concept: terracotta gift box with fitted notebook and pen insert and a matching ivory bag",
    seoTitle: 'Custom Gift Set & Influencer PR Boxes OEM | MTT',
    seoDescription: 'OEM custom gift set & influencer PR rigid boxes, fold-flat magnetic kits, and fitted multi-item inserts. Physical sample first, MOQ 1,000 pcs (US$2,000/order).',
    title: 'Custom gift set packaging and influencer PR kit boxes with fitted inserts.',
    summary: 'Custom rigid gift boxes, fold-flat magnetic launch kits, and multi-item inserts engineered around unboxing sequence, transit protection, and export freight CBM at our Changzhou factory. Physical sample first. MOQ 1,000 pieces per design (US$2,000 minimum product value per order).',
    products: ['Corporate gift sets', 'Influencer PR kits', 'Product launches', 'Seasonal collections'],
    structures: [['Book-style magnetic box', 'Provides a broad presentation area and a clear opening sequence for launch kits.'], ['Drawer presentation box', 'Useful when products should appear gradually or in separate layers.'], ['Two-piece rigid box', 'A clean, flexible format for corporate gifting and seasonal sets.'], ['Fold-flat rigid box', 'Reduces empty export carton CBM substantially when paired with flat-packed paperboard inserts.']],
    priorities: [['Unboxing sequence', 'Product position, printed messages and accessory layers should be mapped before the insert is engineered.'], ['Transit performance', 'Presentation packaging sent by courier needs a matched corrugated outer shipper and drop-test plan.'], ['Assembly reality', 'Kitting order, ribbon placement and pack-out time affect practical fulfillment cost.']],
    brief: ['All item dimensions and weights', 'Desired opening sequence', 'Shipping method and destination', 'Assembly or fulfillment plan', 'Launch date and quantity'],
    faq: [
      ['What is the minimum order quantity for custom gift set and PR kit boxes?', 'Custom gift set and influencer PR boxes start at 1,000 pieces per design and US$2,000 in product value per order, excluding freight, sample charges, and other fees, with physical white-dummy and printed sample sign-off before mass production.'],
      ['Can a decorative PR kit rigid box be mailed directly without an outer shipping carton?', 'A wrapped rigid presentation box is a retail display structure rather than a courier shipper. Pair direct-mail PR kits with a fitted E-flute or B-flute corrugated outer mailer so corners and foil finishes arrive clean.'],
      ['When does a fold-flat collapsible rigid gift box save international shipping costs?', 'Collapsible rigid shells cut empty export carton volume dramatically compared with pre-assembled set-up boxes, provided interior inserts also ship flat rather than using bulky non-collapsible foam or deep molded pulp trays.'],
      ['How do you engineer one insert to hold items of different heights and weights?', 'Send every physical product item or exact 3D measurements and filled weights so stepped cavity depths, finger-lift recesses, and lid clearance can be tested together on a loaded white-dummy sample.'],
    ],
  },
];

export const getIndustry = (slug: string) => industries.find((item) => item.slug === slug);
