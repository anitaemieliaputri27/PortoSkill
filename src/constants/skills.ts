export interface Skill {
  id: string;
  name: string;
  category: 'design' | 'marketing' | 'writing' | 'business' | 'tech';
  description: string;
  icon?: string;
}

export const CATEGORIES = {
  design: {
    title: 'Design & Creative',
    icon: 'Palette',
    color: 'bg-purple-500',
    description: 'Fokus pada estetika, user experience, dan komunikasi visual.'
  },
  marketing: {
    title: 'Digital Marketing',
    icon: 'TrendingUp',
    color: 'bg-red-500',
    description: 'Strategi promosi, analisis tren, dan pengembangan performa bisnis.'
  },
  writing: {
    title: 'Content Writing',
    icon: 'PenTool',
    color: 'bg-orange-500',
    description: 'Seni mengolah kata untuk menyampaikan pesan dan bercerita.'
  },
  business: {
    title: 'Business & Admin',
    icon: 'Briefcase',
    color: 'bg-blue-500',
    description: 'Pengelolaan operasional, data, dan strategi pertumbuhan bisnis.'
  },
  tech: {
    title: 'Tech & Development',
    icon: 'Code',
    color: 'bg-green-500',
    description: 'Membangun solusi digital melalui logika dan pemrograman.'
  }
};

export const ALL_SKILLS: Skill[] = [
  // Design
  { id: 'graphic-design', name: 'Graphic Design', category: 'design', description: 'Belajar prinsip dasar desain, komposisi warna, dan tipografi untuk berbagai media.' },
  { id: 'social-media-design', name: 'Social Media Design', category: 'design', description: 'Fokus pada pembuatan konten visual yang menarik khusus untuk platform media sosial.' },
  { id: 'poster-design', name: 'Poster Design', category: 'design', description: 'Seni menyampaikan informasi melalui layout poster yang komunikatif dan artistik.' },
  { id: 'logo-design', name: 'Logo Design', category: 'design', description: 'Menciptakan identitas brand yang unik dan mudah diingat melalui simbol visual.' },
  { id: 'ui-ux-design', name: 'UI/UX Design', category: 'design', description: 'Merancang antarmuka yang intuitif dan pengalaman pengguna yang luar biasa untuk web serta aplikasi.' },

  // Marketing
  { id: 'social-media-strategy', name: 'Social Media Strategy', category: 'marketing', description: 'Merancang rencana jangka panjang untuk meningkatkan jangkauan di media sosial.' },
  { id: 'campaign-planning', name: 'Campaign Planning', category: 'marketing', description: 'Mengatur jalannya kampanye iklan atau promosi dari awal hingga evaluasi.' },
  { id: 'content-planning', name: 'Content Planning', category: 'marketing', description: 'Menyusun kalender konten yang konsisten sesuai dengan target audience.' },
  { id: 'marketing-research', name: 'Marketing Research', category: 'marketing', description: 'Menganalisis pasar dan kompetitor untuk menentukan posisi brand.' },

  // Writing
  { id: 'copywriting', name: 'Copywriting', category: 'writing', description: 'Menulis teks yang bersifat persuasif untuk mendorong user melakukan tindakan (beli/klik).' },
  { id: 'caption-social-media', name: 'Caption Social Media', category: 'writing', description: 'Seni menulis teks pendek yang engaging dan relevan untuk konten harian.' },
  { id: 'content-writing', name: 'Content Writing', category: 'writing', description: 'Menulis artikel atau materi edukasi yang informatif dan mendalam.' },
  { id: 'product-description', name: 'Product Description', category: 'writing', description: 'Menulis penjelasan produk yang menarik dan membantu konversi penjualan.' },

  // Business
  { id: 'admin-task-simulation', name: 'Admin Task Simulation', category: 'business', description: 'Simulasi tugas harian admin untuk meningkatkan efisiensi operasional.' },
  { id: 'data-entry', name: 'Data Entry', category: 'business', description: 'Belajar ketelitian dalam mengelola dan memasukkan data ke sistem.' },
  { id: 'customer-service', name: 'Customer Service', category: 'business', description: 'Teknik komunikasi dan penyelesaian masalah untuk melayani pelanggan.' },
  { id: 'market-analysis', name: 'Market Analysis', category: 'business', description: 'Mendalami data pasar untuk melihat peluang bisnis dan tren kedepan.' },

  // Tech
  { id: 'web-programming', name: 'Web Programming', category: 'tech', description: 'Membangun pondasi website menggunakan kode pemrograman yang fungsional.' },
  { id: 'basic-coding-project', name: 'Basic Coding Project', category: 'tech', description: 'Latihan dasar logika pemrograman untuk menyelesaikan masalah teknis.' },
];
