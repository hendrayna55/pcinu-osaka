import { useEffect, useState } from 'react';
import { useLanguage } from '@/Contexts/LanguageContext';
import { FALLBACK_IMAGE } from '@/Data/media';

export default function HeroSection() {
    const { copy } = useLanguage();
    const slides = copy.hero.slides ?? [];
    const [activeSlide, setActiveSlide] = useState(0);

    useEffect(() => {
        if (slides.length <= 1) return undefined;

        const timer = window.setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % slides.length);
        }, 6500);

        return () => window.clearInterval(timer);
    }, [slides.length]);

    const currentSlide = slides[activeSlide] ?? slides[0];

    return (
        <section
            id="beranda"
            className="relative isolate grid min-h-[100svh] items-end overflow-hidden bg-[#14231B] text-white"
        >
            {/* Crossfading Slideshow Photos */}
            {slides.map((slide, index) => (
                <figure
                    key={slide.caption}
                    aria-hidden={index !== activeSlide}
                    className={`absolute inset-0 -z-20 m-0 transition-opacity duration-1000 ${
                        index === activeSlide ? 'opacity-100' : 'opacity-0'
                    }`}
                >
                    <img
                        src={slide.image}
                        alt={slide.alt}
                        onError={(e) => {
                            e.currentTarget.src = FALLBACK_IMAGE;
                        }}
                        className="h-full w-full object-cover"
                    />
                </figure>
            ))}

            {/* Dark Gradient Scrim */}
            <div
                aria-hidden="true"
                className="pcinu-hero-overlay absolute inset-0 -z-10"
            />

            <div className="pcinu-container pb-12 pt-40 lg:pb-16">
                <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                    <div className="max-w-3xl">
                        <h1 id="judul" className="pcinu-hero-title text-white">
                            {copy.hero.headline}
                        </h1>

                        <p className="mt-5 max-w-2xl text-[18px] leading-relaxed text-white/95 sm:text-[21px]">
                            {copy.hero.tagline}
                        </p>

                        <div className="mt-8 flex flex-wrap items-center gap-7">
                            <a href="#kabar-terbaru" className="pcinu-btn-primary">
                                {copy.hero.primaryCta}
                            </a>

                            <a
                                href="#jelajahi-kategori"
                                className="inline-flex min-h-[48px] items-center text-[17px] font-bold text-white underline decoration-2 underline-offset-[0.25em] transition-colors hover:text-[#E4C05E]"
                            >
                                {copy.hero.secondaryCta}
                            </a>
                        </div>
                    </div>

                    {currentSlide?.caption && (
                        <p className="max-w-xs text-[13px] leading-snug text-white/80 lg:text-right">
                            {currentSlide.caption}
                        </p>
                    )}
                </div>
            </div>
        </section>
    );
}
