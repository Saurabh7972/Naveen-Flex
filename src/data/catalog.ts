export interface ServiceItem {
  id: string;
  title: string;
  category: "Flex & Vinyl" | "LED & Signage" | "Commercial Print";
  description: string;
  turnaround: string;
  materialNote: string;
  iconName:
    | "printer"
    | "pen-nib"
    | "layers"
    | "newspaper"
    | "sparkle"
    | "sun";
  featured?: boolean;
}

export interface ProductItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  specs: string[];
  image: string;
  category: string;
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Signage & LED" | "Print Studio" | "Branding & Gifts";
  image: string;
  caption: string;
}

export interface PostUpdate {
  id: string;
  tag: string;
  date: string;
  title: string;
  excerpt: string;
  fullText: string;
  highlights: string[];
  image: string;
}

export const HERO_CAPABILITIES: string[] = [
  "Digital Flex & Star Flex Banners",
  "Bank & Corporate Backlit LED Boards",
  "3D Acrylic Channel Letters",
  "Vinyl & One-Way Vision Graphics",
  "SS Steel & Brass Reception Boards",
  "UV Flatbed Direct Sheet Printing",
  "Offset Flyers, Brochures & Books",
  "Frosted Glass Film & Cabin Branding",
  "Roll-Up Standees & Event Backdrops",
  "ACP Shop Elevation & Fascia Cladding",
  "Visiting Cards, Bill Books & Letterheads",
  "Custom Mementos, Shields & Trophies",
  "Graphic Design & CMYK Pre-Press",
  "Hoarding Fabrication & Site Fitting",
];

