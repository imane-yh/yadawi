/* Yadawi - Shared product data (used by index, boutique, produit, commande) */

// Photos uploaded in /assets - reused across the catalogue and galleries.
const GALLERY_IMAGES = [
  "assets/1.jpeg", // pottery
  "assets/2.jpeg", // decoration / wood
  "assets/3.jpeg", // gift boxes
  "assets/4.jpeg", // textiles
  "assets/5.jpeg", // jewellery
  "assets/6.jpeg"  // embroidery
];

// Every product used by boutique.html and produit.html.
const PRODUCTS = [
  {
    id: 1,
    name: "Assiette artisanale",
    category: "Poterie",
    price: 2500,
    region: "Tlemcen",
    artisan: "Fatima Belkacem",
    materials: "Terre cuite, émail naturel",
    dimensions: "Ø 28 cm",
    availability: "En stock",
    description: "Tournée et peinte à la main, cette assiette porte les motifs floraux de la céramique de Tlemcen. Chaque pièce est légèrement unique.",
    image: "assets/1.jpeg"
  },
  {
    id: 2,
    name: "Service à café palmiers",
    category: "Décoration",
    price: 3500,
    region: "Constantine",
    artisan: "Karim Benali",
    materials: "Céramique peinte, glaçure mate",
    dimensions: "6 tasses · plateau 35 cm",
    availability: "En stock",
    description: "Un service à café décoré de palmiers stylisés, réalisé dans un atelier de céramique de Constantine. Idéal pour recevoir.",
    image: "assets/2.jpeg"
  },
  {
    id: 3,
    name: "Parure traditionnelle",
    category: "Bijoux",
    price: 4800,
    region: "Ghardaïa",
    artisan: "Aïcha Ould Amar",
    materials: "Argent, corail, turquoise",
    dimensions: "Collier 45 cm · bracelet inclus",
    availability: "Sur commande",
    description: "Une parure d'inspiration mozabite, assemblée à la main avec des perles de corail et de turquoise. Réalisée sur commande.",
    image: "assets/5.jpeg"
  },
  {
    id: 4,
    name: "Vase décoratif",
    category: "Poterie",
    price: 3000,
    region: "Tizi Ouzou",
    artisan: "Nacerdine Hadji",
    materials: "Grès émaillé",
    dimensions: "H 32 cm · Ø 18 cm",
    availability: "En stock",
    description: "Un vase en grès émaillé, tourné sur le tour de potier puis décoré de bandes géométriques kabyles.",
    image: "assets/2.jpeg"
  },
  {
    id: 5,
    name: "Coffret cadeau en bois",
    category: "Idées cadeaux",
    price: 4200,
    region: "Béjaïa",
    artisan: "Yacine Merabet",
    materials: "Bois de cèdre, laiton",
    dimensions: "24 × 18 × 8 cm",
    availability: "En stock",
    description: "Un coffret en bois de cèdre incrusté de laiton, pensé pour offrir un ensemble de petits objets artisanaux.",
    image: "assets/3.jpeg"
  },
  {
    id: 6,
    name: "Panneau brodé",
    category: "Broderie",
    price: 3200,
    region: "Tlemcen",
    artisan: "Zohra Bensenane",
    materials: "Lin, fil de soie",
    dimensions: "40 × 40 cm",
    availability: "En stock",
    description: "Une broderie traditionnelle au point de croix, travaillée sur lin avec des fils de soie aux couleurs douces.",
    image: "assets/6.jpeg"
  },
  {
    id: 7,
    name: "Robe traditionnelle",
    category: "Textile",
    price: 8500,
    region: "Constantine",
    artisan: "Imane Yahiaoui",
    materials: "Velours, fil d'or",
    dimensions: "Tailles 36 à 44",
    availability: "Sur commande",
    description: "Une robe de cérémonie brodée au fil d'or, confectionnée sur mesure dans un atelier de couture de Constantine.",
    image: "assets/4.jpeg"
  },
  {
    id: 8,
    name: "Boîte en bois sculpté",
    category: "Bois",
    price: 3800,
    region: "Batna",
    artisan: "Hocine Lakhdari",
    materials: "Noyer, incrustations",
    dimensions: "30 × 20 × 10 cm",
    availability: "En stock",
    description: "Une boîte en noyer sculpté et incrusté, réalisée par un artisan du bois de la région de Batna.",
    image: "assets/3.jpeg"
  },
  {
    id: 9,
    name: "Lanterne en laiton",
    category: "Décoration",
    price: 5600,
    region: "Tlemcen",
    artisan: "Karim Benali",
    materials: "Laiton martelé, verre",
    dimensions: "H 45 cm",
    availability: "En stock",
    description: "Une lanterne en laiton martelé aux motifs ajourés, qui diffuse une lumière chaleureuse.",
    image: "assets/2.jpeg"
  },
  {
    id: 10,
    name: "Bracelet kabyle",
    category: "Bijoux",
    price: 2900,
    region: "Tizi Ouzou",
    artisan: "Aïcha Ould Amar",
    materials: "Argent, émail",
    dimensions: "Ø 6 cm (ajustable)",
    availability: "En stock",
    description: "Un bracelet en argent décoré d'émail, inspiré des bijoux kabyles transmis de génération en génération.",
    image: "assets/5.jpeg"
  },
  {
    id: 11,
    name: "Coussin brodé",
    category: "Textile",
    price: 2800,
    region: "Batna",
    artisan: "Zohra Bensenane",
    materials: "Coton, broderie",
    dimensions: "45 × 45 cm",
    availability: "En stock",
    description: "Un coussin en coton brodé de motifs amazighs, réalisé à la main dans l'atelier de Zohra à Batna.",
    image: "assets/6.jpeg"
  },
  {
    id: 12,
    name: "Plateau en céramique",
    category: "Poterie",
    price: 2300,
    region: "Ghardaïa",
    artisan: "Fatima Belkacem",
    materials: "Terre cuite, glaçure",
    dimensions: "Ø 32 cm",
    availability: "En stock",
    description: "Un grand plateau en terre cuite glaçurée, décoré à la main de motifs géométriques du Sud algérien.",
    image: "assets/1.jpeg"
  }
];

