import { useLanguage } from '@/Contexts/LanguageContext';

export default function InstitutionsSection() {
    const { copy } = useLanguage();

    return (
        <section
            id="lembaga-banom"
            className="bg-[#F3F5F1] py-16 text-[#14231B] dark:bg-[#0F1011] dark:text-white lg:py-20"
        >
            <div className="pcinu-container">
                <div className="pcinu-grid-6 items-end gap-y-6" data-animate>
                    <div className="lg:col-span-4">
                        <p className="text-[14px] font-bold uppercase tracking-widest text-[#006838] dark:text-[#E4C05E]">
                            {copy.institutions.eyebrow}
                        </p>
                        <h2 className="pcinu-display-xl mt-3 text-[#14231B] dark:text-white">
                            {copy.institutions.title}
                        </h2>
                    </div>

                    <div className="lg:col-span-2">
                        <p className="pcinu-body-lg text-[#4F5C54] dark:text-[#D5E8DA]">
                            {copy.institutions.subtitle}
                        </p>
                    </div>
                </div>

                {/* Badan Otonom (Banom) */}
                <div className="mt-12" data-animate>
                    <div className="mb-5 flex items-center gap-3">
                        <span className="h-3 w-3 bg-[#006838]" />
                        <h3 className="pcinu-heading-md text-[#14231B] dark:text-white">
                            {copy.institutions.banomTitle}
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
                        {copy.institutions.banom.map((item) => (
                            <article
                                key={item.name}
                                className="pcinu-card border-t-4 border-[#006838] bg-white p-6 dark:bg-[#14231B]"
                            >
                                <h4 className="pcinu-heading-xs text-[#006838] dark:text-[#E4C05E]">
                                    {item.name}
                                </h4>
                                <p className="mt-3 text-[15px] leading-relaxed text-[#4F5C54] dark:text-[#D5E8DA]">
                                    {item.desc}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>

                {/* Lembaga */}
                <div className="mt-12" data-animate>
                    <div className="mb-5 flex items-center gap-3">
                        <span className="h-3 w-3 bg-[#8B5E3C]" />
                        <h3 className="pcinu-heading-md text-[#14231B] dark:text-white">
                            {copy.institutions.lembagaTitle}
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {copy.institutions.lembaga.map((item) => (
                            <article
                                key={item.name}
                                className="pcinu-card border border-[#6B756E]/35 bg-white p-6 dark:border-[#6B756E] dark:bg-[#14231B]"
                            >
                                <h4 className="pcinu-heading-xs text-[#14231B] dark:text-white">
                                    {item.name}
                                </h4>
                                <p className="mt-2 text-[15px] leading-relaxed text-[#4F5C54] dark:text-[#D5E8DA]">
                                    {item.desc}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