export const SERVICES: ServiceItem[] = [
  {
    id: "digital-printing",
    title: "Digital Printing",
    category: "Commercial Print",
    description:
      "Crisp short-run digital prints for posters, flyers, retail promotions, and instant presentation collateral.",
    turnaround: "Same Day - 24 hrs",
    materialNote: "Gloss, Matte, Art Card & Synthetic",
    iconName: "printer",
    featured: true,
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    category: "Commercial Print",
    description:
      "Clean print-ready layouts for hoardings, bank signage, brochures, packaging, and festival campaigns.",
    turnaround: "2 - 6 hrs Proofing",
    materialNote: "Print-Ready CMYK & Vector Artwork",
    iconName: "pen-nib",
    featured: true,
  },
  {
    id: "all-type-flex-printing",
    title: "All Type Flex Printing",
    category: "Flex & Vinyl",
    description:
      "Normal flex, Star Flex, Blackback, and backlit media built for outdoor hoardings, shop banners, and events.",
    turnaround: "Same Day Dispatch",
    materialNote: "260 GSM to 440 GSM Heavy Duty",
    iconName: "layers",
    featured: true,
  },
  {
    id: "offset-printing",
    title: "Offset Printing",
    category: "Commercial Print",
    description:
      "High-volume commercial printing for pamphlets, catalogs, bill books, letterheads, and multi-color stationery.",
    turnaround: "2 - 4 Days",
    materialNote: "70 GSM Maplitho to 350 GSM Art Card",
    iconName: "newspaper",
    featured: true,
  },
  {
    id: "acrylic-boards",
    title: "Acrylic & Bank LED Boards",
    category: "LED & Signage",
    description:
      "Laser-cut 3D acrylic letters, backlit bank signage, and ACP fascia boards engineered for high night visibility.",
    turnaround: "2 - 3 Days",
    materialNote: "Cast Acrylic 3mm-10mm + IP65 LEDs",
    iconName: "sparkle",
    featured: true,
  },
  {
    id: "uv-printing",
    title: "UV Printing",
    category: "Flex & Vinyl",
    description:
      "Weatherproof direct UV flatbed printing on sunboard, ACP, glass, wood, metal, and rigid acrylic sheets.",
    turnaround: "24 - 48 hrs",
    materialNote: "Scratch-Resistant Cured UV Ink",
    iconName: "sun",
    featured: true,
  },
  {
    id: "steel-reception-boards",
    title: "Steel Reception & Name Boards",
    category: "LED & Signage",
    description:
      "Brushed stainless steel and brass corporate directory boards, clinic plaques, and building signage.",
    turnaround: "2 - 4 Days",
    materialNote: "SS 304 Grade & Brass Standoffs",
    iconName: "sparkle",
    featured: false,
  },
  {
    id: "eco-solvent-vinyl",
    title: "Eco-Solvent Vinyl & Frosting",
    category: "Flex & Vinyl",
    description:
      "1440 DPI adhesive vinyl wraps, one-way vision glass graphics, and precision plotter-cut frosted films.",
    turnaround: "24 hrs",
    materialNote: "Bubble-Free Laminated Vinyl",
    iconName: "layers",
    featured: false,
  },
  {
    id: "corporate-gifting",
    title: "Mementos & Corporate Gifting",
    category: "Commercial Print",
    description:
      "Engraved crystal trophies, acrylic awards, ID cards, and custom event merchandise for institutions.",
    turnaround: "1 - 3 Days",
    materialNote: "Crystal, Acrylic & Walnut Wood",
    iconName: "printer",
    featured: false,
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: "banner-standees",
    title: "Banner / Standees",
    subtitle: "Roll-Up & X-Frame Displays",
    description:
      "Portable 6x3 ft aluminum roll-up standees and heavy-base display banners ideal for banks, clinics, and expos.",
    specs: ["6x3 ft / 6x2.5 ft sizes", "Star Flex or Non-Tearable PP", "Padded carry bag included"],
    image: "/images/product-standee.jpg",
    category: "Event Displays",
    featured: true,
  },
  {
    id: "frosted-glass-film",
    title: "Frosted Glass Film Cutting",
    subtitle: "Architectural Privacy & Logos",
    description:
      "Plotter-cut sandblast frosted vinyl films with clean geometric stripes and corporate branding for glass cabins.",
    specs: ["Precision CNC plotter cutting", "Clean bubble-free installation", "Custom opacity & branding"],
    image: "/images/product-frosted-glass.jpg",
    category: "Office Branding",
    featured: true,
  },
  {
    id: "vinyl-print",
    title: "Vinyl Print",
    subtitle: "High-Gloss & Matte Decals",
    description:
      "Rich self-adhesive vinyl graphics for wall murals, vehicle branding, sunboard mounting, and showroom glass.",
    specs: ["1440 DPI Eco-Solvent clarity", "Optional Matte / Gloss lamination", "Waterproof & UV stable"],
    image: "/images/product-vinyl.jpg",
    category: "Wall & Retail",
    featured: true,
  },
  {
    id: "backlight-board",
    title: "Backlight & Bank LED Board",
    subtitle: "Illuminated ACP & 3D Fascia",
    description:
      "High-brightness backlit flex boxes and 3D LED acrylic channel letter boards for storefronts, banks, and offices.",
    specs: ["Waterproof IP65 LED modules", "Heavy gauge MS / ACP frame", "On-site Ahilyanagar fitting"],
    image: "/images/product-backlight.jpg",
    category: "Outdoor Signage",
    featured: true,
  },
  {
    id: "steel-name-number",
    title: "Steel Name & Reception Board",
    subtitle: "SS 304, Brass & Acrylic Plaques",
    description:
      "Laser-cut brushed stainless steel and brass house, office, and reception name plates mounted with standoffs.",
    specs: ["Rust-proof SS 304 grade", "Custom Marathi & English fonts", "Concealed or standoff mount"],
    image: "/images/product-steel-name.jpg",
    category: "Architectural Signs",
    featured: true,
  },
  {
    id: "memento",
    title: "Memento",
    subtitle: "Crystal, Acrylic & Wooden Trophies",
    description:
      "Bespoke engraved recognition awards, institutional shields, and corporate mementos with crisp UV-printed crests.",
    specs: ["Crystal, Acrylic & Walnut options", "Bulk event pricing available", "Individual name personalization"],
    image: "/images/product-memento.jpg",
    category: "Awards & Gifting",
    featured: true,
  },
  {
    id: "visiting-cards-brochures",
    title: "Visiting Cards & Brochures",
    subtitle: "Matte, Velvet & Metallic Foil",
    description:
      "Sharp offset and UV-coated business cards, tri-fold brochures, and custom stationery packs for businesses.",
    specs: ["350-400 GSM thick stock", "Matte / Velvet / Gold Foil", "Minimum 100-1000 qty packs"],
    image: "/images/gallery-offset-uv.jpg",
    category: "Commercial Print",
    featured: false,
  },
  {
    id: "studio-flex-hoardings",
    title: "Large-Format Star Flex Hoardings",
    subtitle: "Outdoor Campaigns & Storefronts",
    description:
      "Weather-resistant wide-format Star Flex banners with reinforced eyelets and hot-weld seams for outdoor billboards.",
    specs: ["Up to 10 ft seamless width", "Tear-resistant Star Flex media", "Fast turnaround in Ahilyanagar"],
    image: "/images/hero-studio.jpg",
    category: "Outdoor Signage",
    featured: false,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Naveen Printers Production Studio",
    category: "Print Studio",
    image: "/images/hero-studio.jpg",
    caption: "Wide-format digital printing and steel reception signage preparation at our Karan Court workshop.",
  },
  {
    id: "gal-2",
    title: "Cobalt ACP Backlit LED Fascia",
    category: "Signage & LED",
    image: "/images/product-backlight.jpg",
    caption: "Illuminated corporate and bank storefront fascia with glowing 3D acrylic channel letters.",
  },
  {
    id: "gal-3",
    title: "Roll-Up & X-Banner Event Standees",
    category: "Branding & Gifts",
    image: "/images/product-standee.jpg",
    caption: "Portable brushed aluminum roll-up standee and promotional exhibition display.",
  },
  {
    id: "gal-4",
    title: "Plotter-Cut Frosted Glass Partition",
    category: "Signage & LED",
    image: "/images/product-frosted-glass.jpg",
    caption: "Precision horizontal frosted vinyl privacy bands installed on corporate glass partitions.",
  },
  {
    id: "gal-5",
    title: "High-Gloss Vinyl Wall Wrap",
    category: "Print Studio",
    image: "/images/product-vinyl.jpg",
    caption: "Smooth bubble-free eco-solvent vinyl decal application for showroom interiors.",
  },
  {
    id: "gal-6",
    title: "Brushed Steel & Brass Name Plaque",
    category: "Signage & LED",
    image: "/images/product-steel-name.jpg",
    caption: "Laser-cut brushed stainless steel plaque with gold brass 3D lettering and standoffs.",
  },
  {
    id: "gal-7",
    title: "Crystal & Walnut Corporate Mementos",
    category: "Branding & Gifts",
    image: "/images/product-memento.jpg",
    caption: "Custom engraved optical crystal, clear acrylic, and walnut recognition awards.",
  },
  {
    id: "gal-8",
    title: "UV Flatbed & Offset Print Runs",
    category: "Print Studio",
    image: "/images/gallery-offset-uv.jpg",
    caption: "Precision UV and offset runs for brochures, packaging sleeves, and metallic foil cards.",
  },
];

