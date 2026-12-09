import { useLanguage } from '@/Contexts/LanguageContext';
import { FALLBACK_IMAGE } from '@/Data/media';

export default function TriptychSection() {
    const { copy } = useLanguage();
    const { heading, subtitle, photos } = copy.triptych;

    return (
        <section className="pcinu-home-section">
            <div className="pcinu-container">
                <div className="mx-auto max-w-3xl text-center" data-animate>
                    <h2 className="pcinu-section-title text-[#14231B] dark:text-white">
                        {heading}
                    </h2>
                    <p className="pcinu-body-lg mt-4 text-[#4F5C54] dark:text-[#D5E8DA]">
                        {subtitle}
                    </p>
                </div>

                {/* 3-Photo Horizontal Triptych: Center Photo Taller & Larger */}
                <div
                    className="mt-12 grid grid-cols-1 items-center gap-6 md:grid-cols-12"
                    data-animate
                >
                    <a
                        href="#mwcinu"
                        className="pcinu-sharp-card block overflow-hidden bg-[#14231B] md:col-span-3"
                    >
                        <img
                            src={photos[0]?.image}
                            alt={photos[0]?.alt}
                            onError={(e) => {
                                e.currentTarget.src = FALLBACK_IMAGE;
                            }}
                            className="pcinu-card-media aspect-[4/3] w-full object-cover md:aspect-[4/5]"
                        />
                    </a>

                    <a
                        href="#mwcinu"
                        className="pcinu-sharp-card block overflow-hidden bg-[#14231B] md:col-span-6"
                    >
                        <img
                            src={photos[1]?.image}
                            alt={photos[1]?.alt}
                            onError={(e) => {
                                e.currentTarget.src = FALLBACK_IMAGE;
                            }}
                            className="pcinu-card-media aspect-[4/3] w-full object-cover md:aspect-[16/11]"
                        />
                    </a>

                    <a
                        href="#mwcinu"
                        className="pcinu-sharp-card block overflow-hidden bg-[#14231B] md:col-span-3"
                    >
                        <img
                            src={photos[2]?.image}
                            alt={photos[2]?.alt}
                            onError={(e) => {
                                e.currentTarget.src = FALLBACK_IMAGE;
                            }}
                            className="pcinu-card-media aspect-[4/3] w-full object-cover md:aspect-[4/5]"
                        />
                    </a>
                </div>
            </div>
        </section>
    );
}
