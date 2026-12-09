import { useLanguage } from '@/Contexts/LanguageContext';

export default function CategoriesSection({ onSelectCategory }) {
    const { copy } = useLanguage();

    return (
        <section
            id="jelajahi-kategori"
            className="mt-24 bg-[#e5eae3] py-24 text-[#14231B] dark:bg-[#18261e] dark:text-white lg:mt-40"
        >
            <div className="pcinu-container">
                <h2 className="pcinu-section-title text-[#14231B] dark:text-white" data-animate>
                    {copy.categories.heading}
                </h2>

                <div
                    className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4"
                    data-animate
                >
                    {copy.categories.groups.map((group) => (
                        <div key={group.title}>
                            <div className="border-b border-[#6B756E]/35 pb-3">
                                <h3 className="pcinu-heading-sm text-[#14231B] dark:text-white">
                                    <a
                                        href={group.href}
                                        className="hover:text-[#006838] dark:hover:text-[#E4C05E]"
                                    >
                                        {group.title}
                                    </a>
                                </h3>
                                <p className="pcinu-meta mt-1 text-[#4F5C54] dark:text-[#D5E8DA]">
                                    {group.count} {copy.categories.countSuffix}
                                </p>
                            </div>

                            <ul className="mt-4 space-y-2.5">
                                {group.items.map((item) => (
                                    <li key={item}>
                                        <a
                                            href={group.href}
                                            onClick={() => onSelectCategory?.(item)}
                                            className="inline-block text-[16px] font-medium text-[#005C28] underline decoration-1 underline-offset-4 transition-transform hover:translate-x-1 hover:text-[#007433] dark:text-[#D5E8DA] dark:hover:text-[#E4C05E]"
                                        >
                                            {item}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
