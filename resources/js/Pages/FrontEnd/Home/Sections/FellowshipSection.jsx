import { useLanguage } from '@/Contexts/LanguageContext';
import { FALLBACK_IMAGE } from '@/Data/media';
import { ArrowRightIcon } from '@/Icons';
import { formatDate } from '@/Utils/formatters';

export default function FellowshipSection() {
    const { locale, copy } = useLanguage();
    const { heading, subtitle, moreLink, items } = copy.fellowship;

    const first = items[0];
    const second = items[1];
    const third = items[2];

    return (
        <section id="silaturahmi" className="pcinu-home-section">
            <div className="pcinu-container">
                {/* Baris Atas Staggered: Intro Kiri + Kartu Landscape Kanan */}
                <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12" data-animate>
                    <div className="lg:col-span-5">
                        <h2 className="pcinu-section-title text-[#14231B] dark:text-white">
                            {heading}
                        </h2>
                        <p className="pcinu-body-lg mt-4 max-w-md text-[#4F5C54] dark:text-[#D5E8DA]">
                            {subtitle}
                        </p>
                        <div className="mt-6">
                            <a href="#tulisan-sebelumnya" className="pcinu-editorial-link">
                                <span>{moreLink}</span>
                                <ArrowRightIcon className="h-4 w-4" />
                            </a>
                        </div>
                    </div>

                    {first && (
                        <article className="pcinu-sharp-card group lg:col-span-7">
                            <a href="#tulisan-sebelumnya" className="block overflow-hidden bg-[#14231B]">
                                <img
                                    src={first.image}
                                    alt={first.title}
                                    onError={(e) => {
                                        e.currentTarget.src = FALLBACK_IMAGE;
                                    }}
                                    className="pcinu-card-media aspect-[16/10] w-full object-cover"
                                />
                            </a>
                            <h3 className="pcinu-heading-sm mt-4 text-[#14231B] dark:text-white">
                                <a
                                    href="#tulisan-sebelumnya"
                                    className="hover:text-[#006838] hover:underline hover:decoration-2 hover:underline-offset-4 dark:hover:text-[#E4C05E]"
                                >
                                    {first.title}
                                </a>
                            </h3>
                            <p className="pcinu-meta mt-2 text-[#4F5C54] dark:text-[#D5E8DA]">
                                {formatDate(first.date, locale)}
                            </p>
                        </article>
                    )}
                </div>

                {/* Baris Bawah Staggered: Portrait Kiri + Square Kanan */}
                <div
                    className="mt-12 grid grid-cols-1 items-start gap-10 lg:mt-16 lg:grid-cols-12"
                    data-animate
                >
                    {second && (
                        <article className="pcinu-sharp-card group lg:col-span-5">
                            <a href="#tulisan-sebelumnya" className="block overflow-hidden bg-[#14231B]">
                                <img
                                    src={second.image}
                                    alt={second.title}
                                    onError={(e) => {
                                        e.currentTarget.src = FALLBACK_IMAGE;
                                    }}
                                    className="pcinu-card-media aspect-[4/5] w-full object-cover"
                                />
                            </a>
                            <h3 className="pcinu-heading-sm mt-4 text-[#14231B] dark:text-white">
                                <a
                                    href="#tulisan-sebelumnya"
                                    className="hover:text-[#006838] hover:underline hover:decoration-2 hover:underline-offset-4 dark:hover:text-[#E4C05E]"
                                >
                                    {second.title}
                                </a>
                            </h3>
                            <p className="pcinu-meta mt-2 text-[#4F5C54] dark:text-[#D5E8DA]">
                                {formatDate(second.date, locale)}
                            </p>
                        </article>
                    )}

                    {third && (
                        <article className="pcinu-sharp-card group lg:col-span-6 lg:col-start-7 lg:mt-16">
                            <a href="#tulisan-sebelumnya" className="block overflow-hidden bg-[#14231B]">
                                <img
                                    src={third.image}
                                    alt={third.title}
                                    onError={(e) => {
                                        e.currentTarget.src = FALLBACK_IMAGE;
                                    }}
                                    className="pcinu-card-media aspect-[4/3] w-full object-cover sm:aspect-square"
                                />
                            </a>
                            <h3 className="pcinu-heading-sm mt-4 text-[#14231B] dark:text-white">
                                <a
                                    href="#tulisan-sebelumnya"
                                    className="hover:text-[#006838] hover:underline hover:decoration-2 hover:underline-offset-4 dark:hover:text-[#E4C05E]"
                                >
                                    {third.title}
                                </a>
                            </h3>
                            <p className="pcinu-meta mt-2 text-[#4F5C54] dark:text-[#D5E8DA]">
                                {formatDate(third.date, locale)}
                            </p>
                        </article>
                    )}
                </div>
            </div>
        </section>
    );
}
