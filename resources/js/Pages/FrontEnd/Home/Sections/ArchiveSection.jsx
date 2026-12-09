import { useMemo, useState } from 'react';
import { useLanguage } from '@/Contexts/LanguageContext';
import { FALLBACK_IMAGE } from '@/Data/media';
import { formatDate } from '@/Utils/formatters';

export default function ArchiveSection({ searchQuery = '', onClearSearch }) {
    const { locale, copy } = useLanguage();
    const [currentPage, setCurrentPage] = useState(1);

    const filteredItems = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return copy.archive.items;

        return copy.archive.items.filter(
            (item) =>
                item.title.toLowerCase().includes(q) ||
                item.excerpt.toLowerCase().includes(q) ||
                item.category.toLowerCase().includes(q),
        );
    }, [copy.archive.items, searchQuery]);

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    return (
        <section id="tulisan-sebelumnya" className="pcinu-home-section">
            <div className="pcinu-container">
                <div className="flex flex-wrap items-end justify-between gap-4" data-animate>
                    <h2 className="pcinu-section-title text-[#14231B] dark:text-white">
                        {copy.archive.heading}
                    </h2>

                    {searchQuery.trim() !== '' && (
                        <button
                            type="button"
                            onClick={onClearSearch}
                            className="min-h-[44px] rounded-full border border-[#6B756E] px-5 py-2 text-[14px] font-semibold text-[#14231B] hover:bg-[#e5eae3] dark:text-white dark:hover:bg-[#18261e]"
                        >
                            {copy.nav.clearSearch}: &ldquo;{searchQuery}&rdquo;
                        </button>
                    )}
                </div>

                {filteredItems.length === 0 ? (
                    <div className="mt-10 bg-[#e5eae3] p-8 text-center text-[#14231B] dark:bg-[#18261e] dark:text-[#D5E8DA]">
                        <p className="pcinu-body-lg">{copy.archive.emptySearch}</p>
                    </div>
                ) : (
                    <div className="mt-10 divide-y divide-[#6B756E]/25 border-t border-[#6B756E]/25">
                        {filteredItems.map((item) => (
                            <article
                                key={item.title}
                                className="pcinu-sharp-card group grid grid-cols-1 items-start gap-6 py-8 md:grid-cols-12"
                                data-animate
                            >
                                <div className="md:col-span-8 lg:col-span-9">
                                    <h3 className="pcinu-heading-sm text-[#14231B] dark:text-white">
                                        <a
                                            href="#tulisan-sebelumnya"
                                            className="hover:text-[#006838] hover:underline hover:decoration-2 hover:underline-offset-4 dark:hover:text-[#E4C05E]"
                                        >
                                            {item.title}
                                        </a>
                                    </h3>

                                    <p className="pcinu-body-lg mt-3 line-clamp-2 max-w-3xl text-[#4F5C54] dark:text-[#D5E8DA]">
                                        {item.excerpt}
                                    </p>

                                    <p className="pcinu-meta mt-3 text-[#4F5C54] dark:text-[#D5E8DA]">
                                        {formatDate(item.date, locale)} · {item.category}
                                    </p>
                                </div>

                                <a
                                    href="#tulisan-sebelumnya"
                                    className="block aspect-[3/2] overflow-hidden bg-[#14231B] md:col-span-4 lg:col-span-3"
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
                            </article>
                        ))}
                    </div>
                )}

                {/* Pagination Sesuai pcinujepang.org */}
                <nav
                    aria-label="Halaman"
                    className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:justify-start"
                    data-animate
                >
                    <button
                        type="button"
                        disabled={currentPage === 1}
                        onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                        className="inline-flex h-11 items-center rounded-full bg-[#e5eae3] px-5 text-[15px] font-semibold text-[#14231B] transition-opacity disabled:cursor-not-allowed disabled:opacity-45 dark:bg-[#18261e] dark:text-[#D5E8DA]"
                    >
                        {copy.archive.previousLabel}
                    </button>

                    {[1, 2].map((page) => {
                        const isActive = currentPage === page;
                        return (
                            <button
                                key={page}
                                type="button"
                                onClick={() => handlePageChange(page)}
                                aria-current={isActive ? 'page' : undefined}
                                className={`inline-flex h-11 w-11 items-center justify-center rounded-full text-[15px] font-bold transition-colors ${
                                    isActive
                                        ? 'bg-[#006838] text-white'
                                        : 'bg-[#e5eae3] text-[#14231B] hover:bg-[#d5ded2] dark:bg-[#18261e] dark:text-white'
                                }`}
                            >
                                {page}
                            </button>
                        );
                    })}

                    <span className="px-2 text-[15px] text-[#4F5C54] dark:text-[#D5E8DA]">
                        ...
                    </span>

                    <button
                        type="button"
                        onClick={() => handlePageChange(copy.archive.totalPagesLabel)}
                        aria-current={
                            currentPage === copy.archive.totalPagesLabel
                                ? 'page'
                                : undefined
                        }
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-full text-[15px] font-bold transition-colors ${
                            currentPage === copy.archive.totalPagesLabel
                                ? 'bg-[#006838] text-white'
                                : 'bg-[#e5eae3] text-[#14231B] hover:bg-[#d5ded2] dark:bg-[#18261e] dark:text-white'
                        }`}
                    >
                        {copy.archive.totalPagesLabel}
                    </button>

                    <button
                        type="button"
                        onClick={() => handlePageChange(currentPage === 1 ? 2 : 1)}
                        className="inline-flex h-11 items-center rounded-full bg-[#e5eae3] px-5 text-[15px] font-semibold text-[#14231B] transition-colors hover:bg-[#d5ded2] dark:bg-[#18261e] dark:text-white"
                    >
                        {copy.archive.nextLabel}
                    </button>
                </nav>
            </div>
        </section>
    );
}
