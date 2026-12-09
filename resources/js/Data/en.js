import { MEDIA } from './media';

const en = {
    meta: {
        title: 'PCINU Osaka — Home of the Nahdlatul Ulama community in Osaka',
        description:
            'A welcoming home for Nahdlatul Ulama members in Osaka, celebrating tradition, community, and compassionate Islamic outreach.',
    },
    brand: {
        name: 'PCINU OSAKA',
        subtitle: 'Special Branch of Nahdlatul Ulama Osaka',
        footerTitle: 'Special Branch of Nahdlatul Ulama Osaka',
    },
    nav: {
        skipToContent: 'Skip to main content',
        searchPlaceholder: 'Search articles...',
        searchButton: 'Search',
        clearSearch: 'Clear filter',
        menuToggleLabel: 'Open main menu',
        items: [
            { id: 'beranda', label: 'Home', href: '#beranda', active: true },
            {
                id: 'tentang-kami',
                label: 'About Us',
                href: '#tentang-osaka',
                columns: 1,
                children: ['About PCINU Osaka', 'Community service', 'Ahlussunnah wal Jamaah values'],
            },
            {
                id: 'berita',
                label: 'News',
                href: '#kabar-terbaru',
                columns: 1,
                children: [
                    'Pengajian & Dakwah',
                    'Sholawat & Culture',
                    'Organization',
                    'Education & Training',
                    'Fellowship & Cooperation',
                    'Announcements',
                ],
            },
            {
                id: 'artikel',
                label: 'Articles',
                href: '#tulisan-sebelumnya',
                columns: 1,
                children: ['Opinions & Essays', 'Islamic Studies'],
            },
            {
                id: 'lembaga-banom',
                label: 'Institutions & Banom',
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
                label: 'Osaka activities',
                href: '#kegiatan-osaka',
                columns: 1,
                children: [
                    'Religious study & outreach',
                    'Kansai Bersholawat',
                    'Nahdliyin development',
                    'Community fellowship',
                ],
            },
        ],
    },
    hero: {
        headline: 'PCINU Osaka',
        tagline:
            'Nurturing tradition, strengthening bonds, and sharing compassionate Islamic values with the Indonesian community in Osaka.',
        primaryCta: 'Read latest news',
        secondaryCta: 'About us',
        slides: [
            {
                image: MEDIA.heroSlides[0],
                caption: 'Dotonbori, Osaka.',
                alt: 'Dotonbori canal at night in Osaka',
            },
            {
                image: MEDIA.heroSlides[1],
                caption: 'Osaka Castle.',
                alt: 'Osaka Castle main tower',
            },
        ],
        experiences: [
            { id: 'pengajian', label: 'Pengajian & Dakwah', href: '#kabar-terbaru' },
            { id: 'sholawat', label: 'Sholawat & Culture', href: '#kabar-terbaru' },
            { id: 'silaturahmi', label: 'Fellowship & Cooperation', href: '#silaturahmi' },
        ],
    },
    about: {
        eyebrow: 'About us',
        title: 'A shared home for Nahdliyin service in Osaka.',
        lead:
            'PCINU Osaka brings the Nahdlatul Ulama community together to learn, support one another, and serve society. Guided by moderation, tolerance, balance, and justice, we carry Ahlussunnah wal Jamaah traditions into life abroad.',
        note: 'Rooted in tradition, open to dialogue, and growing together with the people of Osaka.',
        imageAlt: 'Osaka Castle main tower',
        pillars: [
            {
                title: 'Ahlussunnah',
                description: 'Keeping Nahdliyin scholarship and practice alive.',
            },
            {
                title: 'Tasamuh',
                description: 'Making space for kind dialogue and mutual respect.',
            },
            {
                title: 'Khidmah',
                description: 'Strengthening bonds and serving the wider community.',
            },
        ],
    },
    latestNews: {
        eyebrow: 'News from Osaka',
        heading: 'Latest news',
        moreLink: 'Explore Osaka activities',
        featured: {
            title: 'Kansai Bersholawat: bringing the Nahdliyin community together in Osaka',
            date: '2026-12-03',
            category: 'Sholawat & Culture',
            image: MEDIA.latest.sholawat,
        },
        items: [
            {
                title: 'Bringing Spiritual Warmth to Nahdliyin, MWCINU Osaka Hosts Kansai Bersholawat 13',
                date: '2026-11-30',
                category: 'Sholawat & Culture',
                image: MEDIA.latest.sholawat,
            },
            {
                title: 'Officially Inaugurated, MWCINU Osaka Organizational Baton Ready to Continue',
                date: '2026-11-29',
                category: 'Organization',
                image: MEDIA.latest.pelantikan,
            },
            {
                title: 'Living pesantren values in everyday life in Osaka',
                date: '2026-11-09',
                category: 'Opinions & Essays',
                image: MEDIA.latest.opini,
            },
        ],
    },
    triptych: {
        heading: 'Osaka, in many frames',
        subtitle:
            'Slide through the collage to discover Osaka and the spaces where the Nahdliyin community comes together.',
        carouselLabel: 'Osaka photo collage',
        previousLabel: 'Previous photo',
        nextLabel: 'Next photo',
        photos: [
            {
                title: 'Dotonbori at night',
                image: MEDIA.heroSlides[0],
                alt: 'Dotonbori canal at night',
            },
            {
                title: 'Osaka Castle',
                image: MEDIA.heroSlides[1],
                alt: 'Osaka Castle main tower',
            },
            {
                title: 'A space for worship and outreach',
                image: MEDIA.latest.sholawat,
                alt: 'Interior of a place of worship',
            },
            {
                title: 'Community gathering',
                image: MEDIA.latest.pelantikan,
                alt: 'A group of people gathered together',
            },
            {
                title: 'Caring for the environment',
                image: MEDIA.archive.mottainai,
                alt: 'Trees and a green environment',
            },
            {
                title: 'Reading and learning',
                image: MEDIA.archive.monogatari,
                alt: 'Books and reading',
            },
            {
                title: 'Learning together',
                image: MEDIA.archive.harlah,
                alt: 'A learning space indoors',
            },
        ],
    },
    regions: {
        heading: 'PCINU Osaka activities',
        subtitle:
            'From study circles to community service, every activity helps preserve tradition and bring people closer.',
        moreLink: 'Our values of service',
        countSuffix: 'articles',
        items: [
            {
                id: 'pengajian',
                name: 'Study & outreach',
                latestTitle: 'Keeping Nahdliyin learning and traditions alive in Osaka',
                count: 3,
                image: MEDIA.heroSlides[0],
            },
            {
                id: 'sholawat',
                name: 'Sholawat & culture',
                latestTitle: 'Kansai Bersholawat, a moment of connection for Osaka',
                count: 12,
                image: MEDIA.latest.sholawat,
            },
            {
                id: 'organisasi',
                name: 'Organization',
                latestTitle: 'Carrying forward PCINU Osaka community service',
                count: 4,
                image: MEDIA.latest.pelantikan,
            },
            {
                id: 'silaturahmi',
                name: 'Community fellowship',
                latestTitle: 'Building care and friendship among the Osaka community',
                count: 2,
                image: MEDIA.heroSlides[1],
            },
        ],
    },
    fellowship: {
        eyebrow: 'How we serve',
        heading: 'Values that guide our service',
        subtitle:
            'PCINU Osaka is grounded in compassionate Islamic practice, fellowship, and care for the community.',
        items: [
            {
                title: 'Tawassuth & tasamuh',
                description:
                    'Practicing Islam with moderation, openness, and respect for diversity.',
                image: MEDIA.latest.sholawat,
            },
            {
                title: 'Ukhuwah',
                description:
                    'Nurturing bonds so every member feels connected and supported.',
                image: MEDIA.latest.pelantikan,
            },
            {
                title: 'Khidmah',
                description:
                    'Serving together through outreach, learning, and care for others.',
                image: MEDIA.archive.harlah,
            },
        ],
    },
    categories: {
        heading: 'Explore categories',
        countSuffix: 'articles',
        groups: [
            {
                title: 'News',
                count: 183,
                href: '#kabar-terbaru',
                items: [
                    'Pengajian & Dakwah',
                    'Sholawat & Culture',
                    'Organization',
                    'Education & Training',
                    'Fellowship & Cooperation',
                    'Announcements',
                ],
            },
            {
                title: 'Articles',
                count: 28,
                href: '#tulisan-sebelumnya',
                items: ['Opinions & Essays', 'Islamic Studies'],
            },
            {
                title: 'Institutions & Banom',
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
                title: 'PCINU Osaka service',
                count: 40,
                href: '#kegiatan-osaka',
                items: [
                    'Study & outreach',
                    'Sholawat & culture',
                    'Organization',
                    'Community fellowship',
                ],
            },
        ],
    },
    archive: {
        eyebrow: 'Selected reading',
        heading: 'Ideas & reflections',
        subtitle:
            'Selected essays and reading on Nahdliyin practice, daily life, and values in Osaka.',
        allCategoriesLabel: 'All topics',
        emptySearch: 'No articles matched your search query.',
        items: [
            {
                title: 'Nahdliyin families in Osaka and caring for the environment',
                excerpt:
                    'Everyday care for the environment reflects the spirit of service within Muslim families and the Osaka community.',
                date: '2026-10-31',
                category: 'Education & Training',
                image: MEDIA.archive.mottainai,
            },
            {
                title: 'Living pesantren adab in everyday life in Osaka',
                excerpt:
                    'Reflections on practicing pesantren manners, ethics, and discipline in the daily life of Osaka.',
                date: '2026-10-23',
                category: 'Opinions & Essays',
                image: MEDIA.heroSlides[0],
            },
            {
                title: 'Perseverance and sincerity: pesantren values in Osaka',
                excerpt:
                    'Finding connections between perseverance, sincerity, and Ahlussunnah wal Jamaah values in the Osaka community.',
                date: '2026-10-21',
                category: 'Opinions & Essays',
                image: MEDIA.heroSlides[1],
            },
            {
                title: 'Stories of Nahdliyin women nurturing the Osaka community',
                excerpt:
                    'Stories of family, work, and the contributions of Nahdliyin women to community life in Osaka.',
                date: '2026-10-21',
                category: 'Education & Training',
                image: MEDIA.archive.monogatari,
            },
            {
                title: 'PCINU Osaka continues its community service and organizational growth',
                excerpt:
                    'Community spirit supports religious, social, and cultural activities for Nahdliyin in Osaka.',
                date: '2026-10-20',
                category: 'Organization',
                image: MEDIA.latest.pelantikan,
            },
            {
                title: 'Family care and social connection among Nahdliyin in Osaka',
                excerpt:
                    'Supportive families and social care are an important part of community life for Nahdliyin in Osaka.',
                date: '2026-10-12',
                category: 'Organization',
                image: MEDIA.archive.harlah,
            },
        ],
    },
    footer: {
        followHeading: 'Follow us',
        linksHeading: 'Links',
        photoCreditsLabel: 'Photo credits',
        socials: [
            { label: 'Facebook', href: 'https://www.facebook.com/official.pcinujepang' },
            { label: 'Instagram', href: 'https://www.instagram.com/pcinujepang/' },
        ],
        linksColA: [
            { label: 'About Us', href: '#tentang-osaka' },
            { label: 'Articles', href: '#tulisan-sebelumnya' },
            { label: 'Osaka activities', href: '#kegiatan-osaka' },
        ],
        linksColB: [
            { label: 'News', href: '#kabar-terbaru' },
            { label: 'Institutions & Banom', href: '#jelajahi-kategori' },
            { label: 'Search', href: '#cari-header' },
        ],
        copyrightLeft: '© 2026 PCINU Osaka',
        copyrightRight: 'Rooted in tradition, united in community',
    },
};

export default en;
