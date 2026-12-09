import { useState } from 'react';
import { useLanguage } from '@/Contexts/LanguageContext';
import { FALLBACK_IMAGE } from '@/Data/media';
import { ArrowRightIcon } from '@/Icons';

export default function RegionsSection() {
    const { copy } = useLanguage();
    const regions = copy.regions.items;
    const defaultRegion =
        regions.find((item) => item.id === 'osaka') ?? regions[0];
    const [activeRegionId, setActiveRegionId] = useState(defaultRegion?.id);

    const activeRegion =
        regions.find((item) => item.id === activeRegionId) ?? defaultRegion;

    return (
        <section id="mwcinu" className="pcinu-home-section">
            <div className="pcinu-container">
                <h2
                    className="pcinu-section-title max-w-md text-[#14231B] dark:text-white"
                    data-animate
                >
                    {copy.regions.heading}
                </h2>

                <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12" data-animate>
                    {/* Kolom Kiri: Foto Unggulan MWCINU Aktif + Tautan */}
                    <div className="lg:col-span-5">
                        {activeRegion && (
                            <div className="pcinu-sharp-card">
                                <div className="overflow-hidden bg-[#14231B]">
                                    <img
                                        src={activeRegion.image}
                                        alt={activeRegion.latestTitle}
                                        onError={(e) => {
                                            e.currentTarget.src = FALLBACK_IMAGE;
                                        }}
                                        className="pcinu-card-media aspect-[4/3] w-full object-cover"
                                    />
                                </div>

                                <div className="mt-4">
                                    <a
                                        href="#tulisan-sebelumnya"
                                        className="pcinu-editorial-link !text-[17px]"
                                    >
                                        {activeRegion.latestTitle}
                                    </a>
                                </div>
                            </div>
                        )}

                        <div className="mt-8">
                            <a href="#jelajahi-kategori" className="pcinu-editorial-link">
                                <span>{copy.regions.moreLink}</span>
                                <ArrowRightIcon className="h-4 w-4" />
                            </a>
                        </div>
                    </div>

                    {/* Kolom Kanan: Daftar Direktori 10 Prefektur */}
                    <div className="lg:col-span-7">
                        <div className="divide-y divide-[#6B756E]/25 border-y border-[#6B756E]/25">
                            {regions.map((region) => {
                                const isActive = region.id === activeRegion?.id;
                                return (
                                    <button
                                        key={region.id}
                                        type="button"
                                        onClick={() => setActiveRegionId(region.id)}
                                        onMouseEnter={() => setActiveRegionId(region.id)}
                                        className={`grid w-full grid-cols-12 items-center gap-3 px-4 py-3.5 text-left transition-colors ${
                                            isActive
                                                ? 'bg-[#e5eae3] text-[#14231B] dark:bg-[#18261e] dark:text-white'
                                                : 'hover:bg-[#e5eae3]/60 dark:hover:bg-[#18261e]/60'
                                        }`}
                                    >
                                        <span className="col-span-4 text-[16px] font-bold text-[#14231B] dark:text-white sm:col-span-3">
                                            {region.name}
                                        </span>
                                        <span className="col-span-5 truncate text-[15px] text-[#4F5C54] dark:text-[#D5E8DA] sm:col-span-7">
                                            {region.latestTitle}
                                        </span>
                                        <span className="col-span-3 text-right text-[14px] font-medium text-[#4F5C54] dark:text-[#D5E8DA] sm:col-span-2">
                                            {region.count} {copy.regions.countSuffix}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
