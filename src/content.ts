// Semua teks situs ada di sini, dalam dua bahasa (en = English, id = Indonesia).
// Ubah teks di sini tanpa perlu menyentuh tata letak.

export type Lang = "en" | "id";
export type T = Record<Lang, string>;

export const EMAIL = "toriqbagus@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/toriqbagus";

export const ui = {
  navExperience: { en: "Experience", id: "Pengalaman" },
  navProjects: { en: "Projects", id: "Proyek" },
  navAbout: { en: "About", id: "Tentang" },
  navContact: { en: "Contact", id: "Hubungi" },
  chip: { en: "Full-stack developer · Mojokerto, Indonesia", id: "Full-stack developer · Mojokerto, Indonesia" },
  lede: {
    en: "12 years building web products for teams in Indonesia, Singapore, the US and Europe. Today I run Tosant and build the systems behind it, from storefront to warehouse.",
    id: "12 tahun membangun produk web untuk tim di Indonesia, Singapura, Amerika, dan Eropa. Sekarang saya menjalankan Tosant dan membangun sistem di belakangnya, dari toko online sampai gudang.",
  },
  emailMe: { en: "Email me", id: "Kirim email" },
  seeWork: { en: "See my work", id: "Lihat karya" },
  stats: [
    { value: "12+", label: { en: "years building for the web", id: "tahun membangun web" } },
    { value: "7", label: { en: "companies, 4 countries", id: "perusahaan, 4 negara" } },
    { value: "5", label: { en: "LinkedIn recommendations", id: "rekomendasi di LinkedIn" } },
  ],
  expTitle: { en: "Experience", id: "Pengalaman kerja" },
  expSub: {
    en: "From a junior web developer in Malang to leading products for remote teams abroad.",
    id: "Dari web developer di Malang sampai menangani produk untuk tim remote di luar negeri.",
  },
  projTitle: { en: "Selected work", id: "Karya pilihan" },
  projSub: {
    en: "Products I built or helped build that are still live today.",
    id: "Produk yang saya bangun atau ikut bangun, dan masih online sampai sekarang.",
  },
  visit: { en: "Visit site", id: "Kunjungi" },
  earlierTitle: { en: "Earlier projects", id: "Proyek sebelumnya" },
  recTitle: { en: "What colleagues say", id: "Kata rekan kerja" },
  recSub: {
    en: "Recommendations from my LinkedIn profile.",
    id: "Rekomendasi dari profil LinkedIn saya (ditampilkan dalam bahasa aslinya).",
  },
  readAll: { en: "Read all on LinkedIn", id: "Baca semua di LinkedIn" },
  aboutTitle: { en: "About me", id: "Tentang saya" },
  about: {
    en: "I'm a web developer who works closely with clients and teams, often fully remote. I've worked across startups, agencies and enterprise projects, and I care about code that is simple, useful and well maintained.",
    id: "Saya web developer yang terbiasa bekerja dekat dengan klien dan tim, sering kali secara remote. Saya pernah bekerja di startup, agensi, dan proyek skala enterprise, dan saya peduli pada kode yang sederhana, berguna, dan terawat.",
  },
  skillsTitle: { en: "Tools I use", id: "Yang saya pakai" },
  eduTitle: { en: "Education & certificates", id: "Pendidikan & sertifikat" },
  processTitle: { en: "How I work", id: "Cara kerja saya" },
  contactTitle: { en: "Have a website or app in mind?", id: "Punya rencana website atau aplikasi?" },
  contactSub: {
    en: "Tell me what you need by email or LinkedIn, and we'll take it from there.",
    id: "Ceritakan kebutuhannya lewat email atau LinkedIn, kita mulai dari situ.",
  },
  footerPlace: { en: "Mojokerto, East Java, Indonesia", id: "Mojokerto, Jawa Timur" },
  skip: { en: "Skip to content", id: "Lewati ke isi" },
  menuOpen: { en: "Open menu", id: "Buka menu" },
  menuClose: { en: "Close menu", id: "Tutup menu" },
  langLabel: { en: "Language", id: "Bahasa" },
  present: { en: "Present", id: "Sekarang" },
  remote: { en: "Remote", id: "Remote" },
  metaTitle: {
    en: "Toriq Bagus Setiawan — Full-stack Web Developer",
    id: "Toriq Bagus Setiawan — Web Developer di Mojokerto",
  },
  metaDesc: {
    en: "Full-stack web developer with 12+ years of experience across Indonesia, Singapore, the US and Europe. Laravel, PHP, Node.js, React.",
    id: "Full-stack web developer dengan pengalaman 12+ tahun di Indonesia, Singapura, Amerika, dan Eropa. Laravel, PHP, Node.js, React.",
  },
};

