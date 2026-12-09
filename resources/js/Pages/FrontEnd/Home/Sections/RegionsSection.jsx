import { useState } from 'react';
import { useLanguage } from '@/Contexts/LanguageContext';
import { FALLBACK_IMAGE } from '@/Data/media';
import { ArrowRightIconFront } from '@/Icons';

export default function RegionsSection() {
    const { copy } = useLanguage();
    const activities = copy.regions.items;
    const [activeId, setActiveId] = useState(activities[0]?.id);
    const activeActivity =
        activities.find((activity) => activity.id === activeId) ?? activities[0];

    return (
        <section id="kegiatan-osaka" className="pcinu-home-section">
            <div className="pcinu-container">
                <div className="mb-9 grid items-end gap-4 lg:grid-cols-12" data-animate>
                    <div className="lg:col-span-7">
                        <p className="pcinu-eyebrow">{copy.brand.name}</p>
                        <h2 className="pcinu-section-title mt-3 text-[var(--surface-text)]">
                            {copy.regions.heading}
                        </h2>
                    </div>
                    <p className="pcinu-body-lg m-0 text-[var(--surface-text-muted)] lg:col-span-5">
                        {copy.regions.subtitle}
                    </p>
                </div>

                <div className="grid items-stretch gap-6 lg:grid-cols-12" data-animate>
                    {activeActivity && (
                        <article className="pcinu-activity-feature lg:col-span-5">
                            <img
                                src={activeActivity.image}
                                alt={activeActivity.latestTitle}
                                onError={(event) => {
                                    event.currentTarget.src = FALLBACK_IMAGE;
                                }}
                            />
                            <div className="pcinu-activity-feature-content">
                                <span className="pcinu-meta font-bold uppercase tracking-[0.16em] text-[#F0D47E]">
                                    {activeActivity.name}
                                </span>
                                <h3 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl">
                                    {activeActivity.latestTitle}
                                </h3>
                            </div>
                        </article>
                    )}

                    <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                        {activities.map((activity, index) => {
                            const isActive = activity.id === activeActivity?.id;

                            return (
                                <button
                                    key={activity.id}
                                    type="button"
                                    onClick={() => setActiveId(activity.id)}
                                    onMouseEnter={() => setActiveId(activity.id)}
                                    aria-pressed={isActive}
                                    className="pcinu-activity-option"
                                >
                                    <span className="text-xs font-extrabold tracking-[0.18em] text-[var(--link-green)]">
                                        0{index + 1}
                                    </span>
                                    <span className="mt-5 block">
                                        <span className="block text-base font-extrabold">
                                            {activity.name}
                                        </span>
                                        <span className="mt-1.5 block text-sm leading-relaxed text-[var(--surface-text-muted)]">
                                            {activity.latestTitle}
                                        </span>
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <a
                    href="#silaturahmi"
                    className="pcinu-editorial-link mt-7"
                    data-animate
                >
                    <span>{copy.regions.moreLink}</span>
                    <ArrowRightIconFront className="h-4 w-4" />
                </a>
            </div>
        </section>
    );
}
