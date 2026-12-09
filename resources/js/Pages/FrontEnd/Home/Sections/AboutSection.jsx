import { useLanguage } from '@/Contexts/LanguageContext';
import { MEDIA } from '@/Data/media';

export default function AboutSection() {
    const { copy } = useLanguage();

    return (
        <section id="tentang-osaka" className="pcinu-home-section">
            <div className="pcinu-container">
                <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14" data-animate>
                    <figure className="pcinu-about-visual relative m-0 overflow-hidden lg:col-span-6">
                        <img
                            src={MEDIA.heroSlides[1]}
                            alt={copy.about.imageAlt}
                            className="h-full min-h-[320px] w-full object-cover sm:min-h-[440px]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A120E]/85 via-transparent to-transparent" />
                        <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white sm:p-8">
                            <span className="text-sm font-semibold tracking-[0.18em]">
                                OSAKA, JAPAN
                            </span>
                            <span aria-hidden="true" className="font-serif text-5xl text-[#E4C05E]">
                                大阪
                            </span>
                        </figcaption>
                    </figure>

                    <div className="lg:col-span-6">
                        <p className="pcinu-eyebrow">{copy.about.eyebrow}</p>
                        <h2 className="pcinu-section-title mt-3 max-w-2xl text-[var(--surface-text)]">
                            {copy.about.title}
                        </h2>
                        <p className="pcinu-body-lg mt-5 max-w-2xl text-[var(--surface-text-muted)]">
                            {copy.about.lead}
                        </p>

                        <div className="mt-7 grid gap-3 sm:grid-cols-3">
                            {copy.about.pillars.map((pillar, index) => (
                                <article
                                    key={pillar.title}
                                    className="pcinu-about-pillar"
                                >
                                    <span className="pcinu-about-pillar-number">
                                        0{index + 1}
                                    </span>
                                    <h3>{pillar.title}</h3>
                                    <p>{pillar.description}</p>
                                </article>
                            ))}
                        </div>

                        <p className="mt-6 border-l-2 border-[#E4C05E] pl-4 text-sm font-semibold leading-relaxed text-[var(--surface-text)]">
                            {copy.about.note}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