export const experience = [
  {
    role: { en: "Chief Executive Officer", id: "Chief Executive Officer" },
    company: "Tosant Official",
    url: "https://tosant.com",
    period: { en: "May 2025 – Present", id: "Mei 2025 – Sekarang" },
    place: { en: "Mojokerto, Indonesia · On-site", id: "Mojokerto · On-site" },
    note: {
      en: "Running a local footwear brand and building its website, ERP, production planning and marketplace chatbot in-house.",
      id: "Menjalankan brand sepatu lokal sekaligus membangun website, ERP, perencanaan produksi, dan chatbot marketplace-nya sendiri.",
    },
  },
  {
    role: { en: "Senior PHP Developer", id: "Senior PHP Developer" },
    company: "Explico Pte Ltd",
    url: "https://explico.sg",
    period: { en: "Jul 2023 – May 2025", id: "Jul 2023 – Mei 2025" },
    place: { en: "Singapore · Remote", id: "Singapura · Remote" },
    note: {
      en: "Digital learning and assessment platform for schools and tuition centres in Singapore. Node.js, PHP.",
      id: "Platform belajar dan asesmen digital untuk sekolah dan tempat les di Singapura. Node.js, PHP.",
    },
  },
  {
    role: { en: "Full Stack Developer", id: "Full Stack Developer" },
    company: "NicheStack",
    period: { en: "Aug 2019 – Jul 2023", id: "Agu 2019 – Jul 2023" },
    place: { en: "Prague, Czechia · Remote", id: "Praha, Ceko · Remote" },
    note: {
      en: "Full-stack work across the product portfolio, including cloud infrastructure and DevOps.",
      id: "Pengembangan full-stack untuk berbagai produk, termasuk infrastruktur cloud dan DevOps.",
    },
  },
  {
    role: { en: "Full Stack Developer", id: "Full Stack Developer" },
    company: "SerpWatch",
    url: "https://serpwatch.io",
    period: { en: "Aug 2019 – Sep 2022", id: "Agu 2019 – Sep 2022" },
    place: { en: "Portland, USA · Remote", id: "Portland, AS · Remote" },
    note: {
      en: "One of the first developers. Built core architecture, data pipelines and analytics with Laravel, Livewire and ClickHouse.",
      id: "Salah satu developer pertama. Membangun arsitektur inti, pipeline data, dan analitik dengan Laravel, Livewire, dan ClickHouse.",
    },
  },
  {
    role: { en: "Full Stack Developer", id: "Full Stack Developer" },
    company: "PT Exel Sistem Solusindo",
    period: { en: "Oct 2016 – Aug 2019", id: "Okt 2016 – Agu 2019" },
    place: { en: "Malang, Indonesia", id: "Malang" },
    note: {
      en: "Built Telkomsel MyAds, a digital advertising platform with a microservice architecture.",
      id: "Membangun Telkomsel MyAds, platform iklan digital dengan arsitektur microservice.",
    },
  },
  {
    role: { en: "Full Stack Developer", id: "Full Stack Developer" },
    company: "PT BIMS Indonesia",
    period: { en: "Aug 2015 – Sep 2016", id: "Agu 2015 – Sep 2016" },
    place: { en: "Malang, Indonesia", id: "Malang" },
    note: {
      en: "Affiliate, marketplace and company profile websites for clients.",
      id: "Website affiliate, marketplace, dan company profile untuk klien.",
    },
  },
  {
    role: { en: "Web Developer", id: "Web Developer" },
    company: "The Netwerk (PT Digital Netwerk Venture Indonesia)",
    period: { en: "Aug 2014 – Jul 2015", id: "Agu 2014 – Jul 2015" },
    place: { en: "Malang, Indonesia", id: "Malang" },
    note: {
      en: "E-commerce websites with CodeIgniter and PHP.",
      id: "Website e-commerce dengan CodeIgniter dan PHP.",
    },
  },
];