export const LATEST_POSTS: PostUpdate[] = [
  {
    id: "post-bank-signage",
    tag: "BANK & CORPORATE",
    date: "Updated Dec 2026",
    title: "Backlit Bank Boards & ACP Elevation Work",
    excerpt:
      "Specialized backlit ACP LED fascia boards, ATM branding, and weather-sealed outdoor signage for banks and showrooms.",
    fullText:
      "Naveen Printers manufactures compliant backlit LED boards, lollipop signage, ATM glass branding, and ACP front elevations tailored for banks, cooperative societies, and retail chains across Ahilyanagar district.",
    highlights: [
      "Uniform high-brightness IP65 LED illumination",
      "Weather-resistant ACP cladding & MS framing",
      "On-site measurement and safe mounting",
    ],
    image: "/images/product-backlight.jpg",
  },
  {
    id: "post-steel-reception",
    tag: "ARCHITECTURAL SIGNAGE",
    date: "Updated Nov 2026",
    title: "Stainless Steel Reception & Name Boards",
    excerpt:
      "Precision laser-cut SS 304 steel, brass, and 3D acrylic reception wall logos and directional plaques.",
    fullText:
      "Give your office reception, clinic entrance, or residential bungalow a sharp architectural identity with brushed stainless steel, titanium gold, and layered acrylic name boards in Marathi or English typography.",
    highlights: [
      "SS 304 rust-proof brushed & mirror finishes",
      "Custom Marathi (Devanagari) & English lettering",
      "Clean brass standoff or flush installation",
    ],
    image: "/images/product-steel-name.jpg",
  },
  {
    id: "post-commercial-offset",
    tag: "COMMERCIAL PRINTING",
    date: "Updated Nov 2026",
    title: "Offset Brochures, Stationery & UV Prints",
    excerpt:
      "Bulk multi-color brochures, visiting cards, bill books, and direct UV sheet printing with sharp color consistency.",
    fullText:
      "From 1,000-piece promotional pamphlets and laminated catalogs to metallic visiting cards and rigid UV sunboard displays, our pre-press and printing desk ensures crisp registration and fast dispatch.",
    highlights: [
      "350-400 GSM matte, velvet & spot-UV cards",
      "Bulk offset pricing for schools & businesses",
      "Same-day digital proofs on WhatsApp",
    ],
    image: "/images/gallery-offset-uv.jpg",
  },
];
