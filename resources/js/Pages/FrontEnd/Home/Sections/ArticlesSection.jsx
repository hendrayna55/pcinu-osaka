import { useLanguage } from '@/Contexts/LanguageContext';
import { FALLBACK_IMAGE } from '@/Data/media';
import { ArrowRightIconFront } from '@/Icons';
import { formatDate } from '@/Utils/formatters';

export default function ArticlesSection() {
    const { locale, copy } = useLanguage();

    return (
        <section
            id="artikel"
            className="bg-[#14231B] py-16 text-white dark:bg-[#0A140F] lg:py-20"
        >
            <div className="pcinu-container">
                <div className="pcinu-grid-6 items-end gap-y-6" data-animate>
                    <div className="lg:col-span-4">
                        <p className="text-[14px] font-bold uppercase tracking-widest text-[#E4C05E]">
                            {copy.articles.eyebrow}
                        </p>
                        <h2 className="pcinu-display-xl mt-3 text-white">
                            {copy.articles.title}
                        </h2>
                    </div>

                    <div className="lg:col-span-2">
                        <p className="pcinu-body-lg text-[#D5E8DA]">
                            {copy.articles.subtitle}
                        </p>
                    </div>
                </div>

                <div className="pcinu-grid-6 mt-12 gap-y-8">
                    {copy.articles.items.map((article, idx) => (
                        <article
                            key={article.id}
                            className="pcinu-card flex flex-col border border-[#6B756E] bg-[#006838] text-white lg:col-span-2"
                            data-animate
                        >
                            <div className="relative overflow-hidden bg-[#14231B]">
                                <img
                                    src={article.image}
                                    alt={article.title}
                                    onError={(e) => {
                                        e.currentTarget.src = FALLBACK_IMAGE;
                                    }}
                                    className="aspect-[16/9] w-full object-cover"
                                />
                                <span
                                    className="absolute bottom-0 left-0 px-3 py-1 text-[12px] font-bold uppercase tracking-wider text-[#14231B]"
                                    style={{
                                        backgroundColor:
                                            idx === 2 ? '#8B5E3C' : '#E4C05E',
                                        color: idx === 2 ? '#FFFFFF' : '#14231B',
                                    }}
                                >
                                    {article.rubric}
                                </span>
                            </div>

                            <div className="flex flex-1 flex-col justify-between p-6">
                                <div>
                                    <p className="text-[13px] text-[#D5E8DA]">
                                        {article.author} • {formatDate(article.date, locale)}
                                    </p>
                                    <h3 className="pcinu-heading-sm mt-3 text-white">
                                        {article.title}
                                    </h3>
                                    <p className="pcinu-body-lg mt-3 text-[#D5E8DA]">
                                        {article.excerpt}
                                    </p>
                                </div>

                                <div className="mt-6 border-t border-white/20 pt-4">
                                    <a
                                        href="#lembaga-banom"
                                        className="pcinu-link font-semibold text-white hover:text-[#E4C05E]"
                                    >
                                        <span>{copy.articles.readLabel}</span>
                                        <ArrowRightIconFront className="h-4 w-4" />
                                    </a>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