export const projects = [
  {
    name: "Tosant",
    url: "https://tosant.com",
    host: "tosant.com",
    image: "/projects/tosant.webp",
    tags: ["React", "Supabase", "ERP"],
    what: {
      en: "Brand website for a local footwear maker, with catalogue, affiliate program and admin panel. Behind it: stock ERP, production planning and a marketplace chatbot on self-hosted servers.",
      id: "Website brand sepatu lokal dengan katalog, program affiliate, dan panel admin. Di belakangnya ada ERP stok, perencanaan produksi, dan chatbot marketplace di server sendiri.",
    },
  },
  {
    name: "CekProfit",
    url: "https://cekprofit.com",
    host: "cekprofit.com",
    image: "/projects/cekprofit.webp",
    tags: ["SaaS", "Subscriptions"],
    what: {
      en: "SaaS for Shopee and TikTok Shop sellers to see the real profit of every order, across multiple stores.",
      id: "SaaS untuk penjual Shopee dan TikTok Shop melihat profit bersih tiap pesanan, untuk banyak toko sekaligus.",
    },
  },
  {
    name: "Explico",
    url: "https://explico.sg",
    host: "explico.sg",
    image: "/projects/explico.webp",
    tags: ["EdTech", "PHP", "Node.js"],
    what: {
      en: "Digital learning and assessment platform for publishers, schools and tuition centres in Singapore, including PSLE and AEIS assessments.",
      id: "Platform belajar dan asesmen digital untuk penerbit, sekolah, dan tempat les di Singapura, termasuk asesmen PSLE dan AEIS.",
    },
  },
  {
    name: "Mavis Tutorial Centre",
    url: "https://mavistutorial.com",
    host: "mavistutorial.com",
    image: "/projects/mavis.webp",
    tags: ["Website", "Singapore"],
    what: {
      en: "Website for one of Singapore's established tuition centres, with programmes from preschool to junior college across 17 locations.",
      id: "Website salah satu tempat les ternama di Singapura, dengan program dari prasekolah sampai junior college di 17 lokasi.",
    },
  },
  {
    name: "SerpWatch",
    url: "https://serpwatch.io",
    host: "serpwatch.io",
    image: "/projects/serpwatch.webp",
    tags: ["Laravel", "Docker", "ClickHouse"],
    what: {
      en: "Rank tracker for SEO marketers and agencies. Joined as one of the first developers and helped build the core platform.",
      id: "Rank tracker untuk marketer SEO dan agensi. Bergabung sebagai salah satu developer pertama dan ikut membangun platform intinya.",
    },
  },
  {
    name: "Telkomsel MyAds",
    url: "https://myads.telkomsel.com",
    host: "myads.telkomsel.com",
    image: "/projects/myads.webp",
    tags: ["Laravel", "Java", "Microservices"],
    what: {
      en: "Telkomsel's digital ads platform, built from the ground up with microservices in Java and a Laravel web front end.",
      id: "Platform iklan digital Telkomsel, dibangun dari nol dengan microservice Java dan web front end Laravel.",
    },
  },
];

export const earlierProjects = [
  { name: { en: "Affiliate website", id: "Website affiliate" }, year: "2015–2016", stack: "Laravel, Bootstrap" },
  { name: { en: "Company profile website", id: "Website company profile" }, year: "2015–2016", stack: "Laravel, Bootstrap" },
  { name: { en: "Marketplace website", id: "Website marketplace" }, year: "2015–2016", stack: "Laravel, Bootstrap" },
  { name: { en: "Questionnaire website", id: "Website kuesioner" }, year: "2016", stack: "Laravel, Bootstrap" },
  { name: { en: "E-commerce website", id: "Website e-commerce" }, year: "2014–2015", stack: "Laravel, Bootstrap" },
];

