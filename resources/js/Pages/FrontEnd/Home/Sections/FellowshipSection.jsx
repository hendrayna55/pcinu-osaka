import { useLanguage } from '@/Contexts/LanguageContext';
import { FALLBACK_IMAGE } from '@/Data/media';

export default function FellowshipSection() {
    const { copy } = useLanguage();
    const { eyebrow, heading, subtitle, items } = copy.fellowship;

    return (
        <section id="silaturahmi" className="pcinu-home-section pb-16 lg:pb-20">
            <div className="pcinu-container">
                <div className="mb-9 grid items-end gap-5 lg:grid-cols-12" data-animate>
                    <div className="lg:col-span-7">
                        <p className="pcinu-eyebrow">{eyebrow}</p>
                        <h2 className="pcinu-section-title mt-3 text-[var(--surface-text)]">
                            {heading}
                        </h2>
                    </div>
                    <p className="pcinu-body-lg m-0 text-[var(--surface-text-muted)] lg:col-span-5">
                        {subtitle}
                    </p>
                </div>

                <div className="grid gap-5 md:grid-cols-3" data-animate>
                    {items.map((item, index) => (
                        <article key={item.title} className="pcinu-value-card">
                            <div className="relative aspect-[16/10] overflow-hidden bg-[var(--surface-sunken)]">
                                <img
                                    src={item.image}
                                    alt=""
                                    onError={(event) => {
                                        event.currentTarget.src = FALLBACK_IMAGE;
                                    }}
                                    className="h-full w-full object-cover"
                                />
                                <span className="absolute left-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-[#0D2319]/70 text-sm font-extrabold text-white backdrop-blur">
                                    0{index + 1}
                                </span>
                            </div>
                            <div className="p-5 sm:p-6">
                                <h3 className="pcinu-heading-sm text-[var(--surface-text)]">
                                    {item.title}
                                </h3>
                                <p className="mt-3 text-sm leading-relaxed text-[var(--surface-text-muted)]">
                                    {item.description}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
