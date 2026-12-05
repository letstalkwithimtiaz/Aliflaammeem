export interface Book {
  id: string;
  title: string;
  subtitle: string;
  arabicTitle: string;
  author: string;
  translator: string;
  publisher: string;
  category: string;
  price: number;
  mrp: number;
  discount: number;
  rating: number;
  reviewCount: number;
  language: string;
  pages: number;
  binding: string;
  isbn: string;
  dimensions: string;
  edition: string;
  stock: number;
  featured: boolean;
  bestseller: boolean;
  newArrival: boolean;
  dealOfTheDay: boolean;
  coverImage: string | null;
  description: string;
  highlights: string[];
}

export const CATEGORIES = [
  { name: "Tafsir", icon: "BookOpen", count: 8 },
  { name: "Hadith", icon: "Scroll", count: 9 },
  { name: "Seerah", icon: "Compass", count: 6 },
  { name: "Fiqh", icon: "Scale", count: 5 },
  { name: "Translations", icon: "BookMarked", count: 7 },
  { name: "Kashmiri Urdu", icon: "BookmarkCheck", count: 4 },
];

export const BOOKS: Book[] = [
  {
    id: "bk-001",
    title: "The Stories from the Qur'an & Disciplining the Soul",
    subtitle: "A Collection of Inspiring Stories and Practical Purification",
    arabicTitle: "تفسير ابن كثير",
    author: "Imam Ismail ibn Kathir & Ibn al-Jawzi",
    translator: "Shaykh Safiur-Rahman",
    publisher: "Darussalam",
    category: "Tafsir",
    price: 350,
    mrp: 550,
    discount: 36,
    rating: 4.9,
    reviewCount: 42,
    language: "Arabic-English",
    pages: 640,
    binding: "Hardcover",
    isbn: "978-9960892719",
    dimensions: "24 x 17 x 4 cm",
    edition: "Special 2-Book Combo Edition",
    stock: 12,
    featured: true,
    bestseller: true,
    newArrival: false,
    dealOfTheDay: true,
    coverImage: "/assets/aistudio/IMG-20261204-WA0030_2dc95768.jpg",
    description:
      "An inspiring duo of classic spiritual growth and stories from the Noble Qur'an, featuring authentic narrations and practical insights for personal transformation.",
    highlights: [
      "Special 2-book promotional bundle",
      "Includes full Arabic verses alongside English commentary",
      "Authenticated hadith grading with clear footnotes",
    ],
  },
  {
    id: "bk-002",
    title: "Having Fun The Halal Way: Entertainment in Islam",
    subtitle: "The permissible leisure and recreation in Islamic ethics",
    arabicTitle: "اللهو المباح في الإسلام",
    author: "Abu Muawiyah Ismail Kamdar",
    translator: "Original English Work",
    publisher: "IIPH",
    category: "Seerah",
    price: 520,
    mrp: 650,
    discount: 20,
    rating: 4.8,
    reviewCount: 29,
    language: "English",
    pages: 240,
    binding: "Paperback",
    isbn: "978-6035010000",
    dimensions: "21 x 14 x 2 cm",
    edition: "Standard Trade Edition",
    stock: 12,
    featured: true,
    bestseller: false,
    newArrival: true,
    dealOfTheDay: false,
    coverImage: "/assets/aistudio/IMG-20261204-WA0010_7cc68a6e.jpg",
    description:
      "Explores how Islam views recreation, sports, media, and relaxation, offering practical guidance for maintaining faith while enjoying wholesome leisure.",
    highlights: [
      "Clear guidance on contemporary leisure",
      "Balanced scholarly perspective",
      "Practical advice for families",
    ],
  },
  {
    id: "bk-003",
    title: "The Incoherence of Atheism",
    subtitle: "Why belief in God is both natural and rational",
    arabicTitle: "تهافت الإلحاد",
    author: "Abdullah Ibn Salih Al-Ujayri",
    translator: "Sapience Institute Team",
    publisher: "Sapience Institute",
    category: "Translations",
    price: 640,
    mrp: 800,
    discount: 20,
    rating: 4.9,
    reviewCount: 45,
    language: "English",
    pages: 310,
    binding: "Hardcover",
    isbn: "978-1911134000",
    dimensions: "22 x 14 x 2.5 cm",
    edition: "Sapience Institute Hardcover",
    stock: 14,
    featured: true,
    bestseller: true,
    newArrival: true,
    dealOfTheDay: false,
    coverImage: "/assets/aistudio/IMG-20261204-WA0002_3e1b716b.jpg",
    description:
      "A rigorous intellectual defense of the rationality of theism against modern skeptic arguments, demonstrating the philosophical coherence of belief in the Creator.",
    highlights: [
      "Rigorous philosophical analysis",
      "Direct responses to materialist skepticism",
      "High-grade hardcover binding",
    ],
  },
  {
    id: "bk-004",
    title: "Human Rights in Islam",
    subtitle: "A comprehensive analysis of rights, justice, and responsibilities",
    arabicTitle: "حقوق الإنسان في الإسلام",
    author: "Jamaal al-Din Zarabozo",
    translator: "Original English Work",
    publisher: "Al-Basheer Publications",
    category: "Translations",
    price: 590,
    mrp: 750,
    discount: 21,
    rating: 4.9,
    reviewCount: 38,
    language: "English",
    pages: 380,
    binding: "Paperback",
    isbn: "978-1891540111",
    dimensions: "22 x 14 x 2.4 cm",
    edition: "Standard Edition",
    stock: 16,
    featured: true,
    bestseller: false,
    newArrival: true,
    dealOfTheDay: false,
    coverImage: "/assets/aistudio/IMG-20261202-WA0030_9baa003e.jpg",
    description:
      "An insightful scholarly exploration of how Islamic jurisprudence establishes fundamental human dignity, rights, and responsibilities across society.",
    highlights: [
      "Thorough comparative analysis",
      "Clarity on civic and moral duties",
      "Detailed references",
    ],
  },
  {
    id: "bk-005",
    title: "The Disease and the Cure",
    subtitle: "Also known as The Sufficient Answer for the Remedial Cure",
    arabicTitle: "الداء والدواء",
    author: "Imām Ibn Al-Qayyim",
    translator: "Hikmah Editorial Team",
    publisher: "Hikmah Publications",
    category: "Translations",
    price: 680,
    mrp: 850,
    discount: 20,
    rating: 4.9,
    reviewCount: 52,
    language: "English",
    pages: 420,
    binding: "Hardcover",
    isbn: "978-6035014000",
    dimensions: "23 x 15 x 3 cm",
    edition: "New Revised Second Edition",
    stock: 15,
    featured: true,
    bestseller: true,
    newArrival: true,
    dealOfTheDay: true,
    coverImage: "/assets/aistudio/IMG-20261202-WA0000_008981e0.jpg",
    description:
      "A masterpiece of spiritual psychology and heart purification by Ibn al-Qayyim, addressing the spiritual maladies of desires, sins, and seeking true healing through turning back to Allah.",
    highlights: [
      "Classic spiritual masterpiece",
      "Gold-foiled hardcover edition",
      "Deep psychological and ethical insights",
    ],
  },
  {
    id: "bk-006",
    title: "Beyond Recitation",
    subtitle: "When the Qur'an Stops Being Just Words and Starts Becoming Guidance",
    arabicTitle: "تدبر القرآن",
    author: "Qur'anic Study Circle",
    translator: "Original English Work",
    publisher: "Al-Balagh Publications",
    category: "Tafsir",
    price: 610,
    mrp: 750,
    discount: 18,
    rating: 4.9,
    reviewCount: 67,
    language: "English",
    pages: 280,
    binding: "Hardcover",
    isbn: "978-6035015000",
    dimensions: "22 x 15 x 2 cm",
    edition: "Deluxe Reflection Edition",
    stock: 18,
    featured: true,
    bestseller: true,
    newArrival: true,
    dealOfTheDay: true,
    coverImage: "/assets/aistudio/IMG-20261201-WA0013_b18c2007.jpg",
    description:
      "Featuring Surah backgrounds, deep explanations, modern applications, activity pages, and self-reflection space to transform daily Qur'an recitation into profound personal guidance.",
    highlights: [
      "Surah background & contextual analysis",
      "Interactive activity & reflection pages",
      "Stunning floral hardcover presentation",
    ],
  },
];
