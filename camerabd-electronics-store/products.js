
/*
  PRODUCT CATALOGUE
  Add new products by copying one object and changing its details.
  category should be "vlogging" or "action" for the current filters.
  Keep your affiliate tracking URL in the link property.
*/

const PRODUCTS = [
  {
    id: "sony-zv-1f",
    name: "Sony ZV-1F 20.1 MP 4K Vlogging Camera",
    brand: "SONY",
    category: "vlogging",
    categoryLabel: "Vlogging camera",
    price: 57000,
    previousPrice: 65000,
    badge: "CREATOR PICK",
    image: "assets/images/sony-zv-1f.jpg",
    imageAlt: "Sony ZV-1F compact vlogging camera",
    description: "A compact camera built for everyday content creation and wide-angle vlogging.",
    highlights: ["20.1MP Exmor RS sensor", "4K video recording", "ZEISS 20mm-equivalent lens", "Built-in 3-capsule microphone"],
    link: "https://www.startech.com.bd/sony-zv-1f-20-1-mp-digital-camera?tracking=6b066aeadaa89"
  },
  {
    id: "sony-zv-e10",
    name: "Sony ZV-E10 24.2MP with 16–50mm Lens",
    brand: "SONY",
    category: "vlogging",
    categoryLabel: "Mirrorless vlogging camera",
    price: 75500,
    previousPrice: 85000,
    badge: "FEATURED",
    image: "assets/images/sony-zv-e10.jpg",
    imageAlt: "Sony ZV-E10 mirrorless camera with 16–50mm lens",
    description: "An interchangeable-lens camera with an APS-C sensor for flexible photo and video work.",
    highlights: ["24.2MP APS-C sensor", "4K video recording", "16–50mm power zoom lens", "Fast hybrid autofocus"],
    link: "https://www.startech.com.bd/sony-zv-e10-vlogging-camera-with-16-50mm-lens?tracking=6b066aeadaa89"
  },
  {
    id: "ausek-at-m44r",
    name: "Ausek AT-M44R 5K Wi-Fi Action Camera",
    brand: "AUSEK",
    category: "action",
    categoryLabel: "Action camera",
    price: 7200,
    previousPrice: 9000,
    badge: "ACTION READY",
    image: "assets/images/ausek-at-m44r.jpg",
    imageAlt: "Ausek AT-M44R 5K waterproof action camera",
    description: "A compact action camera for outdoor footage, travel and everyday adventures.",
    highlights: ["5K video at 30fps", "4K up to 60fps", "Wi-Fi connectivity", "Water-resistant camera housing"],
    link: "https://www.startech.com.bd/ausek-at-m44r-action-camera?tracking=6b066aeadaa89"
  },

  {
    id: "ausek-ac-wd08-b",
    name: "Ausek AC-WD08-B 5K Digital Camera",
    brand: "AUSEK",
    category: "vlogging",
    categoryLabel: "Digital vlogging camera",
    price: 0,
    previousPrice: 0,
    badge: "NEW ARRIVAL",
    image: "assets/images/ausek-ac-wd08-b.jpg",
    imageAlt: "Ausek AC-WD08-B 5K digital camera",
    description: "A 5K digital camera designed for photography and content creation.",
    highlights: ["5K video recording", "Digital zoom", "Flip screen"],
    link: "https://www.startech.com.bd/ausek-ac-wd08-b-5k-digital-camera?tracking=6b066aeadaa89"
  },
  {
    id: "sjcam-zv200",
    name: "SJCAM ZV200 80MP 5K Digital Camera",
    brand: "SJCAM",
    category: "vlogging",
    categoryLabel: "Digital vlogging camera",
    price: 0,
    previousPrice: 0,
    badge: "NEW ARRIVAL",
    image: "assets/images/sjcam-zv200.jpg",
    imageAlt: "SJCAM ZV200 80MP digital camera",
    description: "A 5K digital camera designed for photography and video creation.",
    highlights: ["80MP image resolution", "5K video recording", "16x digital zoom", "6-axis stabilization"],
    link: "https://www.startech.com.bd/sjcam-zv200-80mp-digital-camera?tracking=6b066aeadaa89"
  },
  {
    id: "yanmai-gf8",
    name: "Yanmai GF8 Wireless Microphone",
    brand: "YANMAI",
    category: "accessories",
    categoryLabel: "Wireless microphone",
    price: 0,
    previousPrice: 0,
    badge: "NEW ARRIVAL",
    image: "assets/images/yanmai-gf8.jpg",
    imageAlt: "Yanmai GF8 wireless microphone",
    description: "A wireless microphone designed for recording clear audio during content creation.",
    highlights: ["Wireless connectivity", "Type-C receiver", "Omnidirectional microphone"],
    link: "https://www.startech.com.bd/yanmai-gf8-wireless-microphone?tracking=6b066aeadaa89"
  }
];
