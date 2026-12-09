import { useLanguage } from '@/Contexts/LanguageContext';
import { FALLBACK_IMAGE } from '@/Data/media';
import { ArrowRightIcon } from '@/Icons';
import { formatDate } from '@/Utils/formatters';

export default function NewsSection() {
    const { locale, copy } = useLanguage();
    const { featured, items } = copy.latestNews;

    return (
        <section id="kabar-terbaru" className="pcinu-home-section">
            <div className="pcinu-container">
                <h2 className="pcinu-section-title text-[#14231B] dark:text-white" data-animate>
                    {copy.latestNews.heading}
                </h2>

                {/* 12-Col Asymmetric Split: 7 Cols Featured (4:3) + 5 Cols 3 Stacked Compact Cards */}
                <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12" data-animate>
                    {/* Featured Photo Overlay Card */}
                    <article className="pcinu-sharp-card group relative overflow-hidden bg-[#14231B] lg:col-span-7">
                        <a href="#tulisan-sebelumnya" className="block aspect-[4/3] w-full overflow-hidden">
                            <img
                                src={featured.image}
                                alt={featured.title}
                                onError={(e) => {
                                    e.currentTarget.src = FALLBACK_IMAGE;
                                }}
                                className="pcinu-card-media h-full w-full object-cover"
                            />
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-gradient-to-t from-[#0A120E]/90 via-[#0A120E]/35 to-transparent"
                            />
                            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                                <p className="pcinu-meta text-[#D5E8DA]">
                                    {formatDate(featured.date, locale)} · {featured.category}
                                </p>
                                <h3 className="pcinu-heading-sm mt-2 text-white group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
                                    {featured.title}
                                </h3>
                            </div>
                        </a>
                    </article>

                    {/* 3 Stacked Compact Horizontal Cards */}
                    <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                        {items.map((item) => (
                            <article
                                key={item.title}
                                className="pcinu-sharp-card group grid grid-cols-12 items-start gap-4 border-b border-[#6B756E]/25 pb-6 last:border-b-0 last:pb-0"
                            >
                                <a
                                    href="#tulisan-sebelumnya"
                                    className="col-span-4 block aspect-[3/2] overflow-hidden bg-[#14231B]"
                                >
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        onError={(e) => {
                                            e.currentTarget.src = FALLBACK_IMAGE;
                                        }}
                                        className="pcinu-card-media h-full w-full object-cover"
                                    />
                                </a>

                                <div className="col-span-8">
                                    <h3 className="pcinu-heading-xs text-[#14231B] dark:text-white">
                                        <a
                                            href="#tulisan-sebelumnya"
                                            className="hover:text-[#006838] hover:underline hover:decoration-2 hover:underline-offset-4 dark:hover:text-[#E4C05E]"
                                        >
                                            {item.title}
                                        </a>
                                    </h3>
                                    <p className="pcinu-meta mt-2 text-[#4F5C54] dark:text-[#D5E8DA]">
                                        {formatDate(item.date, locale)} · {item.category}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                <div className="mt-8" data-animate>
                    <a href="#tulisan-sebelumnya" className="pcinu-editorial-link">
                        <span>{copy.latestNews.moreLink}</span>
                        <ArrowRightIcon className="h-4 w-4" />
                    </a>
                </div>
            </div>
        </section>
    );
}