// Kutipan singkat dari rekomendasi LinkedIn, dalam bahasa aslinya.
export const recommendations = [
  {
    quote:
      "He was integral to building our initial technology architecture. He advised and worked extensively in Laravel, Livewire, data delivery pipelines and analytics databases.",
    name: "Josh Wardini",
    role: "Co-Founder, Athletics Index · worked together at SerpWatch",
  },
  {
    quote:
      "Toriq is passionate about writing code and solving problems by developing creative and innovative solutions. He is exceptionally responsive and reliable.",
    name: "Kateryna Pidrepna",
    role: "Project Manager, NicheStack · managed Toriq directly",
  },
  {
    quote:
      "As a full-stack developer, he was someone the entire team could rely on, consistently delivering high-value output.",
    name: "Dusan Tijanic",
    role: "Product Manager, Arcadis Gen · worked together at SerpWatch",
  },
  {
    quote:
      "If you need a frontend specialist Toriq is the right guy. In the last 3 years he drastically improved backend knowledge as well.",
    name: "Nikola Peskir",
    role: "Full-Stack Developer · same team",
  },
  {
    quote:
      "He knows his way around people, he is good with the clients, does whatever it takes to help colleagues, and gets things done.",
    name: "Dwi Nugrahini Putri",
    role: "QA Engineer, Glints · same team",
  },
];

export const skills = [
  "PHP",
  "Laravel",
  "Livewire",
  "Alpine.js",
  "CodeIgniter",
  "Node.js",
  "Socket.io",
  "React",
  "JavaScript",
  "Tailwind",
  "Bootstrap",
  "MySQL",
  "MongoDB",
  "ClickHouse",
  "Docker",
  "Linux",
  "Proxmox",
  "CI/CD",
  "Cloud & DevOps",
];

export const education = [
  {
    title: { en: "Bachelor's degree, Computer Software Engineering", id: "Sarjana Teknik Informatika" },
    org: "Universitas Muhammadiyah Malang",
    year: "2011 – 2016",
  },
  {
    title: { en: "Laboratory Assistant (volunteer)", id: "Asisten Laboratorium (relawan)" },
    org: "Infotech, Universitas Muhammadiyah Malang",
    year: "2012 – 2015",
  },
  {
    title: { en: "Node JavaScript & React JavaScript certificates", id: "Sertifikat Node JavaScript & React JavaScript" },
    org: "BuildWithAngga",
    year: "2022",
  },
];

export const steps = [
  {
    title: { en: "We talk first", id: "Ngobrol dulu" },
    body: {
      en: "Many websites are built without a plan. We start from what you want to achieve, not from how it looks.",
      id: "Banyak website dibuat tanpa rencana. Kita mulai dari apa yang ingin dicapai, bukan dari tampilannya.",
    },
  },
  {
    title: { en: "I learn your business", id: "Memahami bisnis Anda" },
    body: {
      en: "Who your customers are, how the work flows, and what is still done by hand.",
      id: "Siapa pelanggannya, bagaimana alurnya, apa yang sekarang masih dikerjakan manual.",
    },
  },
  {
    title: { en: "I build it", id: "Kodenya dikerjakan" },
    body: {
      en: "Designs become working pages, systems get connected, and everything is tested before launch.",
      id: "Desain jadi halaman yang berjalan, sistem dihubungkan, dan semuanya diuji sebelum dipakai.",
    },
  },
  {
    title: { en: "You use it, I maintain it", id: "Dipakai dan dirawat" },
    body: {
      en: "Your site goes live and you start using it. Questions later? Just send an email.",
      id: "Situs online, Anda tinggal memakainya. Kalau ada pertanyaan, cukup kirim email.",
    },
  },
];
