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
    seoTitle: 'Custom Cosmetic Packaging & Skincare Boxes | Fitted Sets',
    seoDescription: 'Custom cosmetic packaging boxes, skincare rigid gift sets, and tamper-evident cartons with fitted inserts. Sample first. MOQ 1,000 pcs (US$2,000 min).',
    title: 'Custom cosmetic packaging and skincare packaging boxes with fitted inserts.',
    summary: 'MTT manufactures custom cosmetic packaging boxes, skincare rigid gift sets, and tamper-evident folding cartons engineered around measured container dimensions rather than nominal fill volumes. Pair magnetic rigid boxes, drawer boxes, or retail cartons with high-density EVA, smooth wet-press molded pulp, or 350–400 gsm SBS paperboard cradles verified on a physical white-dummy sample before tooling. Minimum order is 1,000 pieces per design and US$2,000 product value per order (excluding freight, samples, and other fees), with 24-hour brief review.',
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
  {
    structureImages: ["/products/mtt-r0702-0.webp", "/products/mtt-r0701-0.webp", "/products/mtt-r1221-0.webp", "/products/mtt-b0102-0.webp"],
    guides: [["Double-bottle hinged wine box design review", "double-door-wine-gift-box-design-review"], ["Double-door gift box sample approval checklist", "double-door-gift-box-sample-approval-checklist"], ["Greyboard vs. MDF rigid gift box guide", "greyboard-vs-mdf-rigid-gift-box-guide"], ["Greyboard thickness guide (1.5 mm to 3 mm)", "greyboard-thickness-1-5mm-vs-2mm-vs-2-5mm-vs-3mm-rigid-box-guide"], ["FSC-certified custom packaging buyer guide", "fsc-certified-custom-packaging-buyers-guide"], ["Distribution simulation vs. ISTA box screening", "ista-screening-vs-distribution-simulation-gift-box"]],
    slug: 'wine-spirits-packaging', eyebrow: 'Wine & Spirits',
    image: "/products/mtt-r0702-0.webp", imageAlt: "Custom double-bottle hinged wine rigid gift box with fitted bottle cradles",
    seoTitle: 'Custom Wine & Spirits Rigid Gift Boxes | Hinged & Fitted',
    seoDescription: 'Custom double-bottle hinged wine boxes & heavy spirits rigid presentation cases with load-tested inserts. Sample first. MOQ 1,000 pcs (US$2,000 min).',
    title: 'Custom wine and spirits presentation boxes engineered for heavy glass bottles.',
    summary: 'MTT Packaging manufactures custom double-bottle hinged wine boxes, heavy spirits presentation cases, collapsible wine accessory kits and reinforced bottle bags at our Changzhou factory. Every heavy-bottle structure verifies wall caliper, neck retention, finger-lift removal and transit outer clearance on a loaded physical white-dummy sample before mass production. Minimum order is 1,000 pieces per design and US$2,000 product value per order (excluding freight, sampling and third-party fees).',
    products: ['Double-bottle hinged wine boxes', 'Single-bottle spirits rigid boxes', 'Wine accessory gift sets', 'Reinforced bottle carrier bags'],
    structures: [['Double-door hinged wine box', 'Two symmetrical side-hinged doors reveal single or twin 750 ml bottles held in neck-and-base cradles with concealed magnets or clasp hardware.'], ['Lift-off lid spirits box', 'A deep telescoping lid over a reinforced base suited to heavy decanter bottles, foil labels and retail shelf display.'], ['Collapsible magnetic wine kit', 'Folds flat for lower empty export carton CBM when paired with flat-packed dividers for corkscrews, stoppers and tasting tools.'], ['Reinforced bottle paper bag', 'Heavyweight 250 to 300 gsm paper bag with 450 gsm top turnover and base board rated to carry a filled glass bottle safely.']],
    priorities: [['Filled bottle weight & board rigidity', 'Heavy 750 ml or 1,000 ml glass bottles require 2.5 to 3.0 mm high-density greyboard or MDF cores so walls do not bow and bases do not sag when lifted.'], ['Neck retention & cap clearance', 'Measure actual bottle diameter, punt height, shoulder taper and capsule height rather than nominal volume so the bottle cannot rock against the door or lid.'], ['Transit outer & moisture control', 'A luxury wrapped rigid spirits box is a presentation structure; pair it with a tested corrugated outer carton and verify finish scuff resistance under shipping conditions.']],
    brief: ['Exact bottle diameter, height, shoulder taper and filled weight (in mm and g)', 'Single bottle, twin bottle or bottle-plus-glassware layout', 'Preferred opening (double-door hinged, lift-off lid or collapsible magnetic)', 'Insert preference (EVA foam, paperboard cradle or molded fiber)', 'Order quantity (1,000+ pcs/design) and destination country'],
    faq: [
      ['What is the minimum order quantity for custom wine and spirits gift boxes?', 'Custom wine and spirits packaging orders start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, sampling and third-party fees). Physical white-dummy sampling is completed before mass production.'],
      ['Should heavy spirits boxes use thick greyboard or MDF board?', 'Standard 750 ml wine and spirits sets typically use 2.5 to 3.0 mm dense greyboard wrapped in specialty paper. Ultra-heavy glass decanters or hardware-hinged collector cases may require MDF cores, though MDF adds weight, freight cost and regional recyclability trade-offs reviewed during sampling.'],
      ['How do you prevent twin wine bottles from clashing inside a double-door hinged box?', 'Use a rigid center divider combined with dual-point support at both the bottle base and neck collar, leaving finger-lift recesses so each bottle lifts cleanly without striking the adjacent bottle or hinged door.'],
      ['Can a custom wine presentation box ship by parcel courier without an outer carton?', 'No. Wrapped rigid wine boxes require a fitted E-flute or B-flute corrugated outer shipper—and transit drop testing where parcel delivery applies—to protect corners, foil logos and glass contents in distribution.'],
    ],
  },
  {
    structureImages: ["/products/mtt-r0204-0.webp", "/products/mtt-r0214-0.webp", "/products/mtt-c0127-0.webp", "/products/mtt-c0105-0.webp"],
    guides: [["Custom tea tins & outer gift box buying guide", "custom-tea-tins-buying-guide"], ["Two tea tins and scoop gift box insert review", "two-tea-tins-scoop-gift-box-insert"], ["Tea gift box drawer analysis", "tea-gift-box-drawer-analysis"], ["Chocolate gift box secondary packaging guide", "chocolate-gift-box-secondary-packaging"], ["Coffee capsule drawer box fit & sampling", "coffee-capsule-drawer-box-fit-sampling"], ["Drip coffee sachet drawer divider fit", "drip-coffee-sachet-drawer-divider-fit"]],
    slug: 'tea-coffee-chocolate-packaging', eyebrow: 'Tea, Coffee & Chocolate',
    image: "/products/mtt-r0204-0.webp", imageAlt: "Custom double-door rigid tea ceremony gift box with fitted tin cavities",
    seoTitle: 'Custom Tea, Coffee & Chocolate Packaging | Tins & Boxes',
    seoDescription: 'Custom tea gift boxes, coffee tasting drawer sets, chocolate rigid boxes & outer packs for moisture-barrier tins. Sample first. MOQ 1,000 pcs.',
    title: 'Custom tea, coffee and chocolate packaging engineered for barrier tins and gifting.',
    summary: 'MTT Packaging manufactures custom rigid gift boxes, drawer tasting flights, shoulder-neck sets, window folding cartons and coordinated paper bags for tea tins, drip coffee sachets, coffee capsules and wrapped chocolates at our Changzhou factory. Because paperboard is secondary packaging rather than a moisture barrier, we engineer outer boxes around your sealed inner tins, foil pouches or food-contact liners and verify fit on a physical white-dummy sample before production. Minimum order is 1,000 pieces per design and US$2,000 product value per order (excluding freight, sampling and third-party fees).',
    products: ['Tea tin rigid gift sets', 'Coffee capsule & drip-bag drawers', 'Chocolate assortment rigid boxes', 'Window cartons & coordinated bags'],
    structures: [['Double-door & shoulder-neck tin box', 'Houses two to four cylindrical or square tea caddies with a scoop or tasting booklet in a precision die-cut cavity tray.'], ['Multi-drawer tasting flight box', 'Organizes coffee capsules, drip sachets or tea pouches into labeled compartments with controlled drawer slide clearance.'], ['Paperboard sleeve & tray carton', 'An efficient, flat-shipping retail structure for wrapped chocolate bars, coffee pouches and single tea tins.'], ['Window folding carton & pillow pack', 'Displays sealed inner pouches or individually wrapped confections while keeping retail shelf footprint compact.']],
    priorities: [['Primary barrier vs. secondary paperboard', 'Loose-leaf tea, roasted coffee and chocolate require sealed metal tins, laminated foil pouches or certified food-contact liners for moisture, aroma and grease protection; the rigid box provides structure, protection and branding.'], ['Tin seam & lid removal clearance', 'Cylindrical and square metal tins vary slightly at rolled seams; test actual production tins inside the white-dummy insert so tins lift smoothly without scratching painted lacquer.'], ['Small-print legibility & shelf compliance', 'Ingredients, allergen declarations, lot codes and origin typography must remain sharp after lamination or dark wrap printing—verify small-type proofs before press sign-off.']],
    brief: ['Actual dimensions and filled weight of every inner tin, pouch, capsule or chocolate tray', 'Primary food-contact barrier format (metal tin, foil sachet, flow-wrap or tray)', 'Box structure preference (rigid gift box, drawer box, sleeve-and-tray or folding carton)', 'Artwork, finish and nutrition/label print requirements', 'Order quantity (1,000+ pcs/design) and destination country'],
    faq: [
      ['What is the minimum order quantity for custom tea, coffee and chocolate boxes?', 'Custom tea, coffee and chocolate packaging orders start at 1,000 pieces per design and US$2,000 product value per order (excluding freight, sampling and third-party fees), with physical white-dummy sampling before bulk production.'],
      ['Does a rigid paperboard box provide a moisture barrier for loose-leaf tea or coffee?', 'No. Paperboard rigid boxes and folding cartons are secondary outer packaging. Loose-leaf tea, ground coffee and unwrapped chocolates require a sealed primary barrier—such as a food-grade metal tin, high-barrier foil pouch or certified inner liner—placed inside the custom box.'],
      ['Can MTT supply both custom metal tea tins and the matching rigid gift box?', 'Yes. MTT coordinates custom metal tins and their fitted rigid gift boxes, inserts and matching paper bags so cavity clearances, rolled tin seams and outer box finishes are checked together on one physical sample.'],
      ['How do you prevent chocolate or coffee oil marks on interior paperboard inserts?', 'Use sealed primary wrappers or specify food-contact-suitable grease-resistant barriers and lined cavities appropriate to your destination market regulations, confirming material documentation before production.'],
    ],
  },
];

export const getIndustry = (slug: string) => industries.find((item) => item.slug === slug);
