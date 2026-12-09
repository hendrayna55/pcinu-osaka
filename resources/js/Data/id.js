import { MEDIA } from './media';

const id = {
    meta: {
        title: 'PCINU Osaka — Rumah Warga Nahdlatul Ulama di Osaka',
        description:
            'Ruang kebersamaan warga Nahdlatul Ulama di Osaka untuk merawat tradisi, dakwah, dan silaturahmi di Kansai.',
    },
    brand: {
        name: 'PCINU OSAKA',
        subtitle: 'Pengurus Cabang Istimewa Nahdlatul Ulama Osaka',
        footerTitle: 'Pengurus Cabang Istimewa Nahdlatul Ulama Osaka',
    },
    nav: {
        skipToContent: 'Langsung ke konten utama',
        searchPlaceholder: 'Cari tulisan...',
        searchButton: 'Cari',
        clearSearch: 'Hapus filter',
        menuToggleLabel: 'Buka menu utama',
        items: [
            { id: 'beranda', label: 'Beranda', href: '#beranda', active: true },
            {
                id: 'tentang-kami',
                label: 'Tentang Kami',
                href: '#tentang-osaka',
                columns: 1,
                children: ['Profil PCINU Osaka', 'Khidmah Nahdliyin', 'Nilai Ahlussunnah wal Jamaah'],
            },
            {
                id: 'berita',
                label: 'Berita',
                href: '#kabar-terbaru',
                columns: 1,
                children: [
                    'Pengajian & Dakwah',
                    'Sholawat & Seni Budaya',
                    'Organisasi',
                    'Pendidikan & Pelatihan',
                    'Silaturahmi & Kerja Sama',
                    'Pengumuman & Ikhbar',
                ],
            },
            {
                id: 'artikel',
                label: 'Artikel',
                href: '#tulisan-sebelumnya',
                columns: 1,
                children: ['Opini & Esai', 'Kajian'],
            },
            {
                id: 'lembaga-banom',
                label: 'Lembaga & Banom',
                href: '#jelajahi-kategori',
                columns: 2,
                children: [
                    'Muslimat NU',
                    'Fatayat NU',
                    'GP Ansor',
                    'Pagar Nusa',
                    'ISNU',
                    'Lakpesdam',
                    'LDNU',
                    'LTN',
                    'LESBUMI',
                    'Halal Center',
                    'Muallaf Center',
                    'LAZISNU',
                    'Pesantren & Masjid NU',
                ],
            },
            {
                id: 'agenda-osaka',
                label: 'Agenda Osaka',
                href: '#kegiatan-osaka',
                columns: 1,
                children: [
                    'Pengajian & Dakwah',
                    'Kansai Bersholawat',
                    'Kaderisasi Nahdliyin',
                    'Silaturahmi Warga',
                ],
            },
        ],
    },
    hero: {
        headline: 'PCINU Osaka',
        tagline:
            'Merawat tradisi, menguatkan persaudaraan, dan menghadirkan dakwah Islam yang ramah di tengah warga Indonesia di Osaka.',
        primaryCta: 'Baca kabar terbaru',
        secondaryCta: 'Tentang kami',
        slides: [
            {
                image: MEDIA.heroSlides[0],
                caption: 'Dotonbori, Osaka.',
                alt: 'Pemandangan Dotonbori pada malam hari di Osaka',
            },
            {
                image: MEDIA.heroSlides[1],
                caption: 'Kastil Osaka.',
                alt: 'Menara utama Kastil Osaka',
            },
        ],
        experiences: [
            { id: 'pengajian', label: 'Pengajian & Dakwah', href: '#kabar-terbaru' },
            { id: 'sholawat', label: 'Sholawat & Seni Budaya', href: '#kabar-terbaru' },
            { id: 'silaturahmi', label: 'Silaturahmi & Kerja Sama', href: '#silaturahmi' },
        ],
    },
    about: {
        eyebrow: 'Mengenal kami',
        title: 'Satu rumah untuk khidmah Nahdliyin di Osaka.',
        lead:
            'PCINU Osaka menjadi ruang bertumbuh dan saling menguatkan bagi warga Nahdlatul Ulama di Osaka. Dengan semangat tawassuth, tasamuh, tawazun, dan ta’adul, kami merawat amaliyah Ahlussunnah wal Jamaah serta tradisi Indonesia di perantauan.',
        note: 'Berakar pada tradisi, terbuka untuk berdialog, dan bergerak bersama masyarakat Osaka.',
        imageAlt: 'Menara utama Kastil Osaka',
        pillars: [
            {
                title: 'Ahlussunnah',
                description: 'Merawat tradisi ilmu dan amaliyah Nahdliyin.',
            },
            {
                title: 'Tasamuh',
                description: 'Membuka ruang dialog yang ramah dan saling menghargai.',
            },
            {
                title: 'Khidmah',
                description: 'Menguatkan ukhuwah dan memberi manfaat bagi sesama.',
            },
        ],
    },
    latestNews: {
        eyebrow: 'Kabar dari Osaka',
        heading: 'Kabar terbaru',
        moreLink: 'Jelajahi aktivitas Osaka',
        featured: {
            title: 'Kansai Bersholawat: Menautkan hati warga Nahdliyin di Osaka',
            date: '2026-12-03',
            category: 'Sholawat & Seni Budaya',
            image: MEDIA.latest.sholawat,
        },
        items: [
            {
                title: 'Obati Kerinduan Kaum Nahdliyin, MWCINU Osaka Gelar Kansai Bersholawat 13',
                date: '2026-11-30',
                category: 'Sholawat & Seni Budaya',
                image: MEDIA.latest.sholawat,
            },
            {
                title: 'Resmi Dilantik, Estafet Organisasi MWCINU Osaka Siap Dilanjutkan',
                date: '2026-11-29',
                category: 'Organisasi',
                image: MEDIA.latest.pelantikan,
            },
            {
                title: 'Menghidupkan nilai pesantren dalam keseharian warga Osaka',
                date: '2026-11-09',
                category: 'Opini & Esai',
                image: MEDIA.latest.opini,
            },
        ],
    },
    triptych: {
        heading: 'Wajah dan suasana Osaka',
        subtitle:
            'Geser kolase untuk melihat lebih banyak sisi Osaka dan ruang kebersamaan Nahdliyin.',
        carouselLabel: 'Kolase foto Osaka',
        previousLabel: 'Foto sebelumnya',
        nextLabel: 'Foto berikutnya',
        photos: [
            {
                title: 'Dotonbori di malam hari',
                image: MEDIA.heroSlides[0],
                alt: 'Kanal Dotonbori pada malam hari',
            },
            {
                title: 'Kastil Osaka',
                image: MEDIA.heroSlides[1],
                alt: 'Menara utama Kastil Osaka',
            },
            {
                title: 'Ruang ibadah dan dakwah',
                image: MEDIA.latest.sholawat,
                alt: 'Suasana ruang ibadah',
            },
            {
                title: 'Kebersamaan warga',
                image: MEDIA.latest.pelantikan,
                alt: 'Sekelompok orang berkumpul bersama',
            },
            {
                title: 'Merawat lingkungan',
                image: MEDIA.archive.mottainai,
                alt: 'Pepohonan dan lingkungan hijau',
            },
            {
                title: 'Literasi dan pembelajaran',
                image: MEDIA.archive.monogatari,
                alt: 'Buku dan kegiatan membaca',
            },
            {
                title: 'Belajar bersama',
                image: MEDIA.archive.harlah,
                alt: 'Suasana belajar dalam sebuah ruangan',
            },
        ],
    },
    regions: {
        heading: 'Aktivitas PCINU Osaka',
        subtitle:
            'Dari majelis ilmu hingga kerja sosial, setiap kegiatan menjadi jalan untuk merawat tradisi dan menguatkan kebersamaan.',
        moreLink: 'Kenali nilai khidmah',
        countSuffix: 'tulisan',
        items: [
            {
                id: 'pengajian',
                name: 'Pengajian & Dakwah',
                latestTitle: 'Merawat tradisi keilmuan dan amaliyah Nahdliyin di Osaka',
                count: 3,
                image: MEDIA.heroSlides[0],
            },
            {
                id: 'sholawat',
                name: 'Sholawat & Seni Budaya',
                latestTitle: 'Kansai Bersholawat, ruang rindu dan kebersamaan warga Osaka',
                count: 12,
                image: MEDIA.latest.sholawat,
            },
            {
                id: 'organisasi',
                name: 'Organisasi',
                latestTitle: 'Estafet khidmah dan penguatan organisasi PCINU Osaka',
                count: 4,
                image: MEDIA.latest.pelantikan,
            },
            {
                id: 'silaturahmi',
                name: 'Silaturahmi Warga',
                latestTitle: 'Menguatkan ukhuwah dan kepedulian antarwarga di Osaka',
                count: 2,
                image: MEDIA.heroSlides[1],
            },
        ],
    },
    fellowship: {
        eyebrow: 'Cara kami berkhidmah',
        heading: 'Nilai yang menuntun khidmah',
        subtitle:
            'Semangat PCINU Osaka bertumpu pada nilai keislaman yang ramah, persaudaraan, dan kepedulian kepada masyarakat.',
        items: [
            {
                title: 'Tawassuth & tasamuh',
                description:
                    'Menjalankan Islam secara moderat, terbuka, dan menghargai keberagaman.',
                image: MEDIA.latest.sholawat,
            },
            {
                title: 'Ukhuwah',
                description:
                    'Merawat persaudaraan Nahdliyin agar setiap warga merasa terhubung dan saling menguatkan.',
                image: MEDIA.latest.pelantikan,
            },
            {
                title: 'Khidmah',
                description:
                    'Bergerak bersama untuk memberi manfaat melalui dakwah, pendidikan, dan kepedulian sosial.',
                image: MEDIA.archive.harlah,
            },
        ],
    },
    categories: {
        heading: 'Jelajahi kategori',
        countSuffix: 'tulisan',
        groups: [
            {
                title: 'Berita',
                count: 183,
                href: '#kabar-terbaru',
                items: [
                    'Pengajian & Dakwah',
                    'Sholawat & Seni Budaya',
                    'Organisasi',
                    'Pendidikan & Pelatihan',
                    'Silaturahmi & Kerja Sama',
                    'Pengumuman & Ikhbar',
                ],
            },
            {
                title: 'Artikel',
                count: 28,
                href: '#tulisan-sebelumnya',
                items: ['Opini & Esai', 'Kajian'],
            },
            {
                title: 'Lembaga & Banom',
                count: 98,
                href: '#tulisan-sebelumnya',
                items: [
                    'Muslimat NU',
                    'Fatayat NU',
                    'GP Ansor',
                    'Pagar Nusa',
                    'ISNU',
                    'Lakpesdam',
                    'LDNU',
                    'LTN',
                    'LESBUMI',
                    'Halal Center',
                    'Muallaf Center',
                    'LAZISNU',
                    'Pesantren & Masjid NU',
                ],
            },
            {
                title: 'Khidmah PCINU Osaka',
                count: 40,
                href: '#kegiatan-osaka',
                items: [
                    'Pengajian & Dakwah',
                    'Sholawat & Seni Budaya',
                    'Organisasi',
                    'Silaturahmi Warga',
                ],
            },
        ],
    },
    archive: {
        eyebrow: 'Bacaan pilihan',
        heading: 'Ruang wawasan',
        subtitle:
            'Esai dan bacaan pilihan tentang amaliyah, kehidupan, dan nilai Nahdliyin di Osaka.',
        allCategoriesLabel: 'Semua topik',
        emptySearch: 'Tidak ditemukan tulisan yang cocok dengan kata kunci pencarian.',
        items: [
            {
                title: 'Keluarga Nahdliyin Osaka dan ikhtiar menjaga lingkungan',
                excerpt:
                    'Kebiasaan sederhana merawat lingkungan menjadi bagian dari kepedulian keluarga Muslim dan semangat khidmah di Osaka.',
                date: '2026-10-31',
                category: 'Pendidikan & Pelatihan',
                image: MEDIA.archive.mottainai,
            },
            {
                title: 'Menghidupkan adab pesantren dalam keseharian di Osaka',
                excerpt:
                    'Refleksi warga Nahdliyin dalam mengamalkan adab, tata krama, dan kedisiplinan di tengah kehidupan masyarakat Osaka.',
                date: '2026-10-23',
                category: 'Opini & Esai',
                image: MEDIA.heroSlides[0],
            },
            {
                title: 'Tekun dan ikhlas: nilai pesantren dalam kehidupan Osaka',
                excerpt:
                    'Menemukan titik temu antara ketekunan, keikhlasan, dan akhlak Ahlussunnah wal Jamaah dalam pengalaman warga di Osaka.',
                date: '2026-10-21',
                category: 'Opini & Esai',
                image: MEDIA.heroSlides[1],
            },
            {
                title: 'Kisah perempuan Nahdliyin dalam merawat komunitas Osaka',
                excerpt:
                    'Cerita tentang keluarga, pekerjaan, dan kontribusi perempuan Nahdliyin dalam menjaga kebersamaan warga di Osaka.',
                date: '2026-10-21',
                category: 'Pendidikan & Pelatihan',
                image: MEDIA.archive.monogatari,
            },
            {
                title: 'PCINU Osaka melanjutkan estafet khidmah dan penguatan organisasi',
                excerpt:
                    'Semangat kebersamaan menjadi bekal pengurus dan warga untuk menghidupkan kegiatan keagamaan, sosial, serta tradisi Nahdliyin di Osaka.',
                date: '2026-10-20',
                category: 'Organisasi',
                image: MEDIA.latest.pelantikan,
            },
            {
                title: 'Merawat keluarga dan kepedulian sosial warga Nahdliyin Osaka',
                excerpt:
                    'Keluarga yang saling menguatkan dan kepedulian sosial menjadi bagian penting dari kehidupan komunitas Nahdliyin di Osaka.',
                date: '2026-10-12',
                category: 'Organisasi',
                image: MEDIA.archive.harlah,
            },
        ],
    },
    footer: {
        followHeading: 'Ikuti kami',
        linksHeading: 'Tautan',
        photoCreditsLabel: 'Kredit foto',
        socials: [
            { label: 'Facebook', href: 'https://www.facebook.com/official.pcinujepang' },
            { label: 'Instagram', href: 'https://www.instagram.com/pcinujepang/' },
        ],
        linksColA: [
            { label: 'Tentang Kami', href: '#tentang-osaka' },
            { label: 'Artikel', href: '#tulisan-sebelumnya' },
            { label: 'Agenda Osaka', href: '#kegiatan-osaka' },
        ],
        linksColB: [
            { label: 'Berita', href: '#kabar-terbaru' },
            { label: 'Lembaga & Banom', href: '#jelajahi-kategori' },
            { label: 'Cari', href: '#cari-header' },
        ],
        copyrightLeft: '© 2026 PCINU Osaka',
        copyrightRight: 'Merawat tradisi, menguatkan ukhuwah',
    },
};

export default id;
