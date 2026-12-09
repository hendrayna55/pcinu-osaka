import { MEDIA } from './media';

const ja = {
    meta: {
        title: 'PCINU Osaka — 大阪のナフダトゥル・ウラマー共同体',
        description:
            '大阪のナフダトゥル・ウラマー共同体が伝統と絆を育み、思いやりあるイスラムの活動を届けます。',
    },
    brand: {
        name: 'PCINU OSAKA',
        subtitle: '在日インドネシア・ナフダトゥル・ウラマー大阪支部',
        footerTitle: '在日インドネシア・ナフダトゥル・ウラマー大阪支部',
    },
    nav: {
        skipToContent: 'メインコンテンツへ',
        searchPlaceholder: '記事を検索...',
        searchButton: '検索',
        clearSearch: 'クリア',
        menuToggleLabel: 'メニューを開く',
        items: [
            { id: 'beranda', label: 'ホーム', href: '#beranda', active: true },
            {
                id: 'tentang-kami',
                label: '私たちについて',
                href: '#tentang-osaka',
                columns: 1,
                children: ['PCINU大阪について', '地域への奉仕', 'アフルッスンナ・ワル・ジャマーアの価値'],
            },
            {
                id: 'berita',
                label: 'ニュース',
                href: '#kabar-terbaru',
                columns: 1,
                children: ['勉強会・ダアワ', 'ショラワット・文化', '組織活動', '教育・研修', '交流・協力', 'お知らせ'],
            },
            {
                id: 'artikel',
                label: '記事',
                href: '#tulisan-sebelumnya',
                columns: 1,
                children: ['オピニオン・エッセイ', 'イスラム研究'],
            },
            {
                id: 'lembaga-banom',
                label: '機関・傘下組織',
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
                label: '大阪の活動',
                href: '#kegiatan-osaka',
                columns: 1,
                children: [
                    '勉強会・ダアワ',
                    '関西ベルショラワット',
                    'ナフドリイン育成',
                    '地域の交流',
                ],
            },
        ],
    },
    hero: {
        headline: 'PCINU Osaka',
        tagline:
            '伝統を守り、絆を深め、大阪のインドネシア人コミュニティに思いやりあるイスラムの価値を届けます。',
        primaryCta: '最新ニュースを見る',
        secondaryCta: '私たちについて',
        slides: [
            {
                image: MEDIA.heroSlides[0],
                caption: '大阪・道頓堀。',
                alt: '夜の大阪・道頓堀',
            },
            {
                image: MEDIA.heroSlides[1],
                caption: '大阪城。',
                alt: '大阪城の天守閣',
            },
        ],
        experiences: [
            { id: 'pengajian', label: '勉強会・ダアワ', href: '#kabar-terbaru' },
            { id: 'sholawat', label: 'ショラワット・文化', href: '#kabar-terbaru' },
            { id: 'silaturahmi', label: '交流・協力', href: '#silaturahmi' },
        ],
    },
    about: {
        eyebrow: '私たちについて',
        title: '大阪でナフドリインの奉仕をつなぐ、みんなの居場所。',
        lead:
            'PCINU大阪は、ナフダトゥル・ウラマーの仲間が学び、支え合い、社会に奉仕する場です。中庸・寛容・調和・公正の精神を大切にし、アフルッスンナ・ワル・ジャマーアの伝統を海外での暮らしに生かします。',
        note: '伝統に根ざし、対話を大切にし、大阪の皆さんと共に歩みます。',
        imageAlt: '大阪城の天守閣',
        pillars: [
            {
                title: 'アフルッスンナ',
                description: 'ナフドリインの学びと実践を大切にします。',
            },
            {
                title: 'タサームフ',
                description: '対話を尊重し、互いを認め合う場をつくります。',
            },
            {
                title: 'ヒドマ',
                description: '絆を深め、地域の皆さんに奉仕します。',
            },
        ],
    },
    latestNews: {
        eyebrow: '大阪からのお知らせ',
        heading: '最新ニュース',
        moreLink: '大阪の活動を見る',
        featured: {
            title: '関西ベルショラワット：大阪のナフドリインを結ぶひととき',
            date: '2026-12-03',
            category: 'ショラワット・文化',
            image: MEDIA.latest.sholawat,
        },
        items: [
            {
                title: '同胞の渇きを癒やす、MWCINU大阪「関西ベルショラワット13」を開催',
                date: '2026-11-30',
                category: 'ショラワット・文化',
                image: MEDIA.latest.sholawat,
            },
            {
                title: '正式就任、MWCINU大阪の新執行部が組織のバトンを継承',
                date: '2026-11-29',
                category: '組織活動',
                image: MEDIA.latest.pelantikan,
            },
            {
                title: '大阪の日常に生きるプサントレンの価値',
                date: '2026-11-09',
                category: 'オピニオン・エッセイ',
                image: MEDIA.latest.opini,
            },
        ],
    },
    triptych: {
        heading: 'さまざまな表情の大阪',
        subtitle: 'コラージュをスライドして、大阪の風景とナフドリインの交流の場をご覧ください。',
        carouselLabel: '大阪の写真コラージュ',
        previousLabel: '前の写真',
        nextLabel: '次の写真',
        photos: [
            { title: '夜の道頓堀', image: MEDIA.heroSlides[0], alt: '夜の道頓堀運河' },
            { title: '大阪城', image: MEDIA.heroSlides[1], alt: '大阪城の天守閣' },
            { title: '礼拝とダアワの空間', image: MEDIA.latest.sholawat, alt: '礼拝所の内部' },
            { title: '地域の集い', image: MEDIA.latest.pelantikan, alt: '集まって過ごす人々' },
            { title: '環境を大切に', image: MEDIA.archive.mottainai, alt: '緑豊かな木々' },
            { title: '読書と学び', image: MEDIA.archive.monogatari, alt: '本と読書' },
            { title: '共に学ぶ', image: MEDIA.archive.harlah, alt: '室内の学びの場' },
        ],
    },
    regions: {
        heading: 'PCINU大阪の活動',
        subtitle: '勉強会から地域活動まで、伝統を守り人々の絆を深めるために取り組んでいます。',
        moreLink: '奉仕の価値観',
        countSuffix: '件',
        items: [
            { id: 'pengajian', name: '勉強会・ダアワ', latestTitle: '大阪でナフドリインの学びと伝統を守る', count: 3, image: MEDIA.heroSlides[0] },
            { id: 'sholawat', name: 'ショラワット・文化', latestTitle: '関西ベルショラワット、大阪の仲間がつながる場', count: 12, image: MEDIA.latest.sholawat },
            { id: 'organisasi', name: '組織活動', latestTitle: 'PCINU大阪の奉仕を次の世代へつなぐ', count: 4, image: MEDIA.latest.pelantikan },
            { id: 'silaturahmi', name: '地域の交流', latestTitle: '大阪の仲間同士で育む思いやりと友情', count: 2, image: MEDIA.heroSlides[1] },
        ],
    },
    fellowship: {
        eyebrow: '私たちの奉仕のかたち',
        heading: '奉仕を導く価値観',
        subtitle: '思いやりある信仰、仲間との絆、そして地域への奉仕を大切にしています。',
        items: [
            {
                title: 'タワッスッと・タサームフ',
                description: '中庸を大切にし、多様性を尊重する開かれたイスラムを実践します。',
                image: MEDIA.latest.sholawat,
            },
            {
                title: 'ウクワ',
                description: '仲間との絆を育み、互いに支え合える共同体をつくります。',
                image: MEDIA.latest.pelantikan,
            },
            {
                title: 'ヒドマ',
                description: 'ダアワや学び、地域への思いやりを通じて共に奉仕します。',
                image: MEDIA.archive.harlah,
            },
        ],
    },
    categories: {
        heading: 'カテゴリーを探す',
        countSuffix: '件',
        groups: [
            {
                title: 'ニュース',
                count: 183,
                href: '#kabar-terbaru',
                items: ['勉強会・ダアワ', 'ショラワット・文化', '組織活動', '教育・研修', '交流・協力', 'お知らせ'],
            },
            {
                title: '記事',
                count: 28,
                href: '#tulisan-sebelumnya',
                items: ['オピニオン・エッセイ', 'イスラム研究'],
            },
            {
                title: '機関・傘下組織',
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
                title: 'PCINU大阪の活動',
                count: 40,
                href: '#kegiatan-osaka',
                items: [
                    '勉強会・ダアワ',
                    'ショラワット・文化',
                    '組織活動',
                    '地域の交流',
                ],
            },
        ],
    },
    archive: {
        eyebrow: 'おすすめの読みもの',
        heading: '知恵とふりかえり',
        subtitle: '大阪におけるナフドリインの実践や暮らし、価値観を伝える記事を紹介します。',
        allCategoriesLabel: 'すべてのテーマ',
        emptySearch: '検索キーワードに一致する記事が見つかりませんでした。',
        items: [
            {
                title: '大阪のナフドリイン家庭と環境を守る取り組み',
                excerpt: '日々の環境への配慮は、大阪のムスリム家庭と地域における奉仕の心につながります。',
                date: '2026-10-31',
                category: '教育・研修',
                image: MEDIA.archive.mottainai,
            },
            {
                title: '大阪の日常で生かすプサントレンの礼儀',
                excerpt: '大阪で暮らすナフドリインの仲間が、礼節や規律を日常に生かすことについて考えます。',
                date: '2026-10-23',
                category: 'オピニオン・エッセイ',
                image: MEDIA.heroSlides[0],
            },
            {
                title: '忍耐と誠実さ：大阪で生きるプサントレンの価値',
                excerpt: '大阪の地域社会で、忍耐と誠実さ、アフルッスンナ・ワル・ジャマーアの価値の接点を見つめます。',
                date: '2026-10-21',
                category: 'オピニオン・エッセイ',
                image: MEDIA.heroSlides[1],
            },
            {
                title: '大阪の共同体を支えるナフドリイン女性たちの物語',
                excerpt: '家族や仕事、地域のつながりを大切にするナフドリイン女性たちの歩みを紹介します。',
                date: '2026-10-21',
                category: '教育・研修',
                image: MEDIA.archive.monogatari,
            },
            {
                title: 'PCINU大阪、地域への奉仕と組織の成長を継続',
                excerpt: '仲間との絆を大切にしながら、大阪のナフドリインのための宗教・社会・文化活動に取り組みます。',
                date: '2026-10-20',
                category: '組織活動',
                image: MEDIA.latest.pelantikan,
            },
            {
                title: '大阪のナフドリインが大切にする家族と地域のつながり',
                excerpt: '支え合う家族と地域への思いやりは、大阪の共同体にとって大切な価値です。',
                date: '2026-10-12',
                category: '組織活動',
                image: MEDIA.archive.harlah,
            },
        ],
    },
    footer: {
        followHeading: 'フォローする',
        linksHeading: 'リンク',
        photoCreditsLabel: '写真クレジット',
        socials: [
            { label: 'Facebook', href: 'https://www.facebook.com/official.pcinujepang' },
            { label: 'Instagram', href: 'https://www.instagram.com/pcinujepang/' },
        ],
        linksColA: [
            { label: '私たちについて', href: '#tentang-osaka' },
            { label: '記事', href: '#tulisan-sebelumnya' },
            { label: '大阪の活動', href: '#kegiatan-osaka' },
        ],
        linksColB: [
            { label: 'ニュース', href: '#kabar-terbaru' },
            { label: '機関・傘下組織', href: '#jelajahi-kategori' },
            { label: '検索', href: '#cari-header' },
        ],
        copyrightLeft: '© 2026 PCINU Osaka',
        copyrightRight: '伝統を守り、地域の絆を深める',
    },
};

export default ja;
