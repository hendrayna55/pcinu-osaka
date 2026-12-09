import { useLanguage } from '@/Contexts/LanguageContext';
import { FALLBACK_IMAGE } from '@/Data/media';
import { ArrowRightIconFront } from '@/Icons';
import { formatDate } from '@/Utils/formatters';

export default function NewsSection() {
    const { locale, copy } = useLanguage();
    const { featured, items } = copy.latestNews;

    return (
        <section id="kabar-terbaru" className="pcinu-home-section pb-16 lg:pb-20">
            <div className="pcinu-container">
                <div className="mb-9 flex flex-wrap items-end justify-between gap-5" data-animate>
                    <div>
                        <p className="pcinu-eyebrow">{copy.latestNews.eyebrow}</p>
                        <h2 className="pcinu-section-title mt-3 text-[var(--surface-text)]">
                            {copy.latestNews.heading}
                        </h2>
                    </div>
                    <a href="#kegiatan-osaka" className="pcinu-editorial-link">
                        <span>{copy.latestNews.moreLink}</span>
                        <ArrowRightIconFront className="h-4 w-4" />
                    </a>
                </div>

                <div className="pcinu-news-layout grid gap-5 lg:grid-cols-12" data-animate>
                    <article className="pcinu-news-feature lg:col-span-7">
                        <div className="pcinu-news-feature-media">
                            <img
                                src={featured.image}
                                alt={featured.title}
                                onError={(e) => {
                                    e.currentTarget.src = FALLBACK_IMAGE;
                                }}
                                className="pcinu-card-media h-full w-full object-cover"
                            />
                            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0A120E]/90 via-[#0A120E]/30 to-transparent" />
                            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                                <p className="pcinu-news-meta">
                                    {formatDate(featured.date, locale)} · {featured.category}
                                </p>
                                <h3 className="pcinu-news-feature-title mt-2">
                                    {featured.title}
                                </h3>
                            </div>
                        </div>
                    </article>

                    <div
                        className="pcinu-news-list grid gap-4 lg:col-span-5 lg:grid-cols-1"
                        style={{ '--news-items-count': items.length || 1 }}
                    >
                        {items.map((item) => (
                            <article
                                key={item.title}
                                className="pcinu-news-item"
                            >
                                <div className="pcinu-news-item-image">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        onError={(e) => {
                                            e.currentTarget.src = FALLBACK_IMAGE;
                                        }}
                                        className="pcinu-card-media h-full w-full object-cover"
                                    />
                                </div>

                                <div className="pcinu-news-item-content">
                                    <p className="pcinu-news-item-meta">
                                        {formatDate(item.date, locale)} · {item.category}
                                    </p>
                                    <h3 className="pcinu-heading-xs text-[var(--surface-text)]">
                                        {item.title}
                                    </h3>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
