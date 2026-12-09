import { useLanguage } from '@/Contexts/LanguageContext';
import { FALLBACK_IMAGE } from '@/Data/media';

export default function AboutSection() {
    const { copy } = useLanguage();

    return (
        <section
            id="tentang-kami"
            className="bg-[#F3F5F1] py-16 text-[#14231B] dark:bg-[#0F1011] dark:text-white lg:py-20"
        >
            <div className="pcinu-container">
                <div className="pcinu-grid-6 items-start gap-y-10">
                    {/* Kolom Kiri: Pengantar & Gambar */}
                    <div className="lg:col-span-3" data-animate>
                        <p className="text-[14px] font-bold uppercase tracking-widest text-[#006838] dark:text-[#E4C05E]">
                            {copy.about.eyebrow}
                        </p>
                        <h2 className="pcinu-display-xl mt-3 text-[#14231B] dark:text-white">
                            {copy.about.title}
                        </h2>
                        <p className="pcinu-body-lg mt-6 max-w-2xl text-[#4F5C54] dark:text-[#D5E8DA]">
                            {copy.about.lead}
                        </p>

                        {/* Bar Statistik Color-Blocking */}
                        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                            {copy.about.stats.map((stat, idx) => (
                                <div
                                    key={stat.label}
                                    className={`p-5 ${
                                        idx === 0
                                            ? 'bg-[#006838] text-white'
                                            : idx === 1
                                              ? 'bg-[#14231B] text-white dark:bg-[#1E3328]'
                                              : 'border border-[#6B756E] bg-white text-[#14231B] dark:bg-[#14231B] dark:text-white'
                                    }`}
                                >
                                    <p className="text-[28px] font-extrabold tracking-tight">
                                        {stat.value}
                                    </p>
                                    <p
                                        className={`mt-1 text-[14px] ${
                                            idx < 2
                                                ? 'text-[#D5E8DA]'
                                                : 'text-[#4F5C54] dark:text-[#D5E8DA]'
                                        }`}
                                    >
                                        {stat.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Kolom Kanan: Foto & 4 Sorotan Sub-Menu Tentang Kami */}
                    <div className="space-y-6 lg:col-span-3" data-animate>
                        <div className="overflow-hidden border border-[#6B756E]/30 bg-[#14231B]">
                            <img
                                src={copy.about.image}
                                alt={copy.about.imageAlt}
                                onError={(e) => {
                                    e.currentTarget.src = FALLBACK_IMAGE;
                                }}
                                className="aspect-[16/9] w-full object-cover"
                            />
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {copy.about.highlights.map((item, idx) => (
                                <article
                                    key={item.title}
                                    className="pcinu-card border border-[#6B756E]/30 bg-white p-6 dark:border-[#6B756E] dark:bg-[#14231B]"
                                >
                                    <span
                                        className="mb-3 inline-block h-1.5 w-10"
                                        style={{
                                            backgroundColor:
                                                idx % 2 === 0 ? '#006838' : '#8B5E3C',
                                        }}
                                    />
                                    <h3 className="pcinu-heading-xs text-[#14231B] dark:text-white">
                                        {item.title}
                                    </h3>
                                    <p className="mt-2 text-[15px] leading-relaxed text-[#4F5C54] dark:text-[#D5E8DA]">
                                        {item.description}
                                    </p>
                                </article>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
