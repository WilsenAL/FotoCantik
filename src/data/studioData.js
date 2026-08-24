import fotoWisudaImg from '../assets/FotoPortofolio/FotoWisuda.png';
import fotoKeluargaImg from '../assets/FotoPortofolio/FotoKeluarga.png';
import fotoNikahImg from '../assets/FotoPortofolio/FotoNikah.png';
import PasFotoImg from '../assets/FotoPortofolio/PasFoto.png';
import fotoTokoImg from '../assets/FotoToko/FotoToko.PNG';

export const services = [
  {
    id: 1,
    title: 'Graduation Photo',
    price: 'Rp 300.000',
    desc: 'Arahan pose, pilihan backdrop, feel premium.',
    image: fotoWisudaImg,
    features: [
      'Penggunaan props wisuda (toga, bunga, & prasasti)',
      '5 Foto retouch profesional',
      'Semua raw files diberikan via Google Drive',
    ],
    tags: ['Wisuda', 'Express Edit', 'All Raw Files']
  },
  {
    id: 2,
    title: 'Couples / Prewedding',
    price: 'Rp 150.000',
    desc: 'Arahan pose, pilihan backdrop, feel premium.',
    image: fotoNikahImg,
    features: [
      '10 Foto retouch estetik',
      'Pilihan backdrop gebyok / studio minimalis',
      'Semua raw files diberikan via Google Drive'
    ],
    tags: ['Couple', 'Prewedding', '2 Kostum']
  },
  {
    id: 3,
    title: 'Personal / Pas Foto',
    price: 'Rp 35.000',
    desc: 'Simple, cepat, cocok untuk kebutuhan formal.',
    image: PasFotoImg,
    features: [
      'Lighting clean & profesional',
      '3 Foto retouch cepat (Express Edit)',
      'Cocok untuk personal branding & LinkedIn profile'
    ],
    tags: ['Portrait', 'Personal Branding', 'Fast Edit']
  },
  {
    id: 4,
    title: 'Family',
    price: 'Rp 650.000',
    desc: 'Sesi foto keluarga keberangkatan/kepulangan Haji & Umroh, Cetak Frame + File Digital',
    image: fotoKeluargaImg,
    features: [
      'Sesi foto keluarga hingga 8 orang',
      '1 Cetak foto ukuran 10R + Frame kayu eksklusif',
      '8 Foto retouch halus',
      'Semua raw files diberikan via Google Drive'
    ],
    tags: ['Haji & Umroh', 'Foto Keluarga', 'Free Frame']
  },
];

export const studioInfo = {
  name: 'Foto Cantik Studio - Kendari',
  desc: 'Studio foto profesional pertama & terlengkap di Kendari dengan fasilitas lighting modern, backdrop estetik, ber-AC, dan tim pengarah gaya yang berpengalaman.',
  address: 'Kendari, Sulawesi Tenggara',
  mapsUrl: 'https://share.google/CBEKpVZibRv4t8pJy',
  phone: '6281211935393',
  tags: ['Foto Studio', 'Cetak Foto', 'Frame', 'Pas Foto'],
  images: [
    fotoTokoImg // Pakai variabel import
  ]
};

export const gallery = [
  {
    id: 1,
    title: 'Pas Foto & Dokumentasi Resmi',
    category: 'Formal / Pas Foto',
    img: PasFotoImg
  },
  {
    id: 2,
    title: 'Graduation Day',
    category: 'Wisuda',
    img: fotoWisudaImg // Pakai variabel import
  },
  {
    id: 3,
    title: 'Wedding & Couple Session',
    category: 'Wedding',
    img: fotoNikahImg
  },
  {
    id: 4,
    title: 'Warm Family Portrait',
    category: 'Keluarga',
    img: fotoKeluargaImg
  },
];