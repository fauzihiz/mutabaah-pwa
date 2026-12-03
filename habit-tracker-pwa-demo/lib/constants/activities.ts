export type ActivityCategory =
  | 'Kesehatan & Kebugaran'
  | 'Produktivitas'
  | 'Kesehatan Mental'
  | 'Kebiasaan Harian'
  | 'Zikir Harian'
  | 'Interaksi Al Quran'
  | 'Qiyamulail'
  | 'Sholat Sunnah Rawatib';

export interface Activity {
  id: string;
  name: string;
  category: ActivityCategory;
  description?: string;
}

export const ACTIVITIES: Activity[] = [
  // Kesehatan & Kebugaran
  { id: 'latihan_fisik', name: 'Latihan Fisik', category: 'Kesehatan & Kebugaran' },
  { id: 'minum_air', name: 'Minum Air', category: 'Kesehatan & Kebugaran' },
  { id: 'tidur_cukup', name: 'Tidur Cukup 7-8 Jam', category: 'Kesehatan & Kebugaran' },
  { id: 'makan_buah', name: 'Makan Buah/Sayur', category: 'Kesehatan & Kebugaran' },
  { id: 'vitamin', name: 'Vitamin/Suplemen', category: 'Kesehatan & Kebugaran' },

  // Produktivitas
  { id: 'buku', name: 'Membaca Buku', category: 'Produktivitas' },
  { id: 'belajar_baru', name: 'Belajar Baru 30 Menit', category: 'Produktivitas' },
  { id: 'fokus_kerja', name: 'Fokus Kerja/Studi', category: 'Produktivitas' },
  { id: 'review_harian', name: 'Review Harian', category: 'Produktivitas' },
  { id: 'planning_esok', name: 'Planning Esok Hari', category: 'Produktivitas' },

  // Kesehatan Mental
  { id: 'meditasi', name: 'Meditasi/Mindfulness', category: 'Kesehatan Mental' },
  { id: 'jurnal', name: 'Jurnal/Gratitude', category: 'Kesehatan Mental' },
  { id: 'digital_detox', name: 'Digital Detox', category: 'Kesehatan Mental' },
  { id: 'napas_dalam', name: 'Napas Dalam', category: 'Kesehatan Mental' },
  { id: 'refleksi_diri', name: 'Refleksi Diri', category: 'Kesehatan Mental' },


];

export const CATEGORIES: ActivityCategory[] = [
  'Kesehatan & Kebugaran',
  'Produktivitas',
  'Kesehatan Mental',
];