// The 58 Algerian wilayas for the order form dropdown.
const WILAYAS = [
  "Adrar", "Chlef", "Laghouat", "Oum El Bouaghi", "Batna", "Béjaïa", "Biskra", "Béchar",
  "Blida", "Bouira", "Tamanrasset", "Tébessa", "Tlemcen", "Tiaret", "Tizi Ouzou", "Alger",
  "Djelfa", "Jijel", "Sétif", "Saïda", "Skikda", "Sidi Bel Abbès", "Annaba", "Guelma",
  "Constantine", "Médéa", "Mostaganem", "M'Sila", "Mascara", "Ouargla", "Oran", "El Bayadh",
  "Illizi", "Bordj Bou Arréridj", "Boumerdès", "El Tarf", "Tindouf", "Tissemsilt", "El Oued",
  "Khenchela", "Souk Ahras", "Tipaza", "Mila", "Aïn Defla", "Naâma", "Aïn Témouchent",
  "Ghardaïa", "Relizane", "Timimoun", "Bordj Badji Mokhtar", "Ouled Djellal", "Béni Abbes",
  "Aïn Salah", "Touggourt", "Djanet", "In Guezzam", "In Salah", "El M'Ghair"
];

// Sample artisans for artisans.html (craft is used by the filter buttons).
const ARTISANS = [
  { name: "Fatima Belkacem", wilaya: "Tlemcen", craft: "Poterie", image: "assets/1.jpeg", story: "Elle tourne la terre depuis vingt ans et décore chaque pièce de fleurs inspirées des jardins de Tlemcen." },
  { name: "Karim Benali", wilaya: "Constantine", craft: "Poterie", image: "assets/2.jpeg", story: "Son atelier perpétue la céramique peinte de Constantine, entre motifs de palmiers et glaçures mates." },
  { name: "Aïcha Ould Amar", wilaya: "Ghardaïa", craft: "Bijoux", image: "assets/5.jpeg", story: "Elle assemble argent, corail et turquoise selon les gestes transmis par les femmes de la vallée du M'zab." },
  { name: "Zohra Bensenane", wilaya: "Tlemcen", craft: "Broderie", image: "assets/6.jpeg", story: "Ses Points de croix et motifs floraux ornent depuis des années les tissus des mariages de sa région." },
  { name: "Imane Yahiaoui", wilaya: "Constantine", craft: "Textile", image: "assets/4.jpeg", story: "Couturière de cérémonie, elle brode au fil d'or des robes qui racontent l'histoire de sa famille." },
  { name: "Hocine Lakhdari", wilaya: "Batna", craft: "Bois", image: "assets/3.jpeg", story: "Sculpteur sur noyer, il incruste ses boîtes de laiton et de motifs amazighs puisés dans le patrimoine local." },
  { name: "Nacerdine Hadji", wilaya: "Tizi Ouzou", craft: "Poterie", image: "assets/2.jpeg", story: "Il façonne le grès émaillé et peint des bandes géométriques kabyles sur ses vases et ses plats." },
  { name: "Maissa Oulnane", wilaya: "Béjaïa", craft: "Textile", image: "assets/4.jpeg", story: "Elle tisse et brode des pièces douces aux couleurs de la Méditerranée, à petite échelle et sur mesure." }
];
