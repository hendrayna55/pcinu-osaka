import { useState } from 'react';
import { useLanguage } from '@/Contexts/LanguageContext';
import {
    ChevronDownIconFront,
    CloseIconFront,
    MenuIcon,
    PcinuEmblem,
    SearchIcon,
} from '@/Icons';

export default function Navigation({
    searchQuery = '',
    onSearchChange,
    onSearchSubmit,
}) {
    const { locale, setLocale, locales, copy } = useLanguage();
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleFormSubmit = (event) => {
        event.preventDefault();
        onSearchSubmit?.(searchQuery);
        const archiveSection = document.getElementById('tulisan-sebelumnya');
        if (archiveSection) {
            archiveSection.scrollIntoView({ behavior: 'smooth' });
        }
        setMobileOpen(false);
    };

    return (
        <header className="site-header">
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-[#00471F] focus:outline-none"
            >
                {copy.nav.skipToContent}
            </a>

            <div className="pcinu-container py-5">
                {/* Baris 1: Brand + Search & Language Switcher */}
                <div className="flex items-center justify-between gap-4">
                    <a
                        href="#beranda"
                        className="inline-flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E4C05E]"
                    >
                        <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white p-1">
                            {/* <PcinuEmblem className="h-9 w-9" /> */}
                            <img src="/website-resource/images/nu-logo.svg" alt="PCINU Emblem" className="w-60" />
                        </span>
                        <span className="leading-tight">
                            <span className="block text-[17px] font-extrabold tracking-tight text-white">
                                {copy.brand.name}
                            </span>
                            <span className="hidden text-[12px] font-medium text-white/85 sm:block">
                                {copy.brand.subtitle}
                            </span>
                        </span>
                    </a>

                    {/* Pencarian + Bahasa (Desktop) */}
                    <div className="hidden items-center gap-3 lg:flex">
                        <form onSubmit={handleFormSubmit} className="flex items-center">
                            <label htmlFor="cari-header" className="sr-only">
                                {copy.nav.searchPlaceholder}
                            </label>
                            <input
                                id="cari-header"
                                type="search"
                                value={searchQuery}
                                onChange={(e) => onSearchChange?.(e.target.value)}
                                placeholder={copy.nav.searchPlaceholder}
                                className="pcinu-search-input w-56 xl:w-64"
                            />
                            <button type="submit" className="pcinu-search-button">
                                <SearchIcon className="h-4 w-4" />
                                <span>{copy.nav.searchButton}</span>
                            </button>
                        </form>

                        <div
                            className="inline-flex h-[44px] items-center rounded-full border border-white/35 bg-[#14231B]/60 p-1 backdrop-blur-sm"
                            role="group"
                            aria-label="Language switcher"
                        >
                            {locales.map((item) => {
                                const active = locale === item.code;
                                return (
                                    <button
                                        key={item.code}
                                        type="button"
                                        onClick={() => setLocale(item.code)}
                                        aria-pressed={active}
                                        className={`h-8 rounded-full px-2.5 text-[12px] font-bold transition-colors ${active
                                                ? 'bg-white text-[#00471F]'
                                                : 'text-white/85 hover:text-white'
                                            }`}
                                    >
                                        {item.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Kontrol Mobile */}
                    <div className="flex items-center gap-2 lg:hidden">
                        <div className="inline-flex items-center rounded-full border border-white/35 bg-[#14231B]/60 p-0.5">
                            {locales.map((item) => {
                                const active = locale === item.code;
                                return (
                                    <button
                                        key={item.code}
                                        type="button"
                                        onClick={() => setLocale(item.code)}
                                        aria-pressed={active}
                                        className={`h-8 rounded-full px-2 text-[11px] font-bold ${active
                                                ? 'bg-white text-[#00471F]'
                                                : 'text-white/85'
                                            }`}
                                    >
                                        {item.label}
                                    </button>
                                );
                            })}
                        </div>

                        <button
                            type="button"
                            onClick={() => setMobileOpen((prev) => !prev)}
                            aria-expanded={mobileOpen}
                            aria-label={copy.nav.menuToggleLabel}
                            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-[#14231B]/60 text-white"
                        >
                            {mobileOpen ? <CloseIconFront /> : <MenuIcon />}
                        </button>
                    </div>
                </div>

                {/* Baris 2: Menu Utama Desktop */}
                <nav
                    aria-label="Menu utama"
                    className="mt-3 hidden items-center gap-7 lg:flex"
                >
                    {copy.nav.items.map((item) => (
                        <div key={item.id} className="group relative">
                            <a
                                href={item.href}
                                data-active={item.active ? 'true' : 'false'}
                                className="pcinu-nav-link"
                            >
                                <span>{item.label}</span>
                                {item.children?.length > 0 && (
                                    <ChevronDownIconFront className="pcinu-nav-chevron h-3.5 w-3.5 opacity-90" />
                                )}
                            </a>

                            {item.children?.length > 0 && (
                                <div
                                    className={`invisible absolute left-0 top-full z-40 border border-[#6B756E]/25 bg-white p-3 text-[#14231B] opacity-0 transition-opacity duration-150 group-hover:visible group-hover:opacity-100 ${item.columns === 2
                                            ? 'w-[420px]'
                                            : 'w-[240px]'
                                        }`}
                                >
                                    <ul
                                        className={
                                            item.columns === 2
                                                ? 'grid grid-cols-2 gap-x-4 gap-y-1'
                                                : 'space-y-1'
                                        }
                                    >
                                        {item.children.map((sub) => (
                                            <li key={sub}>
                                                <a
                                                    href={item.href}
                                                    className="block px-2.5 py-1.5 text-[14px] font-medium text-[#14231B] transition-colors hover:bg-[#e5eae3] hover:text-[#006838]"
                                                >
                                                    {sub}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    ))}
                </nav>
            </div>

            {/* Menu Seluler */}
            {mobileOpen && (
                <div className="border-t border-white/15 bg-[#14231B] px-5 py-6 text-white lg:hidden">
                    <form onSubmit={handleFormSubmit} className="mb-5 flex items-center">
                        <label htmlFor="cari-mobile" className="sr-only">
                            {copy.nav.searchPlaceholder}
                        </label>
                        <input
                            id="cari-mobile"
                            type="search"
                            value={searchQuery}
                            onChange={(e) => onSearchChange?.(e.target.value)}
                            placeholder={copy.nav.searchPlaceholder}
                            className="pcinu-search-input w-full"
                        />
                        <button type="submit" className="pcinu-search-button shrink-0">
                            <SearchIcon className="h-4 w-4" />
                            <span>{copy.nav.searchButton}</span>
                        </button>
                    </form>

                    <nav aria-label="Menu seluler" className="flex flex-col">
                        {copy.nav.items.map((item) => (
                            <a
                                key={item.id}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className="flex min-h-[48px] items-center justify-between border-b border-white/15 py-2 text-[17px] font-medium text-white hover:text-[#E4C05E]"
                            >
                                <span>{item.label}</span>
                                {item.children?.length > 0 && (
                                    <span className="text-xs text-[#D5E8DA]">
                                        {item.children.length}
                                    </span>
                                )}
                            </a>
                        ))}
                    </nav>
                </div>
            )}
        </header>
    );
}
