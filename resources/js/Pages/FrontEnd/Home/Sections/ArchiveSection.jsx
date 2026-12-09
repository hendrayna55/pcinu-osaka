import { useEffect, useMemo, useState } from 'react';
import { useLanguage } from '@/Contexts/LanguageContext';
import { FALLBACK_IMAGE } from '@/Data/media';

export default function ArchiveSection({ searchQuery = '', onClearSearch }) {
    const { locale, copy } = useLanguage();
    const [activeCategory, setActiveCategory] = useState('');
    const categories = useMemo(
        () => [...new Set(copy.archive.items.map((item) => item.category))],
        [copy.archive.items],
    );

    useEffect(() => {
        setActiveCategory('');
    }, [locale]);

    const filteredItems = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        return copy.archive.items.filter((item) => {
            const matchesQuery =
                !query ||
                item.title.toLowerCase().includes(query) ||
                item.excerpt.toLowerCase().includes(query) ||
                item.category.toLowerCase().includes(query);
            const matchesCategory =
                !activeCategory || item.category === activeCategory;

            return matchesQuery && matchesCategory;
        });
    }, [activeCategory, copy.archive.items, searchQuery]);

    return (
        <section
            id="tulisan-sebelumnya"
            className="pcinu-home-section bg-[var(--surface-card)] pb-16 lg:pb-20"
        >
            <div className="pcinu-container">
                <div className="grid items-end gap-5 lg:grid-cols-12" data-animate>
                    <div className="lg:col-span-8">
                        <p className="pcinu-eyebrow">{copy.archive.eyebrow}</p>
                        <h2 className="pcinu-section-title mt-3 text-[var(--surface-text)]">
                            {copy.archive.heading}
                        </h2>
                        <p className="pcinu-body-lg mt-4 max-w-2xl text-[var(--surface-text-muted)]">
                            {copy.archive.subtitle}
                        </p>
                    </div>
                    {searchQuery.trim() && (
                        <button
                            type="button"
                            onClick={onClearSearch}
                            className="pcinu-filter-chip justify-self-start lg:col-span-4 lg:justify-self-end"
                        >
                            {copy.nav.clearSearch}: &ldquo;{searchQuery}&rdquo;
                        </button>
                    )}
                </div>

                <div
                    className="mt-8 flex flex-wrap gap-2"
                    role="group"
                    aria-label={copy.archive.allCategoriesLabel}
                >
                    <button
                        type="button"
                        onClick={() => setActiveCategory('')}
                        aria-pressed={!activeCategory}
                        className="pcinu-filter-chip"
                    >
                        {copy.archive.allCategoriesLabel}
                    </button>
                    {categories.map((category) => (
                        <button
                            key={category}
                            type="button"
                            onClick={() => setActiveCategory(category)}
                            aria-pressed={activeCategory === category}
                            className="pcinu-filter-chip"
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {filteredItems.length === 0 ? (
                    <div className="mt-8 rounded-3xl bg-[var(--surface-sunken)] p-8 text-center text-[var(--surface-text-muted)]">
                        <p className="pcinu-body-lg">{copy.archive.emptySearch}</p>
                    </div>
                ) : (
                    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredItems.map((item) => (
                            <article
                                key={item.title}
                                className="pcinu-reading-card"
                                data-animate
                            >
                                <div className="aspect-[16/10] overflow-hidden bg-[var(--surface-sunken)]">
                                    <img
                                        src={item.image}
                                        alt=""
                                        onError={(event) => {
                                            event.currentTarget.src = FALLBACK_IMAGE;
                                        }}
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                                <div className="p-5 sm:p-6">
                                    <span className="inline-flex rounded-full bg-[var(--surface-sunken)] px-3 py-1 text-xs font-bold text-[var(--link-green)]">
                                        {item.category}
                                    </span>
                                    <h3 className="mt-4 text-lg font-extrabold leading-snug text-[var(--surface-text)]">
                                        {item.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-relaxed text-[var(--surface-text-muted)]">
                                        {item.excerpt}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
